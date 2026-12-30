require("dotenv").config();
const express = require("express");
const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ACCESS_CODE = String(process.env.ACCESS_CODE || "2027").trim();
const DATABASE_URL = (process.env.DATABASE_URL || "").trim();
const IS_VERCEL = Boolean(process.env.VERCEL);

const DATA_DIR = IS_VERCEL ? "/tmp" : path.join(__dirname, "data");
const LOCAL_FILE = path.join(DATA_DIR, "jee2027-progress.json");

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

let pool = null;
let storageMode = "local";
let initPromise = null;

function ensureLocalFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LOCAL_FILE)) {
    fs.writeFileSync(LOCAL_FILE, JSON.stringify({}, null, 2), "utf8");
  }
}

function readLocalProgress() {
  ensureLocalFile();
  try {
    const raw = fs.readFileSync(LOCAL_FILE, "utf8");
    return JSON.parse(raw || "{}");
  } catch {
    return {};
  }
}

function writeLocalProgress(data) {
  ensureLocalFile();
  fs.writeFileSync(LOCAL_FILE, JSON.stringify(data, null, 2), "utf8");
}

async function initDatabase() {
  if (!DATABASE_URL) {
    storageMode = "local";
    ensureLocalFile();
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
      CREATE TABLE IF NOT EXISTS topic_progress (
        topic_id TEXT PRIMARY KEY,
        theory BOOLEAN NOT NULL DEFAULT FALSE,
        pyqs BOOLEAN NOT NULL DEFAULT FALSE,
        revise BOOLEAN NOT NULL DEFAULT FALSE,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    storageMode = "neon";
    console.log("Storage mode: Neon PostgreSQL connected and ready.");
  } catch (err) {
    console.error("Failed to connect to Neon PostgreSQL, falling back to local storage:", err.message);
    pool = null;
    storageMode = "local";
    ensureLocalFile();
  }
}

function ensureDbReady() {
  if (!initPromise) {
    initPromise = initDatabase();
  }
  return initPromise;
}

function requireAccessCode(req, res, next) {
  const code = String(req.headers["x-access-code"] || "").trim();
  if (code !== ACCESS_CODE) {
    return res.status(401).json({ error: "Invalid access code" });
  }
  next();
}

app.post("/api/auth", async (req, res) => {
  await ensureDbReady();
  const code = String((req.body && req.body.code) || "").trim();
  if (code === ACCESS_CODE) {
    return res.json({ ok: true, storage: storageMode });
  }
  return res.status(401).json({ ok: false, error: "Incorrect access code. Please try again." });
});

app.get("/api/status", async (req, res) => {
  await ensureDbReady();
  res.json({ ok: true, storage: storageMode });
});

app.get("/api/progress", requireAccessCode, async (req, res) => {
  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      const result = await pool.query(
        "SELECT topic_id, theory, pyqs, revise FROM topic_progress"
      );
      const progress = {};
      for (const row of result.rows) {
        progress[row.topic_id] = {
          theory: Boolean(row.theory),
          pyqs: Boolean(row.pyqs),
          revise: Boolean(row.revise)
        };
      }
      return res.json({ progress, storage: storageMode });
    }

    const progress = readLocalProgress();
    return res.json({ progress, storage: storageMode });
  } catch (err) {
    console.error("GET /api/progress error:", err);
    return res.status(500).json({ error: "Failed to load progress" });
  }
});

app.put("/api/progress/:topicId", requireAccessCode, async (req, res) => {
  const topicId = String(req.params.topicId || "").trim();
  if (!topicId || topicId.length > 100) {
    return res.status(400).json({ error: "Invalid topicId" });
  }

  const theory = Boolean(req.body && req.body.theory);
  const pyqs = Boolean(req.body && req.body.pyqs);
  const revise = Boolean(req.body && req.body.revise);

  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      await pool.query(
        `
        INSERT INTO topic_progress (topic_id, theory, pyqs, revise, updated_at)
        VALUES ($1, $2, $3, $4, NOW())
        ON CONFLICT (topic_id)
        DO UPDATE SET
          theory = EXCLUDED.theory,
          pyqs = EXCLUDED.pyqs,
          revise = EXCLUDED.revise,
          updated_at = NOW();
        `,
        [topicId, theory, pyqs, revise]
      );
      return res.json({ ok: true, topicId, entry: { theory, pyqs, revise }, storage: storageMode });
    }

    const progress = readLocalProgress();
    if (!theory && !pyqs && !revise) {
      delete progress[topicId];
    } else {
      progress[topicId] = { theory, pyqs, revise };
    }
    writeLocalProgress(progress);
    return res.json({ ok: true, topicId, entry: { theory, pyqs, revise }, storage: storageMode });
  } catch (err) {
    console.error("PUT /api/progress error:", err);
    return res.status(500).json({ error: "Failed to save progress" });
  }
});

app.post("/api/progress/bulk", requireAccessCode, async (req, res) => {
  const incoming = (req.body && req.body.progress) || {};
  if (typeof incoming !== "object" || Array.isArray(incoming)) {
    return res.status(400).json({ error: "Invalid progress payload" });
  }

  try {
    await ensureDbReady();

    if (storageMode === "neon" && pool) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        for (const [topicId, entry] of Object.entries(incoming)) {
          if (!topicId || topicId.length > 100 || !entry || typeof entry !== "object") continue;
          await client.query(
            `
            INSERT INTO topic_progress (topic_id, theory, pyqs, revise, updated_at)
            VALUES ($1, $2, $3, $4, NOW())
            ON CONFLICT (topic_id)
            DO UPDATE SET
              theory = EXCLUDED.theory,
              pyqs = EXCLUDED.pyqs,
              revise = EXCLUDED.revise,
              updated_at = NOW();
            `,
            [topicId, Boolean(entry.theory), Boolean(entry.pyqs), Boolean(entry.revise)]
          );
        }
        await client.query("COMMIT");
      } catch (txErr) {
        await client.query("ROLLBACK");
        throw txErr;
      } finally {
        client.release();
      }
      return res.json({ ok: true, storage: storageMode });
    }

    const existing = readLocalProgress();
    for (const [topicId, entry] of Object.entries(incoming)) {
      if (!entry || typeof entry !== "object") continue;
      const clean = {
        theory: Boolean(entry.theory),
        pyqs: Boolean(entry.pyqs),
        revise: Boolean(entry.revise)
      };
      if (!clean.theory && !clean.pyqs && !clean.revise) {
        delete existing[topicId];
      } else {
        existing[topicId] = clean;
      }
    }
    writeLocalProgress(existing);
    return res.json({ ok: true, storage: storageMode });
  } catch (err) {
    console.error("POST /api/progress/bulk error:", err);
    return res.status(500).json({ error: "Failed to sync progress" });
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
