(() => {
  const SESSION_CODE_KEY = "jee2027_session_code";
  const LOCAL_PROGRESS_KEY = "jee2027_progress_v1";

  const SUBJECT_KEYS = ["physics", "chemistry", "mathematics"];

  const state = {
    accessCode: sessionStorage.getItem(SESSION_CODE_KEY) || "",
    currentView: "overview",
    viewMode: "chapter", // "chapter" | "numbered"
    filter: "all",       // "all" | "pending" | "completed" | "XI" | "XII"
    search: "",
    storageMode: "local",
    progress: {}         // { "physics-1": { theory: bool, pyqs: bool, revise: bool } }
  };

  // DOM refs
  const gateScreen = document.getElementById("gate-screen");
  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("access-code-input");
  const gateError = document.getElementById("gate-error");
  const appShell = document.getElementById("app-shell");

  const brandHomeBtn = document.getElementById("brand-home-btn");
  const navTabs = Array.from(document.querySelectorAll(".nav-tab"));
  const lockBtn = document.getElementById("lock-btn");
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

  const topicSearchInput = document.getElementById("topic-search");
  const segBtns = Array.from(document.querySelectorAll(".seg-btn"));
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const checklistBody = document.getElementById("checklist-body");

  function topicId(subjectKey, rank) {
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

  function saveLocalMirror() {
    try {
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(state.progress));
    } catch {
      // ignore quota issues
    }
  }

  function loadLocalMirror() {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function setSyncState(mode, label) {
    syncPill.classList.remove("saving", "error");
    if (mode === "saving") syncPill.classList.add("saving");
    if (mode === "error") syncPill.classList.add("error");
    syncText.textContent = label;
  }

  function getAllSubjectTopics(subjectKey) {
    const subject = window.SYLLABUS_DATA[subjectKey];
    const flat = [];
    for (const ch of subject.chapters) {
      for (const t of ch.topics) {
        flat.push({
          id: topicId(subjectKey, t.rank),
          rank: t.rank,
          name: t.name,
          chapterRank: ch.rank,
          chapterName: ch.name,
          cls: ch.cls,
          weightage: ch.weightage
        });
      }
    }
    return flat;
  }

  function computeSubjectStats(subjectKey) {
    const topics = getAllSubjectTopics(subjectKey);
    let theory = 0;
    let pyqs = 0;
    let revise = 0;
    let allDone = 0;
    let totalChecks = 0;

    for (const t of topics) {
      const e = getEntry(t.id);
      if (e.theory) { theory++; totalChecks++; }
      if (e.pyqs) { pyqs++; totalChecks++; }
      if (e.revise) { revise++; totalChecks++; }
      if (e.theory && e.pyqs && e.revise) allDone++;
    }

    const total = topics.length;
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
    let totalTopics = 0;

    const rowsHtml = SUBJECT_KEYS.map((key) => {
      const sub = window.SYLLABUS_DATA[key];
      const st = computeSubjectStats(key);
      totalTheory += st.theory;
      totalPyqs += st.pyqs;
      totalRevise += st.revise;
      totalAllDone += st.allDone;
      totalChecks += st.totalChecks;
      totalTopics += st.total;

      const fillClass =
        key === "physics" ? "fill-navy" : key === "chemistry" ? "fill-teal" : "fill-orange";

      return `
        <div class="overview-row" data-open-subject="${key}">
          <div class="ov-subject-name">
            <span class="dot dot-${key}"></span>
            <span>${sub.name}</span>
          </div>
          <div class="col-num">${sub.totalChapters}</div>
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
      const pct = totalTopics > 0 ? Math.round((done / totalTopics) * 100) : 0;
      document.getElementById(idBar).style.width = `${pct}%`;
    };

    setPct(totalTheory, "ov-theory-done", "ov-theory-bar");
    setPct(totalPyqs, "ov-pyqs-done", "ov-pyqs-bar");
    setPct(totalRevise, "ov-revise-done", "ov-revise-bar");
    setPct(totalAllDone, "ov-all-done", "ov-all-bar");

    const overallPct = totalTopics > 0 ? Math.round((totalChecks / (totalTopics * 3)) * 100) : 0;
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

    subjectKicker.textContent = `JEE MAIN 2027 · ${sub.totalChapters} CHAPTERS · ${st.total} TOPICS`;
    subjectTitle.textContent = sub.name;
    subTheoryCount.textContent = `${st.theory} / ${st.total}`;
    subPyqsCount.textContent = `${st.pyqs} / ${st.total}`;
    subReviseCount.textContent = `${st.revise} / ${st.total}`;
    subjectProgressFill.style.width = `${st.pct}%`;
    subjectProgressPct.textContent = `${st.pct}%`;
  }

  function matchesFilter(topic) {
    const e = getEntry(topic.id);
    const isAllDone = e.theory && e.pyqs && e.revise;

    if (state.filter === "completed" && !isAllDone) return false;
    if (state.filter === "pending" && isAllDone) return false;
    if (state.filter === "XI" && !topic.cls.includes("XI")) return false;
    if (state.filter === "XII" && !topic.cls.includes("XII")) return false;

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const hay = `${topic.name} ${topic.chapterName} ${topic.rank}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTopicRow(displayNum, topic, showChapterSub) {
    const e = getEntry(topic.id);
    const allDone = e.theory && e.pyqs && e.revise;

    return `
      <div class="topic-row ${allDone ? "all-done" : ""}" data-topic-row="${topic.id}">
        <div class="topic-num">${displayNum}</div>
        <div class="topic-info">
          <div class="topic-name">${escapeHtml(topic.name)}</div>
          ${
            showChapterSub
              ? `<div class="topic-submeta">
                   <span>Ch. ${topic.chapterRank} · ${escapeHtml(topic.chapterName)}</span>
                   <span class="cls-badge ${topic.cls === "XI+XII" ? "cls-split" : ""}">${topic.cls}</span>
                 </div>`
              : ""
          }
        </div>
        <div class="check-group">
          <label class="check-cell">
            <input type="checkbox" data-topic-id="${topic.id}" data-field="theory" ${e.theory ? "checked" : ""} />
            <span class="mobile-check-label">Theory</span>
          </label>
          <label class="check-cell">
            <input type="checkbox" data-topic-id="${topic.id}" data-field="pyqs" ${e.pyqs ? "checked" : ""} />
            <span class="mobile-check-label">PYQ's</span>
          </label>
          <label class="check-cell">
            <input type="checkbox" data-topic-id="${topic.id}" data-field="revise" ${e.revise ? "checked" : ""} />
            <span class="mobile-check-label">Revise</span>
          </label>
        </div>
      </div>
    `;
  }

  function renderSubjectChecklist(subjectKey) {
    applySubjectTheme(subjectKey);
    updateSubjectHeader(subjectKey);

    const sub = window.SYLLABUS_DATA[subjectKey];
    let html = "";

    if (state.viewMode === "chapter") {
      let seq = 0;
      let visibleCount = 0;

      for (const ch of sub.chapters) {
        const chapterTopics = ch.topics.map((t) => {
          seq += 1;
          return {
            seq,
            id: topicId(subjectKey, t.rank),
            rank: t.rank,
            name: t.name,
            chapterRank: ch.rank,
            chapterName: ch.name,
            cls: ch.cls,
            weightage: ch.weightage
          };
        });

        const filtered = chapterTopics.filter(matchesFilter);
        if (filtered.length === 0) continue;
        visibleCount += filtered.length;

        html += `
          <div class="chapter-band">
            <div class="chapter-band-title">Ch. ${ch.rank} · ${escapeHtml(ch.name)}</div>
            <div class="chapter-band-meta">
              <span>${ch.weightage}</span>
              <span class="cls-badge ${ch.cls === "XI+XII" ? "cls-split" : ""}">${ch.cls}</span>
            </div>
          </div>
        `;

        for (const t of filtered) {
          html += renderTopicRow(t.seq, t, false);
        }
      }

      if (visibleCount === 0) {
        html = `<div class="empty-state">No topics match your current search or filter.</div>`;
      }
    } else {
      const flat = getAllSubjectTopics(subjectKey).sort((a, b) => a.rank - b.rank);
      const filtered = flat.filter(matchesFilter);

      if (filtered.length === 0) {
        html = `<div class="empty-state">No topics match your current search or filter.</div>`;
      } else {
        html = filtered.map((t) => renderTopicRow(t.rank, t, true)).join("");
      }
    }

    checklistBody.innerHTML = html;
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
      topicSearchInput.value = "";
      renderSubjectChecklist(view);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function saveTopicToServer(id, entry) {
    const labelSuffix = state.storageMode === "neon" ? "Neon DB" : "Saved";
    setSyncState("saving", "Saving...");

    try {
      const res = await fetch(`/api/progress/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-access-code": state.accessCode
        },
        body: JSON.stringify(entry)
      });

      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      if (data.storage) state.storageMode = data.storage;
      setSyncState("ok", state.storageMode === "neon" ? "Synced · Neon" : "Saved");
    } catch {
      setSyncState("error", "Saved locally");
    }
  }

  async function loadProgressFromServer() {
    const localData = loadLocalMirror();
    setSyncState("saving", "Loading...");

    try {
      const res = await fetch("/api/progress", {
        headers: { "x-access-code": state.accessCode }
      });

      if (res.status === 401) {
        lockApp();
        return;
      }

      if (!res.ok) throw new Error("Load failed");
      const data = await res.json();
      state.storageMode = data.storage || "local";

      const serverProgress = data.progress || {};
      const serverHasData = Object.keys(serverProgress).length > 0;
      const localHasData = Object.keys(localData).length > 0;

      if (!serverHasData && localHasData) {
        // Migrate existing local browser progress up to server / Neon
        state.progress = localData;
        await fetch("/api/progress/bulk", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-access-code": state.accessCode
          },
          body: JSON.stringify({ progress: localData })
        });
      } else {
        state.progress = serverProgress;
        saveLocalMirror();
      }

      setSyncState("ok", state.storageMode === "neon" ? "Synced · Neon" : "Saved");
    } catch {
      state.progress = localData;
      setSyncState("error", "Local mode");
    }

    updateNavCounts();
    if (state.currentView === "overview") {
      renderOverview();
    } else {
      renderSubjectChecklist(state.currentView);
    }
  }

  async function unlockWithCode(code) {
    gateError.hidden = true;
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });

      if (!res.ok) {
        gateError.textContent = "Incorrect access code. Please try again.";
        gateError.hidden = false;
        gateForm.classList.remove("shake");
        void gateForm.offsetWidth;
        gateForm.classList.add("shake");
        gateInput.select();
        return;
      }

      const data = await res.json();
      state.accessCode = code;
      state.storageMode = data.storage || "local";
      sessionStorage.setItem(SESSION_CODE_KEY, code);

      gateScreen.hidden = true;
      appShell.hidden = false;
      await loadProgressFromServer();
      switchView("overview");
    } catch {
      // Fallback check if server is momentarily unavailable
      if (code === "2027") {
        state.accessCode = code;
        sessionStorage.setItem(SESSION_CODE_KEY, code);
        gateScreen.hidden = true;
        appShell.hidden = false;
        state.progress = loadLocalMirror();
        updateNavCounts();
        switchView("overview");
      } else {
        gateError.textContent = "Could not verify code. Check server connection.";
        gateError.hidden = false;
      }
    }
  }

  function lockApp() {
    sessionStorage.removeItem(SESSION_CODE_KEY);
    state.accessCode = "";
    appShell.hidden = true;
    gateScreen.hidden = false;
    gateInput.value = "";
    gateError.hidden = true;
    gateInput.focus();
  }

  // Event Listeners
  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = gateInput.value.trim();
    if (!code) return;
    unlockWithCode(code);
  });

  lockBtn.addEventListener("click", lockApp);
  brandHomeBtn.addEventListener("click", () => switchView("overview"));

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  overviewRowsEl.addEventListener("click", (e) => {
    const target = e.target.closest("[data-open-subject]");
    if (!target) return;
    switchView(target.dataset.openSubject);
  });

  topicSearchInput.addEventListener("input", () => {
    state.search = topicSearchInput.value;
    if (state.currentView !== "overview") {
      renderSubjectChecklist(state.currentView);
    }
  });

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.dataset.mode;
      segBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.currentView !== "overview") {
        renderSubjectChecklist(state.currentView);
      }
    });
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
    if (!cb || cb.type !== "checkbox" || !cb.dataset.topicId) return;

    const id = cb.dataset.topicId;
    const field = cb.dataset.field;
    const entry = getEntry(id);
    entry[field] = cb.checked;

    if (!entry.theory && !entry.pyqs && !entry.revise) {
      delete state.progress[id];
    } else {
      state.progress[id] = entry;
    }

    saveLocalMirror();

    const row = checklistBody.querySelector(`[data-topic-row="${id}"]`);
    if (row) {
      row.classList.toggle("all-done", entry.theory && entry.pyqs && entry.revise);
    }

    updateNavCounts();
    if (state.currentView !== "overview") {
      updateSubjectHeader(state.currentView);
    }

    saveTopicToServer(id, entry);
  });

  // Auto-resume within the same browser tab session
  if (state.accessCode) {
    unlockWithCode(state.accessCode);
  }
})();
