(() => {
  const TOKEN_KEY = "jee2027_auth_token";
  const USER_KEY = "jee2027_auth_user";
  const SUBJECT_KEYS = ["physics", "chemistry", "mathematics"];

  const state = {
    token: localStorage.getItem(TOKEN_KEY) || "",
    user: (() => {
      try {
        return JSON.parse(localStorage.getItem(USER_KEY) || "null");
      } catch {
        return null;
      }
    })(),
    authMode: "login", // "login" | "register"
    currentView: "overview",
    filter: "all",
    search: "",
    storageMode: "local",
    progress: {} // { "physics-1": { theory: bool, pyqs: bool, revise: bool } }
  };

  // DOM refs
  const authScreen = document.getElementById("auth-screen");
  const authTabs = Array.from(document.querySelectorAll(".auth-tab"));
  const authForm = document.getElementById("auth-form");
  const authUsername = document.getElementById("auth-username");
  const authPassword = document.getElementById("auth-password");
  const confirmGroup = document.getElementById("confirm-password-group");
  const authConfirm = document.getElementById("auth-confirm");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authError = document.getElementById("auth-error");

  const appShell = document.getElementById("app-shell");
  const brandHomeBtn = document.getElementById("brand-home-btn");
  const navTabs = Array.from(document.querySelectorAll(".nav-tab"));
  const userPill = document.getElementById("user-pill");
  const logoutBtn = document.getElementById("logout-btn");
  const syncPill = document.getElementById("sync-pill");
  const syncText = document.getElementById("sync-text");

  const viewOverview = document.getElementById("view-overview");
  const viewSubject = document.getElementById("view-subject");
  const overviewRowsEl = document.getElementById("overview-subject-rows");

  const subjectKicker = document.getElementById("subject-kicker");
  const subjectTitle = document.getElementById("subject-title");
  const subTheoryCount = document.getElementById("sub-theory-count");
  const subPyqsCount = document.getElementById("sub-pyqs-count");
  const subReviseCount = document.getElementById("sub-revise-count");
  const subjectProgressFill = document.getElementById("subject-progress-fill");
  const subjectProgressPct = document.getElementById("subject-progress-pct");

  const chapterSearchInput = document.getElementById("chapter-search");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const checklistBody = document.getElementById("checklist-body");

  function chapterId(subjectKey, rank) {
    return `${subjectKey}-${rank}`;
  }

  function getEntry(id) {
    const e = state.progress[id];
    return {
      theory: Boolean(e && e.theory),
      pyqs: Boolean(e && e.pyqs),
      revise: Boolean(e && e.revise)
    };
  }

  function setSyncState(mode, label) {
    syncPill.classList.remove("saving", "error");
    if (mode === "saving") syncPill.classList.add("saving");
    if (mode === "error") syncPill.classList.add("error");
    syncText.textContent = label;
  }

  function showAuthError(msg) {
    authError.textContent = msg;
    authError.hidden = false;
    authForm.classList.remove("shake");
    void authForm.offsetWidth;
    authForm.classList.add("shake");
  }

  function setAuthMode(mode) {
    state.authMode = mode;
    authTabs.forEach((btn) => {
      const active = btn.dataset.authMode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const isRegister = mode === "register";
    confirmGroup.hidden = !isRegister;
    authConfirm.required = isRegister;
    authPassword.autocomplete = isRegister ? "new-password" : "current-password";
    authSubmitBtn.textContent = isRegister ? "Create Account" : "Log In";
    authError.hidden = true;
  }

  function saveSession(token, user) {
    state.token = token;
    state.user = user;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function clearSession() {
    state.token = "";
    state.user = null;
    state.progress = {};
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  function computeSubjectStats(subjectKey) {
    const chapters = window.SYLLABUS_DATA[subjectKey].chapters;
    let theory = 0;
    let pyqs = 0;
    let revise = 0;
    let allDone = 0;
    let totalChecks = 0;

    for (const ch of chapters) {
      const e = getEntry(chapterId(subjectKey, ch.rank));
      if (e.theory) { theory++; totalChecks++; }
      if (e.pyqs) { pyqs++; totalChecks++; }
      if (e.revise) { revise++; totalChecks++; }
      if (e.theory && e.pyqs && e.revise) allDone++;
    }

    const total = chapters.length;
    const pct = total > 0 ? Math.round((totalChecks / (total * 3)) * 100) : 0;

    return { total, theory, pyqs, revise, allDone, totalChecks, pct };
  }

  function updateNavCounts() {
    for (const key of SUBJECT_KEYS) {
      const stats = computeSubjectStats(key);
      const el = document.getElementById(`nav-count-${key}`);
      if (el) el.textContent = `${stats.allDone}/${stats.total}`;
    }
  }

  function renderOverview() {
    let totalTheory = 0;
    let totalPyqs = 0;
    let totalRevise = 0;
    let totalAllDone = 0;
    let totalChecks = 0;
    let totalChapters = 0;

    const rowsHtml = SUBJECT_KEYS.map((key) => {
      const sub = window.SYLLABUS_DATA[key];
      const st = computeSubjectStats(key);
      totalTheory += st.theory;
      totalPyqs += st.pyqs;
      totalRevise += st.revise;
      totalAllDone += st.allDone;
      totalChecks += st.totalChecks;
      totalChapters += st.total;

      const fillClass =
        key === "physics" ? "fill-navy" : key === "chemistry" ? "fill-teal" : "fill-orange";

      return `
        <div class="overview-row" data-open-subject="${key}">
          <div class="ov-subject-name">
            <span class="dot dot-${key}"></span>
            <span>${sub.name}</span>
          </div>
          <div class="col-num">${st.total}</div>
          <div class="ov-prog-wrap">
            <div class="ov-prog-meta">
              <span>T: ${st.theory} · P: ${st.pyqs} · R: ${st.revise}</span>
              <span>${st.pct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${fillClass}" style="width: ${st.pct}%"></div>
            </div>
          </div>
          <button type="button" class="btn-open-sub" data-open-subject="${key}">Open →</button>
        </div>
      `;
    }).join("");

    overviewRowsEl.innerHTML = rowsHtml;

    const setPct = (done, idCount, idBar) => {
      document.getElementById(idCount).textContent = done;
      const pct = totalChapters > 0 ? Math.round((done / totalChapters) * 100) : 0;
      document.getElementById(idBar).style.width = `${pct}%`;
    };

    setPct(totalTheory, "ov-theory-done", "ov-theory-bar");
    setPct(totalPyqs, "ov-pyqs-done", "ov-pyqs-bar");
    setPct(totalRevise, "ov-revise-done", "ov-revise-bar");
    setPct(totalAllDone, "ov-all-done", "ov-all-bar");

    const overallPct = totalChapters > 0 ? Math.round((totalChecks / (totalChapters * 3)) * 100) : 0;
    document.getElementById("ov-total-pct").textContent = `${overallPct}% overall`;
  }

  function applySubjectTheme(subjectKey) {
    const sub = window.SYLLABUS_DATA[subjectKey];
    const root = document.documentElement.style;
    root.setProperty("--accent", sub.color);
    root.setProperty("--accent-dark", sub.colorDark);
    root.setProperty("--accent-tint", sub.tint);
    subjectProgressFill.style.background = sub.color;
  }

  function updateSubjectHeader(subjectKey) {
    const sub = window.SYLLABUS_DATA[subjectKey];
    const st = computeSubjectStats(subjectKey);

    subjectKicker.textContent = `JEE MAIN 2027 · ${st.total} CHAPTERS`;
    subjectTitle.textContent = sub.name;
    subTheoryCount.textContent = `${st.theory} / ${st.total}`;
    subPyqsCount.textContent = `${st.pyqs} / ${st.total}`;
    subReviseCount.textContent = `${st.revise} / ${st.total}`;
    subjectProgressFill.style.width = `${st.pct}%`;
    subjectProgressPct.textContent = `${st.pct}%`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function matchesFilter(subjectKey, ch) {
    const id = chapterId(subjectKey, ch.rank);
    const e = getEntry(id);
    const isAllDone = e.theory && e.pyqs && e.revise;

    if (state.filter === "completed" && !isAllDone) return false;
    if (state.filter === "pending" && isAllDone) return false;
    if (state.filter === "XI" && !ch.cls.includes("XI")) return false;
    if (state.filter === "XII" && !ch.cls.includes("XII")) return false;

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const hay = `${ch.rank} ${ch.name} ${ch.cls}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  }

  function renderSubjectChecklist(subjectKey) {
    applySubjectTheme(subjectKey);
    updateSubjectHeader(subjectKey);

    const chapters = window.SYLLABUS_DATA[subjectKey].chapters;
    const filtered = chapters.filter((ch) => matchesFilter(subjectKey, ch));

    if (filtered.length === 0) {
      checklistBody.innerHTML = `<div class="empty-state">No chapters match your current search or filter.</div>`;
      return;
    }

    checklistBody.innerHTML = filtered
      .map((ch) => {
        const id = chapterId(subjectKey, ch.rank);
        const e = getEntry(id);
        const allDone = e.theory && e.pyqs && e.revise;

        return `
          <div class="chapter-row ${allDone ? "all-done" : ""}" data-chapter-row="${id}">
            <div class="chapter-num">${ch.rank}</div>
            <div class="chapter-info">
              <div class="chapter-name">${escapeHtml(ch.name)}</div>
            </div>
            <div class="chapter-meta">
              <span class="cls-badge ${ch.cls === "XI+XII" ? "cls-split" : ""}">${ch.cls}</span>
              <span class="wt-text">${ch.weightage}</span>
            </div>
            <div class="check-group">
              <label class="check-cell">
                <input type="checkbox" data-chapter-id="${id}" data-field="theory" ${e.theory ? "checked" : ""} />
                <span class="mobile-check-label">Theory</span>
              </label>
              <label class="check-cell">
                <input type="checkbox" data-chapter-id="${id}" data-field="pyqs" ${e.pyqs ? "checked" : ""} />
                <span class="mobile-check-label">PYQ's</span>
              </label>
              <label class="check-cell">
                <input type="checkbox" data-chapter-id="${id}" data-field="revise" ${e.revise ? "checked" : ""} />
                <span class="mobile-check-label">Revise</span>
              </label>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function switchView(view) {
    state.currentView = view;

    navTabs.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });

    if (view === "overview") {
      viewOverview.hidden = false;
      viewSubject.hidden = true;
      renderOverview();
    } else {
      viewOverview.hidden = true;
      viewSubject.hidden = false;
      state.search = "";
      chapterSearchInput.value = "";
      renderSubjectChecklist(view);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function saveChapterToServer(id, entry) {
    setSyncState("saving", "Saving...");
    try {
      const res = await fetch(`/api/progress/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.token}`
        },
        body: JSON.stringify(entry)
      });

      if (res.status === 401) {
        logout();
        return;
      }
      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      if (data.storage) state.storageMode = data.storage;
      setSyncState("ok", state.storageMode === "neon" ? "Synced · Neon" : "Saved");
    } catch {
      setSyncState("error", "Sync error");
    }
  }

  async function enterApp() {
    authScreen.hidden = true;
    appShell.hidden = false;
    userPill.textContent = `@${state.user ? state.user.username : "user"}`;
    setSyncState("saving", "Loading...");

    try {
      const res = await fetch("/api/progress", {
        headers: { Authorization: `Bearer ${state.token}` }
      });

      if (res.status === 401) {
        logout();
        return;
      }
      if (!res.ok) throw new Error("Failed to load progress");

      const data = await res.json();
      state.progress = data.progress || {};
      state.storageMode = data.storage || "local";
      setSyncState("ok", state.storageMode === "neon" ? "Synced · Neon" : "Saved");
    } catch {
      setSyncState("error", "Load error");
    }

    updateNavCounts();
    switchView("overview");
  }

  function logout() {
    clearSession();
    appShell.hidden = true;
    authScreen.hidden = false;
    authPassword.value = "";
    authConfirm.value = "";
    authError.hidden = true;
    setAuthMode("login");
    authUsername.focus();
  }

  // Event listeners
  authTabs.forEach((btn) => {
    btn.addEventListener("click", () => setAuthMode(btn.dataset.authMode));
  });

  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    authError.hidden = true;

    const username = authUsername.value.trim();
    const password = authPassword.value;

    if (state.authMode === "register" && password !== authConfirm.value) {
      showAuthError("Passwords do not match.");
      return;
    }

    authSubmitBtn.disabled = true;
    const endpoint = state.authMode === "register" ? "/api/auth/register" : "/api/auth/login";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showAuthError(data.error || "Authentication failed.");
        return;
      }

      saveSession(data.token, data.user);
      state.storageMode = data.storage || "local";
      await enterApp();
    } catch {
      showAuthError("Network error. Please try again.");
    } finally {
      authSubmitBtn.disabled = false;
    }
  });

  logoutBtn.addEventListener("click", logout);
  brandHomeBtn.addEventListener("click", () => switchView("overview"));

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  overviewRowsEl.addEventListener("click", (e) => {
    const target = e.target.closest("[data-open-subject]");
    if (!target) return;
    switchView(target.dataset.openSubject);
  });

  chapterSearchInput.addEventListener("input", () => {
    state.search = chapterSearchInput.value;
    if (state.currentView !== "overview") {
      renderSubjectChecklist(state.currentView);
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.currentView !== "overview") {
        renderSubjectChecklist(state.currentView);
      }
    });
  });

  checklistBody.addEventListener("change", (e) => {
    const cb = e.target;
    if (!cb || cb.type !== "checkbox" || !cb.dataset.chapterId) return;

    const id = cb.dataset.chapterId;
    const field = cb.dataset.field;
    const entry = getEntry(id);
    entry[field] = cb.checked;

    if (!entry.theory && !entry.pyqs && !entry.revise) {
      delete state.progress[id];
    } else {
      state.progress[id] = entry;
    }

    const row = checklistBody.querySelector(`[data-chapter-row="${id}"]`);
    if (row) {
      row.classList.toggle("all-done", entry.theory && entry.pyqs && entry.revise);
    }

    updateNavCounts();
    if (state.currentView !== "overview") {
      updateSubjectHeader(state.currentView);
    }

    saveChapterToServer(id, entry);
  });

  // Auto-restore persistent session so the user's data is always visible
  (async () => {
    if (state.token && state.user) {
      await enterApp();
    }
  })();
})();
