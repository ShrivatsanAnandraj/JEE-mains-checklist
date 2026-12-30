require("dotenv").config();
const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DATABASE_URL = (process.env.DATABASE_URL || "").trim();
const IS_VERCEL = Boolean(process.env.VERCEL);

// Deterministic secret derived from AUTH_SECRET or DATABASE_URL so tokens survive serverless cold starts
const TOKEN_SECRET =
  (process.env.AUTH_SECRET || "").trim() ||
  crypto
    .createHash("sha256")
    .update(DATABASE_URL || "jee-main-2027-local-secret")
    .digest("hex");

const DATA_DIR = IS_VERCEL ? "/tmp" : path.join(__dirname, "data");
const LOCAL_STORE_FILE = path.join(DATA_DIR, "jee2027-users-store.json");

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

let pool = null;
let storageMode = "local";
let initPromise = null;

/* ================= PASSWORD & TOKEN HELPERS ================= */
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      uid: user.id,
      username: user.username,
      iat: Date.now()
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed || !parsed.uid || !parsed.username) return null;
    return { id: parsed.uid, username: parsed.username };
  } catch {
    return null;
  }
}

function normalizeUsername(raw) {
  return String(raw || "").trim().toLowerCase();
}

function validateCredentials(usernameRaw, passwordRaw) {
  const username = normalizeUsername(usernameRaw);
  const password = String(passwordRaw || "");

  if (username.length < 3 || username.length > 32) {
    return { error: "Username must be between 3 and 32 characters." };
  }
  if (!/^[a-z0-9._-]+$/.test(username)) {
    return { error: "Username can only contain letters, numbers, dots, hyphens, and underscores." };
  }
  if (password.length < 4 || password.length > 100) {
    return { error: "Password must be at least 4 characters long." };
  }

  return { username, password };
}

/* ================= LOCAL FALLBACK STORAGE ================= */
function ensureLocalStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LOCAL_STORE_FILE)) {
    fs.writeFileSync(
      LOCAL_STORE_FILE,
      JSON.stringify({ nextUserId: 1, users: [], progress: {} }, null, 2),
      "utf8"
    );
  }
}

function readLocalStore() {
  ensureLocalStore();
  try {
    const raw = fs.readFileSync(LOCAL_STORE_FILE, "utf8");
    const parsed = JSON.parse(raw || "{}");
    return {
      nextUserId: parsed.nextUserId || 1,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {}
    };
  } catch {
    return { nextUserId: 1, users: [], progress: {} };
  }
}

function writeLocalStore(store) {
  ensureLocalStore();
  fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(store, null, 2), "utf8");
}

/* ================= DATABASE INIT ================= */
async function initDatabase() {
  if (!DATABASE_URL) {
    storageMode = "local";
    ensureLocalStore();
    console.log("Storage mode: Local file. Add DATABASE_URL to enable Neon PostgreSQL.");
    return;
  }

  try {
    pool = new Pool({
      connectionString: DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS jee_users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS jee_chapter_progress (
        user_id INTEGER NOT NULL REFERENCES jee_users(id) ON DELETE CASCADE,
        chapter_id TEXT NOT NULL,
        theory BOOLEAN NOT NULL DEFAULT FALSE,
        pyqs BOOLEAN NOT NULL DEFAULT FALSE,
        revise BOOLEAN NOT NULL DEFAULT FALSE,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        PRIMARY KEY (user_id, chapter_id)
      );
    `);

    storageMode = "neon";
    console.log("Storage mode: Neon PostgreSQL connected and ready.");
  } catch (err) {
    console.error("Failed to connect to Neon PostgreSQL, falling back to local storage:", err.message);
    pool = null;
    storageMode = "local";
    ensureLocalStore();
  }
}

function ensureDbReady() {
  if (!initPromise) {
    initPromise = initDatabase();
  }
  return initPromise;
}

/* ================= AUTH MIDDLEWARE ================= */
function requireAuth(req, res, next) {
  const header = String(req.headers.authorization || "");
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const user = verifyToken(token);
  if (!user) {
    return res.status(401).json({ error: "Please log in to continue." });
  }
  req.user = user;
  next();
}

/* ================= ROUTES ================= */
app.get("/api/status", async (req, res) => {
  await ensureDbReady();
  res.json({ ok: true, storage: storageMode });
});

app.post("/api/auth/register", async (req, res) => {
  const check = validateCredentials(req.body && req.body.username, req.body && req.body.password);
  if (check.error) {
    return res.status(400).json({ error: check.error });
  }

  const { username, password } = check;
  const passwordHash = hashPassword(password);

  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      const existing = await pool.query("SELECT id FROM jee_users WHERE username = $1", [username]);
      if (existing.rows.length > 0) {
        return res.status(409).json({ error: "That username is already taken. Please log in or choose another." });
      }

      const inserted = await pool.query(
        "INSERT INTO jee_users (username, password_hash) VALUES ($1, $2) RETURNING id, username",
        [username, passwordHash]
      );
      const user = inserted.rows[0];
      const token = signToken(user);
      return res.status(201).json({ ok: true, token, user, storage: storageMode });
    }

    const store = readLocalStore();
    if (store.users.some((u) => u.username === username)) {
      return res.status(409).json({ error: "That username is already taken. Please log in or choose another." });
    }
    const user = { id: store.nextUserId++, username, passwordHash };
    store.users.push(user);
    writeLocalStore(store);

    const token = signToken({ id: user.id, username: user.username });
    return res.status(201).json({
      ok: true,
      token,
      user: { id: user.id, username: user.username },
      storage: storageMode
    });
  } catch (err) {
    console.error("POST /api/auth/register error:", err);
    return res.status(500).json({ error: "Could not create account. Please try again." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const username = normalizeUsername(req.body && req.body.username);
  const password = String((req.body && req.body.password) || "");

  if (!username || !password) {
    return res.status(400).json({ error: "Please enter both username and password." });
  }

  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      const result = await pool.query(
        "SELECT id, username, password_hash FROM jee_users WHERE username = $1",
        [username]
      );
      if (result.rows.length === 0 || !verifyPassword(password, result.rows[0].password_hash)) {
        return res.status(401).json({ error: "Invalid username or password." });
      }
      const user = { id: result.rows[0].id, username: result.rows[0].username };
      const token = signToken(user);
      return res.json({ ok: true, token, user, storage: storageMode });
    }

    const store = readLocalStore();
    const found = store.users.find((u) => u.username === username);
    if (!found || !verifyPassword(password, found.passwordHash)) {
      return res.status(401).json({ error: "Invalid username or password." });
    }
    const user = { id: found.id, username: found.username };
    const token = signToken(user);
    return res.json({ ok: true, token, user, storage: storageMode });
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return res.status(500).json({ error: "Login failed. Please try again." });
  }
});

app.get("/api/auth/me", requireAuth, async (req, res) => {
  await ensureDbReady();
  res.json({ ok: true, user: req.user, storage: storageMode });
});

app.get("/api/progress", requireAuth, async (req, res) => {
  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      const result = await pool.query(
        "SELECT chapter_id, theory, pyqs, revise FROM jee_chapter_progress WHERE user_id = $1",
        [req.user.id]
      );
      const progress = {};
      for (const row of result.rows) {
        progress[row.chapter_id] = {
          theory: Boolean(row.theory),
          pyqs: Boolean(row.pyqs),
          revise: Boolean(row.revise)
        };
      }
      return res.json({ progress, storage: storageMode });
    }

    const store = readLocalStore();
    const progress = store.progress[String(req.user.id)] || {};
    return res.json({ progress, storage: storageMode });
  } catch (err) {
    console.error("GET /api/progress error:", err);
    return res.status(500).json({ error: "Failed to load progress" });
  }
});

app.put("/api/progress/:chapterId", requireAuth, async (req, res) => {
  const chapterId = String(req.params.chapterId || "").trim();
  if (!chapterId || chapterId.length > 100) {
    return res.status(400).json({ error: "Invalid chapterId" });
  }

  const theory = Boolean(req.body && req.body.theory);
  const pyqs = Boolean(req.body && req.body.pyqs);
  const revise = Boolean(req.body && req.body.revise);

  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      await pool.query(
        `
        INSERT INTO jee_chapter_progress (user_id, chapter_id, theory, pyqs, revise, updated_at)
        VALUES ($1, $2, $3, $4, $5, NOW())
        ON CONFLICT (user_id, chapter_id)
        DO UPDATE SET
          theory = EXCLUDED.theory,
          pyqs = EXCLUDED.pyqs,
          revise = EXCLUDED.revise,
          updated_at = NOW();
        `,
        [req.user.id, chapterId, theory, pyqs, revise]
      );
      return res.json({ ok: true, chapterId, entry: { theory, pyqs, revise }, storage: storageMode });
    }

    const store = readLocalStore();
    const uidKey = String(req.user.id);
    if (!store.progress[uidKey]) store.progress[uidKey] = {};
    if (!theory && !pyqs && !revise) {
      delete store.progress[uidKey][chapterId];
    } else {
      store.progress[uidKey][chapterId] = { theory, pyqs, revise };
    }
    writeLocalStore(store);
    return res.json({ ok: true, chapterId, entry: { theory, pyqs, revise }, storage: storageMode });
  } catch (err) {
    console.error("PUT /api/progress error:", err);
    return res.status(500).json({ error: "Failed to save progress" });
  }
});

// Fallback to index.html for SPA routes when running locally
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (require.main === module) {
  ensureDbReady().then(() => {
    app.listen(PORT, () => {
      console.log(`JEE Main 2027 Checklist running at http://localhost:${PORT}`);
    });
  });
}

module.exports = app;
