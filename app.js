(function () {
  const root = document.getElementById("appRoot");
  const btnHome = document.getElementById("btnHome");
  const btnResetHome = document.getElementById("btnResetHome");
  const btnHistory = document.getElementById("btnHistory");
  const btnAdmin = document.getElementById("btnAdmin");
  const btnLogout = document.getElementById("btnLogout");
  const userSessionBadge = document.getElementById("userSessionBadge");

  const GRADES = {
    "BOD-3": window.DATA_BOD3,
    "BOD-4": window.DATA_BOD4,
    "BOD-5": window.DATA_BOD5
  };

  // Crisp Lucide Vector Icons (SATU Style — inline SVG, zero CDN dependency)
  const LUCIDE_PATHS = {
    sparkles: `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>`,
    building: `<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>`,
    target: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
    chart: `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
    dashboard: `<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>`,
    sliders: `<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>`,
    clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
    clipboard: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
    video: `<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>`,
    chat: `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
    mail: `<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
    phone: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,
    file: `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
    brain: `<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>`
  };
  function ic(name, size = 18) {
    return `<svg class="lucide-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LUCIDE_PATHS[name] || ""}</svg>`;
  }

  const UNIT_OPTIONS = [
    { value: "Umum (Generik PortrAI)", label: "Standar PortrAI — Perusahaan Fiktif (Non-Asuransi)" },
    { value: "Branch Manager", label: "Branch Manager" },
    { value: "Technical Head", label: "Technical Head (Underwriting & Klaim)" },
    { value: "Underwriting", label: "Underwriting" },
    { value: "Klaim", label: "Klaim" },
    { value: "Subrogasi", label: "Subrogasi" },
    { value: "Keuangan", label: "Keuangan" },
    { value: "Bisnis & Pemasaran", label: "Bisnis & Pemasaran" },
    { value: "Manajemen Risiko", label: "Manajemen Risiko" }
  ];

  function renderUnitOptions(selectedVal, includeAll = false) {
    const allOpt = includeAll
      ? `<option value="Semua" ${selectedVal === "Semua" ? "selected" : ""}>In General — Semua Bidang (Campuran)</option>`
      : "";
    const opts = UNIT_OPTIONS.map(
      (u) => `<option value="${u.value}" ${selectedVal === u.value ? "selected" : ""}>${u.label}</option>`
    ).join("");
    const tailAll = !includeAll
      ? `<option value="Semua" ${selectedVal === "Semua" ? "selected" : ""}>Semua Bidang / Umum</option>`
      : "";
    return allOpt + opts + tailAll;
  }

  function filterPoolByUnit(pool, unitFilter) {
    if (!unitFilter || unitFilter === "Semua") return pool;
    const u = unitFilter.toLowerCase();
    const filtered = pool.filter((s) => {
      if (Array.isArray(s.units)) {
        return s.units.some((tag) => tag.toLowerCase() === u);
      }
      return (s.unit || "").toLowerCase().includes(u);
    });
    return filtered.length > 0 ? filtered : pool;
  }

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem("askrindo_session_v1") || "null");
    } catch {
      return null;
    }
  }

  let state = {
    view: "home",
    currentUser: loadSession(),
    selectedGrade: "BOD-4",
    unitFilter: "Umum (Generik PortrAI)",
    examMode: "quick", // quick | full
    preAssessment: { personalityDone: false, capDone: false, focusArea: null },
    participantName: "",
    participantNip: "",
    supaConnected: false,
    supaMessage: "",
    fullFlow: false,
    flowQueue: [],
    flowResults: {},
    timerInterval: null,
    secondsLeft: 0
  };

  if (state.currentUser) {
    state.selectedGrade = state.currentUser.grade || "BOD-4";
    state.unitFilter = "Umum (Generik PortrAI)";
    state.participantName = state.currentUser.full_name || "";
    state.participantNip = state.currentUser.nip || "";
  }

  function updateTopbarSession() {
    const u = state.currentUser;
    const btnAiHubEl = document.getElementById("btnAiHub");
    if (u) {
      const isAdmin = u.role === "admin";
      userSessionBadge.style.display = "inline-flex";
      userSessionBadge.textContent = isAdmin
        ? `${u.full_name} (ADMIN)`
        : `${u.full_name} (${u.role.toUpperCase()} • ${u.grade})`;
      btnHistory.style.display = isAdmin ? "none" : "inline-flex";
      btnResetHome.style.display = isAdmin ? "none" : "inline-flex";
      btnLogout.style.display = "inline-flex";
      btnAdmin.style.display = isAdmin ? "inline-flex" : "none";
      if (btnAiHubEl) btnAiHubEl.style.display = isAdmin ? "inline-flex" : "none";
    } else {
      userSessionBadge.style.display = "none";
      btnHistory.style.display = "none";
      btnResetHome.style.display = "none";
      btnLogout.style.display = "none";
      btnAdmin.style.display = "none";
      if (btnAiHubEl) btnAiHubEl.style.display = "none";
    }
    if (window.SimetaAI && typeof window.SimetaAI.updateTopbarAiBadge === "function") {
      window.SimetaAI.updateTopbarAiBadge();
    }
  }

  async function initSupabaseStatus() {
    const badge = document.getElementById("supaStatusBadge");
    if (!window.SupabaseService) return;
    const res = await window.SupabaseService.checkConnection();
    state.supaConnected = res.ok;
    state.supaMessage = res.reason || "";
    if (badge) {
      if (res.ok) {
        badge.textContent = "● Server: Terhubung";
        badge.style.background = "#dcfce7";
        badge.style.color = "#047857";
        badge.style.border = "1px solid #86efac";
      } else {
        badge.textContent = "● Mode: Lokal";
        badge.title = res.reason || "Server database belum siap";
        badge.style.background = "#fef3c7";
        badge.style.color = "#b45309";
        badge.style.border = "1px solid #fcd34d";
      }
    }
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function cleanupAllSessions() {
    clearTimer();
    if (typeof window.cleanupPortraiEngine === "function") {
      window.cleanupPortraiEngine();
    }
    if (typeof window.cleanupPreAssessmentCam === "function") {
      window.cleanupPreAssessmentCam();
    }
  }

  function startTimer(seconds, elId, onExpire) {
    clearTimer();
    state.secondsLeft = seconds;
    const update = () => {
      const el = document.getElementById(elId);
      if (!el) return;
      const m = Math.floor(state.secondsLeft / 60);
      const s = state.secondsLeft % 60;
      el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      if (state.secondsLeft <= 60) el.classList.add("danger");
      else el.classList.remove("danger");
    };
    update();
    state.timerInterval = setInterval(() => {
      state.secondsLeft--;
      update();
      if (state.secondsLeft <= 0) {
        clearTimer();
        if (onExpire) onExpire();
      }
    }, 1000);
  }

  function saveHistory(entry) {
    const key = "askrindo_sim_history_v2";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.unshift(entry);
    localStorage.setItem(key, JSON.stringify(list.slice(0, 60)));
  }

  function getHistory() {
    return JSON.parse(localStorage.getItem("askrindo_sim_history_v2") || "[]");
  }

  function trackActivity(category, action, detail = "", meta = null, userOverride = null) {
    if (!window.SupabaseService || typeof window.SupabaseService.logActivity !== "function") return;
    const u = userOverride || state.currentUser || {};
    try {
      window.SupabaseService.logActivity({
        nip: u.nip || state.participantNip || "-",
        fullName: u.full_name || state.participantName || "Tamu / Anonim",
        role: u.role || "pegawai",
        grade: u.role === "admin" ? "ADMIN" : u.grade || state.selectedGrade || "-",
        unit: u.unit || state.unitFilter || "-",
        category,
        action,
        detail,
        meta
      });
    } catch {}
  }
  window.trackSimetaActivity = trackActivity;

  // ======================== ANTI-REPEAT THEME TRACKER & FULL FEEDBACK ARCHIVE ========================
  const COMPLETED_THEMES_KEY = "simeta_completed_themes_v1";
  const BURNOUT_SEED_KEY = "simeta_burnout_seed_v1";

  function getActiveUserKey(nipOverride) {
    return (nipOverride || (state.currentUser && state.currentUser.nip) || "__guest__").trim().toLowerCase();
  }

  function getCompletedThemes(nipOverride) {
    const uKey = getActiveUserKey(nipOverride);
    let store = {};
    try {
      store = JSON.parse(localStorage.getItem(COMPLETED_THEMES_KEY) || "{}");
    } catch {
      store = {};
    }
    if (!Array.isArray(store[uKey])) store[uKey] = [];

    // Seed tema burnout yang sudah pernah dikerjakan pengguna (hanya sekali, dapat di-reset di Riwayat Skor)
    const seedFlag = `${BURNOUT_SEED_KEY}_${uKey}`;
    if (!localStorage.getItem(seedFlag)) {
      const burnoutTitle = "Penurunan Produktivitas Tim & Gejala Burnout Pasca-Restrukturisasi";
      if (!store[uKey].some((x) => x.id === "gen4-p2" || (x.title || "").toLowerCase().includes("burnout"))) {
        store[uKey].push({
          id: "gen4-p2",
          title: burnoutTitle,
          date: "Sudah dikerjakan sebelumnya"
        });
        try {
          localStorage.setItem(COMPLETED_THEMES_KEY, JSON.stringify(store));
        } catch {}
      }
      try {
        localStorage.setItem(seedFlag, "1");
      } catch {}
    }

    // Gabungkan juga dari riwayat lokal yang memiliki scenarioTitle/scenarioId
    const localHist = getHistory().filter((h) => !state.currentUser || !h.participantNip || h.participantNip === state.currentUser.nip);
    localHist.forEach((h) => {
      const d = h && h.details && !Array.isArray(h.details) ? h.details : null;
      const tList = [];
      if (h.scenarioTitle) tList.push({ id: h.scenarioId || "", title: h.scenarioTitle, date: h.date });
      if (d && d.scenarioTitle) tList.push({ id: d.scenarioId || "", title: d.scenarioTitle, date: h.date });
      if (d && Array.isArray(d.scenariosCompleted)) {
        d.scenariosCompleted.forEach((sc) => tList.push({ id: sc.id || "", title: sc.title || "", date: h.date }));
      }
      tList.forEach((entry) => {
        if (!entry.title) return;
        const exists = store[uKey].some(
          (x) => (entry.id && x.id === entry.id) || (x.title || "").toLowerCase() === entry.title.toLowerCase()
        );
        if (!exists) store[uKey].push(entry);
      });
    });

    return store[uKey];
  }

  function markThemeCompleted(item, nipOverride) {
    if (!item || (!item.id && !item.title)) return;
    const uKey = getActiveUserKey(nipOverride);
    let store = {};
    try {
      store = JSON.parse(localStorage.getItem(COMPLETED_THEMES_KEY) || "{}");
    } catch {
      store = {};
    }
    if (!Array.isArray(store[uKey])) store[uKey] = [];
    const exists = store[uKey].some(
      (x) => (item.id && x.id === item.id) || (item.title && (x.title || "").toLowerCase() === item.title.toLowerCase())
    );
    if (!exists) {
      store[uKey].unshift({
        id: item.id || "",
        title: item.title || "Skenario Simulasi",
        date: new Date().toLocaleString("id-ID")
      });
      try {
        localStorage.setItem(COMPLETED_THEMES_KEY, JSON.stringify(store));
      } catch {}
    }
  }

  function unmarkThemeCompleted(matchTitle, nipOverride) {
    const uKey = getActiveUserKey(nipOverride);
    let store = {};
    try {
      store = JSON.parse(localStorage.getItem(COMPLETED_THEMES_KEY) || "{}");
    } catch {
      store = {};
    }
    if (!Array.isArray(store[uKey])) return;
    store[uKey] = store[uKey].filter((x) => (x.title || "").toLowerCase() !== String(matchTitle || "").toLowerCase());
    try {
      localStorage.setItem(COMPLETED_THEMES_KEY, JSON.stringify(store));
    } catch {}
  }

  async function syncCompletedThemesFromCloud() {
    if (!state.currentUser || !window.SupabaseService) return getCompletedThemes();
    try {
      const res = await window.SupabaseService.fetchResults(50, state.currentUser.nip);
      if (res && res.ok && Array.isArray(res.data)) {
        res.data.forEach((row) => {
          const d = row && row.details && !Array.isArray(row.details) ? row.details : null;
          if (d && d.scenarioTitle) {
            markThemeCompleted({ id: d.scenarioId || "", title: d.scenarioTitle });
          }
          if (d && Array.isArray(d.scenariosCompleted)) {
            d.scenariosCompleted.forEach((sc) => markThemeCompleted({ id: sc.id || "", title: sc.title || "" }));
          }
        });
      }
    } catch {}
    return getCompletedThemes();
  }

  function isThemeCompleted(scenario, completedList) {
    if (!scenario) return false;
    const list = completedList || getCompletedThemes();
    const sId = String(scenario.id || "").toLowerCase();
    const sTitle = String(scenario.title || "").toLowerCase().trim();
    return list.some((x) => {
      const xId = String(x.id || "").toLowerCase();
      const xTitle = String(x.title || "").toLowerCase().trim();
      return (sId && xId && sId === xId) || (sTitle && xTitle && sTitle === xTitle);
    });
  }

  async function persistScenarioDossier({ item, dossier, gradeId }) {
    markThemeCompleted(item);
    const derivedStrengths = (dossier.competencies || [])
      .filter((c) => c.score >= (dossier.targetBench || 3.6))
      .map((c) => `[${c.name} — ${c.score.toFixed(1)}/5.0] ${c.rationale}`);
    const derivedImprovements = (dossier.competencies || [])
      .filter((c) => c.score < (dossier.targetBench || 3.6))
      .map((c) => `[${c.name} — ${c.score.toFixed(1)}/5.0] ${c.rationale}`);

    const entry = {
      id: `res-${Date.now()}`,
      date: new Date().toLocaleString("id-ID"),
      participantName: state.participantName || (state.currentUser && state.currentUser.full_name) || "Anonim",
      participantNip: state.participantNip || (state.currentUser && state.currentUser.nip) || "-",
      grade: gradeId || state.selectedGrade,
      unit: item.unit || state.unitFilter,
      scenarioId: item.id || "",
      scenarioTitle: item.title || "Simulasi PortrAI",
      score: dossier.overallScore100,
      compositeBars: dossier.compositeBars,
      status: (dossier.readinessTier && dossier.readinessTier.label) || "Selesai",
      details: {
        type: "portrai_dossier",
        mode: dossier.mode,
        engineLabel: dossier.engineLabel,
        scenarioId: item.id || "",
        scenarioTitle: item.title || "Simulasi PortrAI",
        compositeBars: dossier.compositeBars,
        targetBench: dossier.targetBench,
        readinessTier: dossier.readinessTier,
        executiveSummary: dossier.executiveSummary,
        competencies: dossier.competencies,
        starEvidence: dossier.starEvidence,
        idp: dossier.idp,
        telemetry: dossier.telemetry,
        strengths: derivedStrengths,
        improvements: derivedImprovements,
        scenariosCompleted: [{ id: item.id || "", title: item.title || "Simulasi PortrAI" }]
      }
    };

    saveHistory(entry);
    trackActivity(
      "ASSESSMENT",
      "Selesai Simulasi & Skor",
      `Skor ${entry.score}/100 • BARS ${Number(entry.compositeBars || 0).toFixed(2)}/5 (${entry.status}) — Tema: "${entry.scenarioTitle}" (${entry.grade}).`,
      { score: entry.score, compositeBars: entry.compositeBars, scenarioId: entry.scenarioId }
    );
    let cloudOk = false;
    if (window.SupabaseService) {
      const r = await window.SupabaseService.saveResult(entry);
      cloudOk = Boolean(r && r.ok);
    }
    return { ok: true, cloudOk, entry };
  }

  // ======================== LOGIN & REGISTER ========================
  function renderLogin() {
    cleanupAllSessions();
    updateTopbarSession();
    let mode = "login"; // login | register
    let msg = "";

    function draw() {
      root.innerHTML = `
        <div class="login-showcase">
          <!-- Left Visual Showcase Panel -->
          <div class="login-hero-panel">
            <div>
              <div class="hero-kicker" style="display:inline-flex;align-items:center;gap:6px;">${ic("sparkles", 14)} AI-ENABLED ASSESSMENT CENTER</div>
              <div class="login-hero-title">Simulasi Assessment Terpadu &amp; Interaktif</div>
              <p class="login-hero-sub">
                Persiapkan diri Anda menghadapi asesmen kompetensi dengan simulasi <strong>Virtual Office 5-Modul</strong>,
                wawancara perilaku <strong>STAR</strong>, serta analitik kepribadian <strong>OCEAN &amp; Psychometric</strong>.
              </p>

              <div class="feature-bento-list">
                <div class="feature-bento-item">
                  <div class="feature-bento-icon">${ic("building", 22)}</div>
                  <div>
                    <div style="font-weight:800;font-size:14px;">PortrAI Virtual Office &amp; Live Call</div>
                    <div style="font-size:12.5px;color:#cbd5e1;">Simulasi Email, Chat AI adaptif, interupsi Telepon Masuk bersuara natural, &amp; Dokumen Analisa Bisnis.</div>
                  </div>
                </div>
                <div class="feature-bento-item">
                  <div class="feature-bento-icon blue">${ic("target", 22)}</div>
                  <div>
                    <div style="font-weight:800;font-size:14px;">Career Achievement Portfolio &amp; Async Video</div>
                    <div style="font-size:12.5px;color:#cbd5e1;">Evaluasi bukti perilaku STAR serta perekaman presentasi video kamera + transkripsi suara otomatis.</div>
                  </div>
                </div>
                <div class="feature-bento-item">
                  <div class="feature-bento-icon emerald">${ic("chart", 22)}</div>
                  <div>
                    <div style="font-weight:800;font-size:14px;">Radar Kompetensi &amp; Bank Soal Acak</div>
                    <div style="font-size:12.5px;color:#cbd5e1;">Skenario spesifik unit maupun korporat umum yang diacak setiap sesi beserta laporan kesiapan instan.</div>
                  </div>
                </div>
              </div>
            </div>

            <div style="margin-top:24px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.16);display:flex;justify-content:space-between;font-size:12px;color:#bae6fd;">
              <span>SIMETA • BOD-3, BOD-4 &amp; BOD-5</span>
              <span>PortrAI • DIVE V.2 • CAP • Kompetensi IFG</span>
            </div>
          </div>

          <!-- Right Auth Card -->
          <div class="login-form-card">
            <div style="text-align:center;margin-bottom:12px;">
              <img src="logo-transparent.png" alt="Logo Assessment" class="login-brand-logo" />
              <span class="grade-badge">SIMETA • Simulasi Assessment Terpadu</span>
              <h2 style="font-size:21px;color:var(--primary);margin-bottom:3px;">${mode === "login" ? "Masuk ke SIMETA" : "Registrasi Akun Pegawai"}</h2>
              <p style="font-size:12.5px;color:var(--text-muted);">${mode === "login" ? "Gunakan NIP / Username Anda untuk memulai sesi simulasi." : "Lengkapi data pegawai di bawah untuk mendaftar akun baru."}</p>
            </div>

            <div class="auth-mode-tabs">
              <button class="auth-mode-tab ${mode === "login" ? "active" : ""}" id="tabSwitchLogin">Masuk Akun</button>
              <button class="auth-mode-tab ${mode === "register" ? "active" : ""}" id="tabSwitchReg">Daftar Baru</button>
            </div>

            ${msg ? `<div class="feedback-box warn" style="margin-bottom:12px;margin-top:0;">${msg}</div>` : ""}

            ${
              mode === "login"
                ? `
              <div style="display:flex;flex-direction:column;gap:11px;">
                <div>
                  <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">NIP / Username</label>
                  <input type="text" id="loginNip" class="select-input" style="width:100%;" placeholder="Masukkan NIP atau username" />
                </div>
                <div>
                  <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Password</label>
                  <div class="pw-input-wrap">
                    <input type="password" id="loginPw" class="select-input" style="width:100%;padding-right:42px;" placeholder="Masukkan password" />
                    <button type="button" class="pw-eye-btn" id="btnToggleLoginPw" title="Tampilkan / Sembunyikan Password">👁️</button>
                  </div>
                </div>
                <button class="btn btn-primary" id="btnDoLogin" style="margin-top:4px;padding:11px;">Masuk ke Portal Simulasi →</button>
                <div style="text-align:center;font-size:12.5px;color:var(--text-muted);margin-top:2px;">
                  Belum punya akun pegawai? <a href="#" id="linkToReg" style="color:#4f46e5;font-weight:700;">Daftar di sini</a>
                </div>
              </div>
            `
                : `
              <div style="display:flex;flex-direction:column;gap:9px;">
                <div class="grid-2" style="gap:10px;grid-template-columns:1fr 1fr;">
                  <div>
                    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:3px;">NIP / NPP Pegawai</label>
                    <input type="text" id="regNip" class="select-input" style="width:100%;min-width:0;" placeholder="Contoh: 19900123" />
                  </div>
                  <div>
                    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:3px;">Nama Lengkap</label>
                    <input type="text" id="regName" class="select-input" style="width:100%;min-width:0;" placeholder="Nama lengkap" />
                  </div>
                </div>
                <div class="grid-2" style="gap:10px;grid-template-columns:1fr 1fr;">
                  <div>
                    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:3px;">Level / Grade</label>
                    <select id="regGrade" class="select-input" style="width:100%;min-width:0;">
                      <option value="BOD-3">BOD-3 (Grade 15–16)</option>
                      <option value="BOD-4" selected>BOD-4 (Grade 12–14)</option>
                      <option value="BOD-5">BOD-5 (Grade 8–11)</option>
                    </select>
                  </div>
                  <div>
                    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:3px;">Unit / Bidang</label>
                    <select id="regUnit" class="select-input" style="width:100%;min-width:0;">
                      ${renderUnitOptions("Underwriting", false)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style="font-size:12px;font-weight:700;display:block;margin-bottom:3px;">Password</label>
                  <input type="password" id="regPw" class="select-input" style="width:100%;" placeholder="Minimal 6 karakter" />
                </div>
                <button class="btn btn-emerald" id="btnDoReg" style="margin-top:4px;padding:11px;">Kirim Pendaftaran Pegawai</button>
                <div style="text-align:center;font-size:12.5px;color:var(--text-muted);margin-top:2px;">
                  Sudah punya akun? <a href="#" id="linkToLogin" style="color:#4f46e5;font-weight:700;">Masuk di sini</a>
                </div>
              </div>
            `
            }
          </div>
        </div>
      `;

      document.getElementById("tabSwitchLogin").addEventListener("click", () => {
        mode = "login";
        msg = "";
        draw();
      });
      document.getElementById("tabSwitchReg").addEventListener("click", () => {
        mode = "register";
        msg = "";
        draw();
      });

      if (mode === "login") {
        const submitLogin = async () => {
          const nip = document.getElementById("loginNip").value.trim();
          const pw = document.getElementById("loginPw").value;
          if (!nip || !pw) {
            msg = "NIP/Username dan Password wajib diisi.";
            draw();
            return;
          }
          const btn = document.getElementById("btnDoLogin");
          btn.disabled = true;
          btn.textContent = "Memeriksa...";
          const res = await window.SupabaseService.login(nip, pw);
          if (!res.ok) {
            trackActivity("AUTH", "Login Gagal", `Percobaan masuk NIP "${nip}" gagal: ${res.reason}`, { nip }, { nip, full_name: `Percobaan (${nip})`, role: "guest", grade: "-", unit: "-" });
            msg = res.reason;
            draw();
            return;
          }
          state.currentUser = res.user;
          state.selectedGrade = res.user.grade || "BOD-4";
          state.unitFilter = "Umum (Generik PortrAI)";
          state.participantName = res.user.full_name;
          state.participantNip = res.user.nip;
          localStorage.setItem("askrindo_session_v1", JSON.stringify(res.user));
          if (res.user.role === "admin" && window.SimetaAI && typeof window.SimetaAI.setAdminAuthHash === "function" && window.SupabaseService && typeof window.SupabaseService.hashPassword === "function") {
            const admHash = await window.SupabaseService.hashPassword(pw);
            window.SimetaAI.setAdminAuthHash(admHash);
          } else if (window.SimetaAI && typeof window.SimetaAI.clearAdminAuthHash === "function") {
            window.SimetaAI.clearAdminAuthHash();
          }
          trackActivity(
            "AUTH",
            "Login Berhasil",
            res.user.role === "admin"
              ? "Masuk sebagai Administrator SDM ke Panel Admin."
              : `Masuk ke portal SIMETA (${res.user.grade} • ${res.user.unit}).`
          );
          updateTopbarSession();
          if (res.user.role === "admin") renderAdminPanel();
          else renderHome();
        };
        document.getElementById("btnDoLogin").addEventListener("click", submitLogin);
        const btnEye = document.getElementById("btnToggleLoginPw");
        if (btnEye) {
          btnEye.addEventListener("click", () => {
            const pwEl = document.getElementById("loginPw");
            if (!pwEl) return;
            const isPw = pwEl.type === "password";
            pwEl.type = isPw ? "text" : "password";
            btnEye.textContent = isPw ? "🙈" : "👁️";
          });
        }
        document.getElementById("loginPw").addEventListener("keydown", (e) => {
          if (e.key === "Enter") submitLogin();
        });
        document.getElementById("linkToReg").addEventListener("click", (e) => {
          e.preventDefault();
          mode = "register";
          msg = "";
          draw();
        });
      } else {
        document.getElementById("btnDoReg").addEventListener("click", async () => {
          const nip = document.getElementById("regNip").value.trim();
          const full_name = document.getElementById("regName").value.trim();
          const grade = document.getElementById("regGrade").value;
          const unit = document.getElementById("regUnit").value;
          const password = document.getElementById("regPw").value;
          if (!nip || !full_name || password.length < 6) {
            msg = "Mohon lengkapi NIP, Nama Lengkap, dan Password minimal 6 karakter.";
            draw();
            return;
          }
          const btn = document.getElementById("btnDoReg");
          btn.disabled = true;
          btn.textContent = "Mendaftar...";
          const res = await window.SupabaseService.createUser({
            nip,
            full_name,
            password,
            role: "pegawai",
            grade,
            unit,
            is_active: false,
            allow_all_grades: false
          });
          if (!res.ok) {
            msg = res.reason;
            draw();
            return;
          }
          trackActivity(
            "AUTH",
            "Registrasi Pegawai Baru",
            `Mendaftar akun baru ${full_name} (NIP: ${nip}, ${grade}, ${unit}) — menunggu verifikasi Admin.`,
            { nip, grade, unit },
            { nip, full_name, role: "pegawai", grade, unit }
          );
          mode = "login";
          msg = `✓ Pendaftaran untuk NIP ${nip} (${full_name}) berhasil! Akun Anda menunggu verifikasi & aktivasi oleh Admin sebelum dapat login.`;
          draw();
        });
        document.getElementById("linkToLogin").addEventListener("click", (e) => {
          e.preventDefault();
          mode = "login";
          msg = "";
          draw();
        });
      }
    }

    draw();
  }

  // ======================== HOME VIEW ========================
  function renderHome() {
    if (!state.currentUser) {
      renderLogin();
      return;
    }
    if (state.currentUser.role === "admin") {
      renderAdminPanel();
      return;
    }
    cleanupAllSessions();
    updateTopbarSession();
    state.view = "home";
    state.fullFlow = false;
    state.flowQueue = [];
    state.flowResults = {};

    root.innerHTML = `
      <div class="card hero-card">
        <div class="hero-kicker" style="display:inline-flex;align-items:center;gap:6px;">${ic("dashboard", 14)} SIMETA DASHBOARD • PORTAL SIMULASI KOMPETENSI</div>
        <h1>Selamat Datang, ${state.currentUser.full_name}</h1>
        <p>
          Pilih <strong>Fokus Unit / Skenario</strong> dan <strong>Mode Waktu</strong> di bawah ini, lalu mulai simulasi lengkap 3 metode atau latihan spesifik per instrumen asesmen.
        </p>

        <div class="hero-stats-strip">
          <div class="hero-stat-pill">
            <div class="hero-stat-label">Profil &amp; NIP Pegawai</div>
            <div class="hero-stat-val">${state.currentUser.nip} • ${state.currentUser.grade}</div>
          </div>
          <div class="hero-stat-pill">
            <div class="hero-stat-label">Unit Terdaftar</div>
            <div class="hero-stat-val">${state.currentUser.unit}</div>
          </div>
          <div class="hero-stat-pill">
            <div class="hero-stat-label">Hak Akses Simulasi</div>
            <div class="hero-stat-val">${state.currentUser.role === "admin" || state.currentUser.allow_all_grades ? "Semua Level (BOD 3–5)" : "Khusus " + state.currentUser.grade}</div>
          </div>
        </div>

        <div class="filter-bar">
          <label for="unitSelect" style="display:inline-flex;align-items:center;gap:6px;">${ic("sliders", 15)} Fokus Soal / Unit:</label>
          <select id="unitSelect" class="select-input">
            ${renderUnitOptions(state.unitFilter, true)}
          </select>
          <label for="modeSelect" style="display:inline-flex;align-items:center;gap:6px;">${ic("clock", 15)} Mode Waktu:</label>
          <select id="modeSelect" class="select-input">
            <option value="quick" ${state.examMode === "quick" ? "selected" : ""}>Latihan Cepat (Ringkas ~15–45 mnt)</option>
            <option value="full" ${state.examMode === "full" ? "selected" : ""}>Simulasi Penuh (Standar Asli 180–240 mnt)</option>
          </select>
        </div>
      </div>

      <!-- 3-Column Colorful Bento Quick Launch Hub -->
      <div class="bento-quick-grid">
        <button type="button" class="bento-quick-card violet" id="btnHomeOpenPlaybook">
          <div class="bq-icon">🎬</div>
          <div class="bq-text">
            <div class="bq-kicker">PLAYBOOK RESMI PORTRAI</div>
            <div class="bq-title">9 Video Panduan Platform</div>
            <div class="bq-sub">Pelajari alur Beranda, Email, Chat, Call &amp; AI Assistant (±11 mnt).</div>
          </div>
          <span class="bq-arrow">→</span>
        </button>

        <button type="button" class="bento-quick-card teal" id="btnHomeOpenOverview">
          <div class="bq-icon">📖</div>
          <div class="bq-text">
            <div class="bq-kicker">DOKUMEN PRA-ASESMEN</div>
            <div class="bq-title">Latar Belakang AMBOJA (10 Hal)</div>
            <div class="bq-sub">Baca visi, pemegang saham, milestone &amp; struktur organisasi Anda.</div>
          </div>
          <span class="bq-arrow">→</span>
        </button>

        <button type="button" class="bento-quick-card sunset" id="btnHomeAiGen">
          <div class="bq-icon">⚡</div>
          <div class="bq-text">
            <div class="bq-kicker">AI SCENARIO SYNTHESIZER</div>
            <div class="bq-title">Generate Kasus Baru (AI)</div>
            <div class="bq-sub">Ciptakan skenario krisis baru tanpa pengulangan soal statis.</div>
          </div>
          <span class="bq-arrow">→</span>
        </button>
      </div>

      <div class="grid-3">
        ${
          state.currentUser.role === "admin" || state.currentUser.allow_all_grades
            ? `
              ${renderGradeCard("BOD-3", "Grade 15–16", "145 Pegawai", "amber")}
              ${renderGradeCard("BOD-4", "Grade 12–14", "523 Pegawai", "")}
              ${renderGradeCard("BOD-5", "Grade 8–11", "253 Pegawai", "emerald")}
            `
            : state.currentUser.grade === "BOD-3"
            ? renderGradeCard("BOD-3", "Grade 15–16", "145 Pegawai", "amber")
            : state.currentUser.grade === "BOD-5"
            ? renderGradeCard("BOD-5", "Grade 8–11", "253 Pegawai", "emerald")
            : renderGradeCard("BOD-4", "Grade 12–14", "523 Pegawai", "")
        }
      </div>
    `;

    document.getElementById("unitSelect").addEventListener("change", (e) => {
      state.unitFilter = e.target.value;
    });
    document.getElementById("modeSelect").addEventListener("change", (e) => {
      state.examMode = e.target.value;
    });

    const btnHomePb = document.getElementById("btnHomeOpenPlaybook");
    if (btnHomePb) {
      btnHomePb.addEventListener("click", () => {
        trackActivity("LEARNING", "Buka Playbook PortrAI", "Membuka panduan video interaktif PortrAI (5 modul).");
        if (window.PortraiPlaybook) window.PortraiPlaybook.openModal("playbook", "GM of Earth Manufacturing");
      });
    }
    const btnHomeOv = document.getElementById("btnHomeOpenOverview");
    if (btnHomeOv) {
      btnHomeOv.addEventListener("click", () => {
        trackActivity("LEARNING", "Buka Profil AMBOJA", "Membaca booklet Company Overview AMBOJA (10 halaman).");
        if (window.PortraiPlaybook) window.PortraiPlaybook.openModal("overview", "GM of Earth Manufacturing");
      });
    }
    const btnHomeAiGen = document.getElementById("btnHomeAiGen");
    if (btnHomeAiGen) {
      btnHomeAiGen.addEventListener("click", () => {
        if (!window.SimetaAI) return;
        const targetG = state.currentUser && state.currentUser.grade === "BOD-3" ? "BOD-3" : "BOD-4";
        window.SimetaAI.openScenarioGeneratorModal({
          gradeId: targetG,
          onLaunchScenario: (gId, customScenario) => {
            trackActivity("ASSESSMENT", "Generate Skenario AI", `Menciptakan & memulai skenario dinamis: ${customScenario.title || "Skenario AI"} (${gId}).`, { gradeId: gId });
            state.selectedGrade = gId;
            state.fullFlow = false;
            state.flowResults = {};
            renderPotrai(gId, customScenario);
          }
        });
      });
    }

    document.querySelectorAll("[data-start-full]").forEach((btn) => {
      btn.addEventListener("click", () => startFullAssessment(btn.getAttribute("data-start-full")));
    });

    document.querySelectorAll("[data-start-method]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedGrade = btn.getAttribute("data-grade");
        state.fullFlow = false;
        state.flowResults = {};
        launchMethod(state.selectedGrade, btn.getAttribute("data-start-method"));
      });
    });
  }

  function renderGradeCard(gradeId, gradeRange, headcount, badgeColor) {
    const data = GRADES[gradeId];
    const methodsHtml = data.methods
      .map(
        (m, idx) => `
      <li>
        <div>
          <strong>${idx + 1}. ${m.name}</strong>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${m.desc}</div>
        </div>
        <button class="btn btn-outline-dark btn-sm" data-grade="${gradeId}" data-start-method="${m.id}">Latih</button>
      </li>
    `
      )
      .join("");

    const spHtml =
      Array.isArray(data.successProfile) && data.successProfile.length
        ? `
      <details style="margin-bottom:14px;background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:8px 12px;">
        <summary style="font-size:12px;font-weight:700;color:var(--primary);cursor:pointer;display:flex;align-items:center;gap:6px;">
          ${ic("clipboard", 14)} Lihat Success Profile (${data.successProfile.length} Kompetensi IFG)
        </summary>
        <div class="tag-row" style="margin-top:8px;">
          ${data.successProfile.map((c, i) => `<span class="tag" style="background:#e6f0f7;color:#002B49;">${i + 1}. ${c}</span>`).join("")}
        </div>
      </details>
    `
        : "";

    return `
      <div class="card grade-card">
        <div>
          <span class="grade-badge ${badgeColor}">${gradeRange} • ${headcount}</span>
          <div class="grade-title">${data.title}</div>
          <div class="grade-meta">${data.roleLabel}</div>
          ${spHtml}
          <ul class="method-list">${methodsHtml}</ul>
        </div>
        <button class="btn btn-primary" data-start-full="${gradeId}">
          Mulai Simulasi Lengkap (${gradeId})
        </button>
      </div>
    `;
  }

  function isGradeAllowed(gradeId) {
    if (!state.currentUser) return false;
    if (state.currentUser.role === "admin") return false;
    if (state.currentUser.allow_all_grades) return true;
    return state.currentUser.grade === gradeId;
  }

  async function persistPreProgress(gradeId) {
    if (!state.currentUser || !window.SupabaseService) return;
    const pfSafe = state.preFlow ? { ...state.preFlow, faceDataUrl: null } : null;
    await window.SupabaseService.savePreProgress({
      nip: state.currentUser.nip,
      fullName: state.currentUser.full_name,
      grade: gradeId || state.selectedGrade,
      unit: state.currentUser.unit || state.unitFilter,
      payload: {
        preAssessment: state.preAssessment,
        preFlow: pfSafe,
        flowResults: {
          personality: state.flowResults.personality || null,
          psychometric: typeof state.flowResults.psychometric === "number" ? state.flowResults.psychometric : null,
          psychometricTelemetry: state.flowResults.psychometricTelemetry || null,
          cap: typeof state.flowResults.cap === "number" ? state.flowResults.cap : null,
          capTelemetry: state.flowResults.capTelemetry || null,
          move: typeof state.flowResults.move === "number" ? state.flowResults.move : null,
          moveTelemetry: state.flowResults.moveTelemetry || null,
          casestudy: Array.isArray(state.flowResults.casestudy) ? state.flowResults.casestudy : null,
          casestudyTelemetry: state.flowResults.casestudyTelemetry || null,
          presentation: typeof state.flowResults.presentation === "number" ? state.flowResults.presentation : null,
          presentationTelemetry: state.flowResults.presentationTelemetry || null
        }
      }
    });
  }

  async function hydratePreProgress(gradeId) {
    if (!state.currentUser || !window.SupabaseService) return false;
    const res = await window.SupabaseService.loadPreProgress(state.currentUser.nip, gradeId);
    if (res && res.ok && res.data) {
      const d = res.data;
      if (d.preAssessment) {
        state.preAssessment = {
          personalityDone: Boolean(d.preAssessment.personalityDone),
          capDone: Boolean(d.preAssessment.capDone),
          focusArea: d.preAssessment.focusArea || null
        };
      }
      if (d.flowResults) {
        if (d.flowResults.personality) state.flowResults.personality = d.flowResults.personality;
        if (typeof d.flowResults.psychometric === "number") state.flowResults.psychometric = d.flowResults.psychometric;
        if (d.flowResults.psychometricTelemetry) state.flowResults.psychometricTelemetry = d.flowResults.psychometricTelemetry;
        if (typeof d.flowResults.cap === "number") state.flowResults.cap = d.flowResults.cap;
        if (d.flowResults.capTelemetry) state.flowResults.capTelemetry = d.flowResults.capTelemetry;
        if (typeof d.flowResults.move === "number") state.flowResults.move = d.flowResults.move;
        if (d.flowResults.moveTelemetry) state.flowResults.moveTelemetry = d.flowResults.moveTelemetry;
        if (Array.isArray(d.flowResults.casestudy)) state.flowResults.casestudy = d.flowResults.casestudy;
        if (d.flowResults.casestudyTelemetry) state.flowResults.casestudyTelemetry = d.flowResults.casestudyTelemetry;
        if (typeof d.flowResults.presentation === "number") state.flowResults.presentation = d.flowResults.presentation;
        if (d.flowResults.presentationTelemetry) state.flowResults.presentationTelemetry = d.flowResults.presentationTelemetry;
      }
      if (d.preFlow) {
        state.preFlow = { ...d.preFlow };
        if (state.preAssessment.personalityDone || state.preAssessment.capDone || typeof state.flowResults.psychometric === "number") {
          state.preFlow.step = "lobby";
        }
      } else if (state.preAssessment.personalityDone || state.preAssessment.capDone || typeof state.flowResults.psychometric === "number") {
        state.preFlow = {
          step: "lobby",
          email: localStorage.getItem("simeta_email") || "",
          dob: localStorage.getItem("simeta_dob") || "",
          consentAccepted: true,
          faceCaptured: true,
          faceDataUrl: null,
          diveStart: "-",
          diveEnd: state.preAssessment.personalityDone ? "Tersimpan" : "-",
          capStart: "-",
          capEnd: state.preAssessment.capDone ? "Tersimpan" : "-"
        };
      }
      return true;
    }
    return false;
  }

  function openPreAssessmentLobby(gradeId) {
    if (state.currentUser && state.currentUser.role === "admin") {
      window.SimetaDialog.alert({
        variant: "primary",
        icon: "lock",
        badge: "AKSES ADMIN",
        title: "Mode Administrator",
        message: "Akun Admin hanya berfungsi untuk mengelola data pegawai dan tidak dapat mengerjakan sesi assessment.",
        confirmText: "Buka Panel Admin"
      }).then(() => renderAdminPanel());
      return;
    }
    state.selectedGrade = gradeId;
    state.inPreLobby = true;
    if (typeof window.renderPreAssessmentFlow === "function") {
      window.renderPreAssessmentFlow({
        root,
        gradeId,
        data: GRADES[gradeId],
        state,
        cleanupAllSessions,
        onLaunchPersonality: () => {
          state.fullFlow = false;
          renderOceanPersonality(gradeId);
        },
        onLaunchCap: () => {
          state.fullFlow = false;
          renderCapStar(gradeId);
        },
        onLaunchCognitive: () => {
          state.fullFlow = false;
          renderPsychometric(gradeId);
        },
        onLaunchMove: () => {
          state.fullFlow = false;
          renderMoveTest(gradeId);
        },
        onLaunchCaseStudy: () => {
          state.fullFlow = false;
          renderCaseStudy(gradeId, "written-only");
        },
        onLaunchPresentation: () => {
          state.fullFlow = false;
          renderSelfPresentation(gradeId);
        },
        onLaunchMainAssessment: () => {
          state.inPreLobby = false;
          state.fullFlow = true;
          state.flowQueue = [];
          if (gradeId === "BOD-5") renderCaseStudy(gradeId);
          else renderPotrai(gradeId);
        },
        onFinishBod5Report: () => {
          state.inPreLobby = false;
          state.fullFlow = false;
          renderReport();
        },
        onBackHome: () => {
          state.inPreLobby = false;
          renderHome();
        },
        onSaveProgress: () => {
          persistPreProgress(gradeId);
        },
        onResetProgress: async () => {
          trackActivity("ASSESSMENT", "Reset Progres Pra-Asesmen", `Mereset progres Pre-Assessment untuk grade ${gradeId}.`);
          if (state.currentUser && window.SupabaseService) {
            await window.SupabaseService.clearPreProgress({
              nip: state.currentUser.nip,
              fullName: state.currentUser.full_name,
              grade: gradeId,
              unit: state.currentUser.unit || state.unitFilter
            });
          }
          state.preAssessment = { personalityDone: false, capDone: false, focusArea: null };
          state.flowResults = {};
          state.preFlow = null;
          openPreAssessmentLobby(gradeId);
        }
      });
    }
  }

  async function startFullAssessment(gradeId) {
    if (state.currentUser && state.currentUser.role === "admin") {
      await window.SimetaDialog.alert({
        variant: "primary",
        icon: "lock",
        badge: "AKSES ADMIN",
        title: "Mode Administrator",
        message: "Akun Admin hanya berfungsi untuk mengelola data pegawai dan tidak dapat mengerjakan sesi assessment.",
        confirmText: "Buka Panel Admin"
      });
      renderAdminPanel();
      return;
    }
    if (!isGradeAllowed(gradeId)) {
      await window.SimetaDialog.alert({
        variant: "warning",
        icon: "lock",
        badge: "AKSES GRADE TERBATAS",
        title: "Grade Tidak Sesuai Akun",
        message: `Akun Anda hanya diizinkan mengakses simulasi untuk grade ${state.currentUser.grade}.`,
        confirmText: "Mengerti"
      });
      return;
    }
    state.selectedGrade = gradeId;
    state.fullFlow = true;
    state.flowResults = {};
    state.preAssessment = { personalityDone: false, capDone: false, focusArea: null };
    state.preFlow = null;
    trackActivity("ASSESSMENT", "Mulai Alur Asesmen Penuh", `Memulai sesi Pre-Assessment & Simulasi penuh (${gradeId} • Unit: ${state.unitFilter} • Mode: ${state.examMode}).`);
    await hydratePreProgress(gradeId);
    openPreAssessmentLobby(gradeId);
  }

  function nextInFlow() {
    if (!state.fullFlow || state.flowQueue.length === 0) {
      renderReport();
      return;
    }
    launchMethod(state.selectedGrade, state.flowQueue.shift());
  }

  async function launchMethod(gradeId, methodId) {
    if (state.currentUser && state.currentUser.role === "admin") {
      await window.SimetaDialog.alert({
        variant: "primary",
        icon: "lock",
        badge: "AKSES ADMIN",
        title: "Mode Administrator",
        message: "Akun Admin hanya berfungsi untuk mengelola data pegawai dan tidak dapat mengerjakan sesi assessment.",
        confirmText: "Buka Panel Admin"
      });
      renderAdminPanel();
      return;
    }
    if (!isGradeAllowed(gradeId)) {
      await window.SimetaDialog.alert({
        variant: "warning",
        icon: "lock",
        badge: "AKSES GRADE TERBATAS",
        title: "Grade Tidak Sesuai Akun",
        message: `Akun Anda hanya diizinkan mengakses simulasi untuk grade ${state.currentUser.grade}.`,
        confirmText: "Mengerti"
      });
      return;
    }
    if (
      !state.fullFlow &&
      methodId === "potrai" &&
      (!state.preAssessment.personalityDone || !state.preAssessment.capDone)
    ) {
      const goPre = await window.SimetaDialog.confirm({
        variant: "primary",
        icon: "compass",
        badge: "ALUR RESMI DDI",
        title: "Mulai dari Pre-Assessment?",
        message:
          "Sesuai alur resmi DDI, peserta disarankan menyelesaikan Pre-Assessment (Personality Test & CAP) terlebih dahulu untuk menentukan fokus kasus simulasi.",
        callout: {
          type: "info",
          text: "Anda dapat memulai dari Pre-Assessment sekarang, atau langsung masuk ke latihan simulasi PortrAI."
        },
        cancelText: "Langsung Latihan Simulasi",
        confirmText: "Mulai Pre-Assessment →"
      });
      if (goPre) {
        startFullAssessment(gradeId);
        return;
      }
    }
    const methodLabels = {
      potrai: "Simulasi PortrAI Virtual Office",
      casestudy: "Studi Kasus Tertulis (Case Study)",
      presentation: "Presentasi & Pitching Video",
      cap: "CAP / Competency-Based STAR Interview",
      personality: "Personality Inventory (DIVE V.2 / OCEAN)",
      cognitive: "Tes Kognitif / Psikometri",
      psychometric: "Tes Kognitif / Psikometri",
      move: "Tes MOVE / Numerik & Logika"
    };
    trackActivity("ASSESSMENT", "Mulai Instrumen Latihan", `Membuka ${methodLabels[methodId] || methodId} (${gradeId} • Unit: ${state.unitFilter}).`, { methodId, gradeId });
    if (methodId === "potrai") renderPotrai(gradeId);
    else if (methodId === "casestudy") renderCaseStudy(gradeId, gradeId === "BOD-5" ? "written-only" : "full");
    else if (methodId === "presentation") renderSelfPresentation(gradeId);
    else if (methodId === "cap") renderCapStar(gradeId);
    else if (methodId === "personality") renderOceanPersonality(gradeId);
    else if (methodId === "cognitive" || methodId === "psychometric") renderPsychometric(gradeId);
    else if (methodId === "move") renderMoveTest(gradeId);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuizOptions(q) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffleArray(indexed);
    return {
      ...q,
      options: mixed.map((x) => x.text),
      answer: mixed.findIndex((x) => x.isCorrect)
    };
  }

  // ======================== POTRAI 5-MODUL WORKSPACE (BOD-3 & BOD-4) ========================
  async function renderPotrai(gradeId, customScenario = null, sessionSkipIds = []) {
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const desiredCount = isFull ? 3 : 2;
    const genPool =
      window.DATA_GENERAL && (gradeId === "BOD-3" ? window.DATA_GENERAL.potrai_bod3 : window.DATA_GENERAL.potrai_bod4)
        ? gradeId === "BOD-3"
          ? window.DATA_GENERAL.potrai_bod3
          : window.DATA_GENERAL.potrai_bod4
        : [];
    const combinedPool = [...data.potrai, ...genPool];
    const completedThemes = await syncCompletedThemesFromCloud();
    const skipSet = new Set(sessionSkipIds || []);

    let pool = [];
    if (customScenario) {
      pool = [customScenario];
    } else {
      const unitFiltered = filterPoolByUnit(combinedPool, state.unitFilter);
      // 1. Prioritas utama: tema di unit pilihan yang BELUM PERNAH dikerjakan
      const unseenInUnit = shuffleArray(unitFiltered.filter((s) => !isThemeCompleted(s, completedThemes) && !skipSet.has(s.id)));
      // 2. Cadangan: tema lintas unit pada grade yang sama yang BELUM PERNAH dikerjakan
      const unseenInGrade = shuffleArray(
        combinedPool.filter(
          (s) =>
            !isThemeCompleted(s, completedThemes) &&
            !skipSet.has(s.id) &&
            !unseenInUnit.some((u) => u.id === s.id)
        )
      );
      pool = [...unseenInUnit, ...unseenInGrade].slice(0, desiredCount);

      // 3. Jika seluruh tema bawaan sudah pernah dikerjakan, otomatis sintetis tema BARU dengan AI!
      if (pool.length === 0 && window.SimetaAI && typeof window.SimetaAI.generateDynamicScenario === "function") {
        const excludeTitles = completedThemes.map((x) => x.title).filter(Boolean);
        const genRes = await window.SimetaAI.generateDynamicScenario({
          gradeId,
          unit: state.unitFilter,
          universe: state.unitFilter === "Umum (Generik PortrAI)" ? "amboja" : "ifg",
          difficulty: "high-stakes",
          excludeTitles
        });
        if (genRes && genRes.ok && genRes.scenario) {
          pool = [genRes.scenario];
        }
      }

      if (pool.length === 0) {
        pool = shuffleArray(combinedPool).slice(0, desiredCount);
      }
    }

    if (isFull && !customScenario) {
      pool = pool.map((p) => ({ ...p, durationSec: 3600 })); // 60 mnt/skenario x 3 = 180 mnt
    }
    if (typeof window.renderPortraiVirtualOffice === "function") {
      if (pool[0]) {
        trackActivity(
          "ASSESSMENT",
          customScenario ? "Mulai Simulasi PortrAI (AI)" : "Mulai Simulasi PortrAI",
          `Tema: "${pool[0].title}" (${gradeId} • ${pool.length} skenario).`,
          { scenarioId: pool[0].id, gradeId }
        );
      }
      window.renderPortraiVirtualOffice({
        root,
        gradeId,
        data,
        pool,
        state,
        startTimer,
        clearTimer,
        nextInFlow,
        renderReport,
        onSaveScenarioResult: persistScenarioDossier,
        onSwitchTheme: async (currentItem) => {
          trackActivity("ASSESSMENT", "Ganti Tema Skenario", `Mengganti tema dari "${currentItem && currentItem.title ? currentItem.title : "-"}" ke tema baru (${gradeId}).`);
          const nextSkip = [...skipSet, currentItem.id].filter(Boolean);
          const unseenNow = combinedPool.filter(
            (s) => !isThemeCompleted(s, completedThemes) && !nextSkip.includes(s.id)
          );
          if (unseenNow.length > 0) {
            await renderPotrai(gradeId, null, nextSkip);
          } else if (window.SimetaAI && typeof window.SimetaAI.generateDynamicScenario === "function") {
            const excludeTitles = [...completedThemes.map((x) => x.title), currentItem.title].filter(Boolean);
            const genRes = await window.SimetaAI.generateDynamicScenario({
              gradeId,
              unit: state.unitFilter,
              universe: Math.random() > 0.4 ? "amboja" : "ifg",
              difficulty: "high-stakes",
              excludeTitles
            });
            if (genRes && genRes.ok && genRes.scenario) {
              await renderPotrai(gradeId, genRes.scenario, nextSkip);
            }
          }
        }
      });
      return;
    }

    let idx = 0;
    let activeTab = "email"; // email | chat | call | documents | ai | eval
    let ws = createEmptyWorkspace(pool[0]);

    function createEmptyWorkspace(item) {
      return {
        emailReply: "",
        chatMessages: [{ sender: item.chat.partnerName, role: "ai", text: item.chat.opening }],
        chatTurn: 0,
        callResponse: "",
        docAnalysis: "",
        aiChat: [{ role: "ai", text: "Halo! Saya PotrAI Assistant. Gunakan tombol bantuan di bawah atau tanyakan hal teknis untuk membantu analisa Anda." }]
      };
    }

    function draw() {
      const item = pool[idx];
      const tabDone = {
        email: ws.emailReply.trim().length >= 20,
        chat: ws.chatMessages.filter((m) => m.role === "user").length >= 1,
        call: ws.callResponse.trim().length >= 20,
        documents: ws.docAnalysis.trim().length >= 20
      };

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge">${data.title} • PotrAI Simulation</span>
              <h2 style="font-size:20px;color:var(--primary);">${item.title}</h2>
              <div style="font-size:13px;color:var(--text-muted);">Skenario ${idx + 1}/${pool.length} • Unit: ${item.unit} • Selesaikan 4 modul kerja &amp; gunakan AI Assistant bila perlu</div>
            </div>
            <div class="timer-pill" id="potraiTimer">25:00</div>
          </div>

          ${
            activeTab !== "eval"
              ? `
            <div class="potrai-tabs">
              <button class="potrai-tab ${activeTab === "email" ? "active" : ""} ${tabDone.email ? "done" : ""}" data-tab="email"><span class="dot"></span> 1. Email (Operational Challenge)</button>
              <button class="potrai-tab ${activeTab === "chat" ? "active" : ""} ${tabDone.chat ? "done" : ""}" data-tab="chat"><span class="dot"></span> 2. Chat (Role Play AI)</button>
              <button class="potrai-tab ${activeTab === "call" ? "active" : ""} ${tabDone.call ? "done" : ""}" data-tab="call"><span class="dot"></span> 3. Call (Virtual Meeting)</button>
              <button class="potrai-tab ${activeTab === "documents" ? "active" : ""} ${tabDone.documents ? "done" : ""}" data-tab="documents"><span class="dot"></span> 4. Documents (Analisa Bisnis)</button>
              <button class="potrai-tab ${activeTab === "ai" ? "active" : ""}" data-tab="ai">AI Assistant</button>
            </div>

            <div id="potraiPanel">${renderTabContent(item, activeTab)}</div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--border);flex-wrap:wrap;gap:10px;">
              <span style="font-size:12px;color:var(--text-muted);">Indikator hijau menandakan modul sudah diisi.</span>
              <button class="btn btn-emerald" id="btnFinishPotrai">Selesaikan &amp; Evaluasi Simulasi PotrAI</button>
            </div>
          `
              : renderPotraiEval(item)
          }
        </div>
      `;

      if (activeTab !== "eval") {
        document.querySelectorAll("[data-tab]").forEach((b) => {
          b.addEventListener("click", () => {
            saveCurrentTabInput();
            activeTab = b.getAttribute("data-tab");
            draw();
          });
        });

        bindTabEvents(item);

        document.getElementById("btnFinishPotrai").addEventListener("click", async () => {
          saveCurrentTabInput();
          if (!ws.emailReply && !ws.docAnalysis && !ws.callResponse) {
            await window.SimetaDialog.alert({
              variant: "warning",
              icon: "edit",
              badge: "MODUL BELUM DIISI",
              title: "Lengkapi Modul Kerja Terlebih Dahulu",
              message: "Mohon isi minimal beberapa modul kerja (Email, Chat, Call, atau Documents) sebelum masuk ke tahap evaluasi.",
              confirmText: "Kembali Kerjakan"
            });
            return;
          }
          const chatCount = (ws.chatHistory || []).filter((m) => m.role === "user").length;
          const checklist = [
            {
              label: "📧 Email",
              status: (ws.emailReply || "").trim().length >= 15 ? "done" : "pending",
              detail: (ws.emailReply || "").trim().length >= 15 ? "Balasan terisi" : "Belum dibalas"
            },
            {
              label: "💬 Chat",
              status: chatCount > 0 ? "done" : "pending",
              detail: chatCount > 0 ? `${chatCount} pesan terkirim` : "Belum ada balasan"
            },
            {
              label: "📞 Call",
              status: (ws.callResponse || "").trim().length >= 15 ? "done" : "pending",
              detail: (ws.callResponse || "").trim().length >= 15 ? "Respon terisi" : "Belum ditangani"
            },
            {
              label: "📄 Documents",
              status: (ws.docAnalysis || "").trim().length >= 15 ? "done" : "pending",
              detail: (ws.docAnalysis || "").trim().length >= 15 ? "Analisa terisi" : "Belum diisi"
            }
          ];
          const allDone = checklist.every((c) => c.status === "done");
          const ok = await window.SimetaDialog.confirm({
            variant: allDone ? "emerald" : "accent",
            icon: allDone ? "check" : "flag",
            badge: "KONFIRMASI SELESAI ASSESSMENT",
            title: "Selesaikan & Evaluasi Sesi Ini?",
            message: "Pastikan seluruh modul Email, Chat, Call, dan Documents sudah ditangani sebelum evaluasi akhir.",
            checklist,
            callout: allDone
              ? { type: "success", text: "✓ Semua modul telah diisi! Anda siap melihat hasil evaluasi." }
              : { type: "warning", text: "⚠ Beberapa modul masih kosong. Anda bisa kembali melengkapi atau tetap lanjut evaluasi." },
            cancelText: "← Kembali Kerjakan",
            confirmText: "✓ Ya, Selesaikan & Evaluasi"
          });
          if (!ok) return;
          clearTimer();
          activeTab = "eval";
          draw();
        });
      } else {
        document.getElementById("btnNextPotrai").addEventListener("click", () => {
          if (idx + 1 < pool.length) {
            idx++;
            ws = createEmptyWorkspace(pool[idx]);
            activeTab = "email";
            startTimer(pool[idx].durationSec, "potraiTimer", () => {
              activeTab = "eval";
              draw();
            });
            draw();
          } else {
            if (state.fullFlow) nextInFlow();
            else renderReport();
          }
        });
      }
    }

    function saveCurrentTabInput() {
      const em = document.getElementById("emailReplyInput");
      if (em) ws.emailReply = em.value;
      const cl = document.getElementById("callRespInput");
      if (cl) ws.callResponse = cl.value;
      const dc = document.getElementById("docAnalysisInput");
      if (dc) ws.docAnalysis = dc.value;
    }

    function renderTabContent(item, tab) {
      if (tab === "email") {
        return `
          <div class="memo-box">
            <div style="font-size:12px;color:var(--text-muted);"><strong>Dari:</strong> ${item.email.from}</div>
            <h4 style="margin-top:4px;">Subjek: ${item.email.subject}</h4>
            <div style="margin-top:8px;">${item.email.body}</div>
          </div>
          <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Balasan Email Anda:</label>
          <textarea class="textarea-box" id="emailReplyInput" placeholder="Yth. Bapak/Ibu... Berikut keputusan dan arahan kami...">${ws.emailReply}</textarea>
        `;
      }
      if (tab === "chat") {
        return `
          <div class="chat-box" id="chatBox">
            ${ws.chatMessages
              .map(
                (m) => `
              <div class="chat-msg ${m.role}">
                <div class="chat-sender">${m.sender}</div>
                <div class="chat-msg-text">${String(m.text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="chat-composer">
            <textarea id="chatInput" class="chat-textarea" rows="3" placeholder="Ketik pesan balasan role-play Anda di sini... (Tekan Enter untuk membuat paragraf baru)"></textarea>
            <div class="chat-composer-foot">
              <span class="chat-composer-hint">↵ Enter untuk paragraf baru • Ctrl + Enter untuk kirim</span>
              <button class="btn btn-primary btn-sm" id="btnSendChat">Kirim Pesan ➤</button>
            </div>
          </div>
        `;
      }
      if (tab === "call") {
        return `
          <div class="memo-box" style="border-left-color:var(--indigo);background:#eef2ff;">
            <h4>Live Virtual Meeting / Call: ${item.call.partnerName}</h4>
            <p>${item.call.prompt}</p>
          </div>
          <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Poin Arahan / Transkrip Respon Lisan Anda:</label>
          <textarea class="textarea-box" id="callRespInput" placeholder="Tuliskan apa yang Anda sampaikan secara langsung dalam virtual meeting ini...">${ws.callResponse}</textarea>
        `;
      }
      if (tab === "documents") {
        return `
          <div class="memo-box" style="border-left-color:var(--emerald);background:#f0fdf4;">
            <h4>${item.documents.title}</h4>
            <p>${item.documents.brief}</p>
          </div>
          <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Dokumen Kerja / Analisa Bisnis Anda:</label>
          <textarea class="textarea-box" id="docAnalysisInput" style="min-height:170px;" placeholder="1. Analisa Data & Risiko:\n2. Opsi & Keputusan:\n3. Rencana Aksi & Mitigasi:">${ws.docAnalysis}</textarea>
        `;
      }
      if (tab === "ai") {
        return `
          <div class="feedback-box info" style="margin-top:0;margin-bottom:12px;">
            <strong>Built-in AI Assistant:</strong> Gunakan alat bantu ini untuk menghitung rasio cepat atau menguji ide mitigasi risiko.
          </div>
          <div class="tag-row" style="margin-bottom:12px;">
            ${item.aiHints.map((h, i) => `<button class="btn btn-outline-dark btn-sm" data-ai-hint="${i}">${h.q}</button>`).join("")}
          </div>
          <div class="chat-box">
            ${ws.aiChat
              .map(
                (m) => `
              <div class="chat-msg ${m.role}">
                <div class="chat-sender">${m.role === "ai" ? "PotrAI Assistant" : "Anda"}</div>
                <div>${m.text}</div>
              </div>
            `
              )
              .join("")}
          </div>
        `;
      }
      return "";
    }

    function bindTabEvents(item) {
      const btnChat = document.getElementById("btnSendChat");
      if (btnChat) {
        const send = () => {
          const inp = document.getElementById("chatInput");
          const txt = inp.value.trim();
          if (!txt) return;
          ws.chatMessages.push({ sender: "Anda", role: "user", text: txt });
          ws.chatTurn++;
          const lower = txt.toLowerCase();
          let aiReply = "";
          if (ws.chatTurn === 1) {
            aiReply = item.chat.followUp;
          } else if (ws.chatTurn === 2) {
            if (/(tolak|tunda|pending|tidak bisa|audit|sop|wajib)/.test(lower)) {
              aiReply = "Saya mengerti prinsip tata kelola yang Anda pegang. Namun apa komitmen waktu atau solusi alternatif konkret yang bisa Anda tawarkan agar hubungan kerja sama tetap berjalan?";
            } else if (/(setuju|oke|lanjut|langsung|cairkan)/.test(lower) && !/(syarat|audit|escrow|jaminan|verifikasi)/.test(lower)) {
              aiReply = "Baik, berarti Anda menyetujui tanpa syarat tambahan ya? Bagaimana Anda mempertanggungjawabkannya jika nanti ada temuan audit internal atau lonjakan klaim?";
            } else {
              aiReply = "Opsi bersyarat dan solusi kolaboratif yang Anda ajukan cukup masuk akal. Pastikan detail mekanisme dan PIC-nya Anda tuangkan juga di Email/Documents ya.";
            }
          } else {
            aiReply = "Terima kasih. Seluruh poin negosiasi dan komitmen Anda sudah terekam dalam log diskusi untuk evaluasi.";
          }
          ws.chatMessages.push({ sender: item.chat.partnerName, role: "ai", text: aiReply });
          draw();
        };
        btnChat.addEventListener("click", send);
        const chatInpEl = document.getElementById("chatInput");
        const chatBoxEl = document.getElementById("chatBox");
        if (chatBoxEl) chatBoxEl.scrollTop = chatBoxEl.scrollHeight;
        if (chatInpEl) {
          chatInpEl.addEventListener("input", () => {
            chatInpEl.style.height = "auto";
            chatInpEl.style.height = Math.min(240, Math.max(88, chatInpEl.scrollHeight)) + "px";
          });
          chatInpEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              send();
            }
          });
        }
      }

      document.querySelectorAll("[data-ai-hint]").forEach((b) => {
        b.addEventListener("click", () => {
          const h = item.aiHints[Number(b.getAttribute("data-ai-hint"))];
          ws.aiChat.push({ role: "user", text: h.q });
          ws.aiChat.push({ role: "ai", text: h.a });
          draw();
        });
      });
    }

    function renderPotraiEval(item) {
      const userChatTxt = ws.chatMessages.filter((m) => m.role === "user").map((m) => m.text).join(" ");
      const combined = `${ws.emailReply} ${userChatTxt} ${ws.callResponse} ${ws.docAnalysis}`.toLowerCase();
      const matched = item.keywords.filter((k) => combined.includes(k));
      const modulesCompleted = [ws.emailReply, userChatTxt, ws.callResponse, ws.docAnalysis].filter((x) => x.trim().length >= 20).length;
      const score = Math.min(97, Math.max(45, Math.round((matched.length / 7) * 55 + modulesCompleted * 10 + 5)));

      if (!state.flowResults.potrai) state.flowResults.potrai = [];
      state.flowResults.potrai[idx] = score;

      const trails = [
        { name: "Operational Decision (Email)", ok: ws.emailReply.trim().length >= 25 },
        { name: "Stakeholder Role-Play (Chat AI)", ok: ws.chatMessages.filter((m) => m.role === "user").length >= 2 },
        { name: "People / Virtual Alignment (Call)", ok: ws.callResponse.trim().length >= 25 },
        { name: "Business Analysis (Documents)", ok: ws.docAnalysis.trim().length >= 25 }
      ];

      return `
        <div class="feedback-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong>Evaluasi PortrAI Simulation — Behavioral Trails (${modulesCompleted}/4 Modul Kerja)</strong>
              <div style="font-size:13px;color:var(--text-muted);">Indikator perilaku &amp; konsep kunci terpenuhi: ${matched.length} poin</div>
            </div>
            <div class="score-big">${score}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
          </div>
          <div class="tag-row">
            ${trails.map((t) => `<span class="tag" style="background:${t.ok ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${t.ok ? "#065f46" : "#991b1b"};">${t.ok ? "✓" : "✕"} ${t.name}</span>`).join("")}
          </div>
          <div class="tag-row">${matched.map((m) => `<span class="tag">✓ ${m}</span>`).join("")}</div>
        </div>
        <div class="rubric-grid">
          ${item.rubric.map((r) => `<div class="rubric-item"><label>Dimensi Dinilai</label><div style="font-size:13px;">${r}</div></div>`).join("")}
        </div>
        <div class="memo-box" style="margin-top:16px;border-left-color:var(--emerald);background:#f0fdf4;">
          <h4>Benchmark Jawaban Ideal (${gradeId})</h4>
          <p>${item.benchmark}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button class="btn btn-emerald" id="btnNextPotrai">
            ${idx + 1 < pool.length ? "Skenario Berikutnya" : state.fullFlow ? "Lanjut ke Metode Berikutnya" : "Lihat Ringkasan Hasil"}
          </button>
        </div>
      `;
    }

    startTimer(pool[0].durationSec, "potraiTimer", () => {
      activeTab = "eval";
      draw();
    });
    draw();
  }

  // ======================== 5. CASE STUDY (BOD-5) ========================
  function renderCaseStudy(gradeId, mode = "full") {
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const isWrittenOnly = mode === "written-only";
    const genCases = window.DATA_GENERAL ? window.DATA_GENERAL.casestudy_bod5 : [];
    const combinedCases = [...data.casestudy, ...genCases];
    const completedThemes = getCompletedThemes();
    const unitFilteredCases = filterPoolByUnit(combinedCases, state.unitFilter);
    const unseenUnitCases = shuffleArray(unitFilteredCases.filter((c) => !isThemeCompleted(c, completedThemes)));
    const unseenOtherCases = shuffleArray(
      combinedCases.filter((c) => !isThemeCompleted(c, completedThemes) && !unseenUnitCases.some((u) => u.id === c.id))
    );
    const desiredCases = isWrittenOnly ? 1 : 2;
    let pool = [...unseenUnitCases, ...unseenOtherCases].slice(0, desiredCases);
    if (pool.length === 0) pool = shuffleArray(unitFilteredCases).slice(0, desiredCases);
    if (isFull) {
      pool = pool.map((c) => ({ ...c, prepSec: 4500, presentSec: 1200 }));
    }
    let idx = 0;
    let stage = "written"; // written | present | eval
    let writtenAnswers = [];
    let scriptText = "";
    let recordedAudioUrl = null;
    let recordedVideoUrl = null;
    let activeStream = null;
    let mediaRecorder = null;
    let isRecording = false;
    let recMode = "video"; // video | audio

    function draw() {
      const item = pool[idx];
      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • Case Study + Asynchronous Presentation</span>
              <h2 style="font-size:20px;color:var(--primary);">${item.title}</h2>
              <div style="font-size:13px;color:var(--text-muted);">
                Kasus ${idx + 1}/${pool.length} • Tahap: <strong>${stage === "written" ? "1. Jawaban Tertulis Studi Kasus" : stage === "present" ? "2. Presentasi Asinkron (Rekam Mandiri)" : "3. Evaluasi AI"}</strong>
              </div>
            </div>
            <div class="timer-pill" id="csTimer">10:00</div>
          </div>

          <div class="memo-box">${item.brief}</div>

          ${
            stage === "written"
              ? `
            <p style="font-weight:700;margin-bottom:10px;">Bagian A — Jawab Pertanyaan Studi Kasus Secara Tertulis:</p>
            ${item.writtenQuestions
              .map(
                (q, qi) => `
              <div style="margin-bottom:14px;">
                <label style="display:block;font-size:14px;font-weight:600;margin-bottom:6px;">${q}</label>
                <textarea class="textarea-box cs-written-q" data-qi="${qi}" placeholder="Tuliskan analisis dan solusi Anda secara terstruktur...">${writtenAnswers[qi] || ""}</textarea>
              </div>
            `
              )
              .join("")}
            <div style="display:flex;justify-content:flex-end;">
              <button class="btn btn-primary" id="btnToPresent">${isWrittenOnly ? "Simpan &amp; Evaluasi Case Study →" : "Lanjut ke Presentasi Asinkron"}</button>
            </div>
          `
              : stage === "present"
              ? `
            <div class="feedback-box info" style="margin-top:0;margin-bottom:14px;">
              <strong>Bagian B — Asynchronous Presentation (Kamera + Suara):</strong> Sampaikan hasil analisis &amp; rekomendasi Anda secara terstruktur (Pembukaan → Analisis → Rekomendasi → Penutup) menghadap kamera seperti ujian aslinya.
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
              <button class="btn ${isRecording && recMode === "video" ? "btn-danger" : "btn-primary"}" id="btnRecVideo" ${isRecording && recMode !== "video" ? "disabled" : ""}>
                ${isRecording && recMode === "video" ? "⏹ Stop Rekaman Video" : "🎥 Rekam Video Kamera + Suara"}
              </button>
              <button class="btn ${isRecording && recMode === "audio" ? "btn-danger" : "btn-outline-dark"}" id="btnRecAudio" ${isRecording && recMode !== "audio" ? "disabled" : ""}>
                ${isRecording && recMode === "audio" ? "⏹ Stop Rekaman Audio" : "🎙️ Rekam Audio Saja"}
              </button>
            </div>
            ${
              isRecording && recMode === "video"
                ? `<div style="margin-bottom:12px;text-align:center;background:#0f172a;padding:10px;border-radius:12px;">
                     <div style="color:#f87171;font-size:12px;font-weight:700;margin-bottom:6px;">● SEDANG MEREKAM VIDEO PRESENTASI...</div>
                     <video id="csLivePreview" autoplay muted playsinline style="max-width:420px;width:100%;border-radius:10px;background:#000;"></video>
                   </div>`
                : ""
            }
            ${
              recordedVideoUrl && !isRecording
                ? `<div style="margin-bottom:12px;background:#f8fafc;padding:10px;border-radius:12px;border:1px solid var(--border);">
                     <div style="font-size:12px;font-weight:700;color:var(--emerald-dark);margin-bottom:6px;">✓ Rekaman Video Presentasi Tersimpan (Pratinjau):</div>
                     <video controls src="${recordedVideoUrl}" style="max-width:420px;width:100%;border-radius:10px;background:#000;"></video>
                   </div>`
                : ""
            }
            ${
              recordedAudioUrl && !isRecording
                ? `<div style="margin-bottom:12px;">
                     <audio controls src="${recordedAudioUrl}" style="height:36px;width:100%;max-width:420px;"></audio>
                   </div>`
                : ""
            }
            <textarea class="textarea-box" id="csScript" style="min-height:150px;" placeholder="Tuliskan poin skrip / ringkasan presentasi Anda di sini...">${scriptText}</textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:14px;">
              <button class="btn btn-accent" id="btnSubmitPresent">Kirim Jawaban &amp; Presentasi</button>
            </div>
          `
              : renderCsEval(item)
          }
        </div>
      `;

      if (stage === "written") {
        startTimer(item.prepSec, "csTimer", () => {
          stage = isWrittenOnly ? "eval" : "present";
          draw();
        });
        document.getElementById("btnToPresent").addEventListener("click", async () => {
          document.querySelectorAll(".cs-written-q").forEach((el) => {
            writtenAnswers[Number(el.getAttribute("data-qi"))] = el.value.trim();
          });
          if (writtenAnswers.join("").length < 25) {
            await window.SimetaDialog.alert({
              variant: "warning",
              icon: "edit",
              badge: "VALIDASI JAWABAN",
              title: "Jawaban Tertulis Belum Lengkap",
              message: "Mohon isi jawaban tertulis Anda terlebih dahulu (minimal 25 karakter) sebelum melanjutkan.",
              confirmText: "Lengkapi Jawaban"
            });
            return;
          }
          if (isWrittenOnly) {
            const totalQ = document.querySelectorAll(".cs-written-q").length;
            const answeredQ = writtenAnswers.filter((a) => (a || "").trim().length >= 10).length;
            const ok = await window.SimetaDialog.confirm({
              variant: answeredQ >= totalQ ? "emerald" : "accent",
              icon: answeredQ >= totalQ ? "check" : "flag",
              badge: "KONFIRMASI CASE STUDY",
              title: "Selesaikan Analisa Studi Kasus?",
              message: `Anda telah mengisi ${answeredQ} dari ${totalQ} pertanyaan analisa tertulis. Lanjutkan ke tahap evaluasi sekarang?`,
              callout:
                answeredQ >= totalQ
                  ? { type: "success", text: "✓ Seluruh pertanyaan studi kasus telah dijawab. Siap untuk dievaluasi." }
                  : { type: "warning", text: "⚠ Masih ada pertanyaan yang belum terjawab lengkap. Anda bisa kembali melengkapi terlebih dahulu." },
              cancelText: "← Periksa Kembali",
              confirmText: "✓ Ya, Selesaikan & Evaluasi"
            });
            if (!ok) return;
            clearTimer();
          }
          stage = isWrittenOnly ? "eval" : "present";
          draw();
        });
      } else if (stage === "present") {
        startTimer(item.presentSec, "csTimer", () => {
          stage = "eval";
          draw();
        });
        let speechRec = null;
        let recTimerInt = null;
        let recSec = 0;

        if (isRecording && recMode === "video" && activeStream) {
          const vidEl = document.getElementById("csLivePreview");
          if (vidEl) vidEl.srcObject = activeStream;
        }

        async function toggleRecord(mode) {
          if (!isRecording) {
            try {
              const constraints = mode === "video" ? { video: true, audio: true } : { audio: true };
              const stream = await navigator.mediaDevices.getUserMedia(constraints);
              activeStream = stream;
              recMode = mode;
              const chunks = [];
              mediaRecorder = new MediaRecorder(stream);
              mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) chunks.push(e.data);
              };
              mediaRecorder.onstop = () => {
                if (recTimerInt) clearInterval(recTimerInt);
                if (speechRec) {
                  try { speechRec.stop(); } catch {}
                  speechRec = null;
                }
                const mime = mode === "video" ? "video/webm" : "audio/webm";
                const blob = new Blob(chunks, { type: mime });
                if (mode === "video") {
                  recordedVideoUrl = URL.createObjectURL(blob);
                  recordedAudioUrl = null;
                } else {
                  recordedAudioUrl = URL.createObjectURL(blob);
                  recordedVideoUrl = null;
                }
                stream.getTracks().forEach((t) => t.stop());
                activeStream = null;
                draw();
              };
              mediaRecorder.start();
              isRecording = true;

              // Transkripsi otomatis ucapan saat presentasi (jika didukung browser)
              const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
              if (SR) {
                try {
                  speechRec = new SR();
                  speechRec.lang = "id-ID";
                  speechRec.continuous = true;
                  speechRec.interimResults = false;
                  speechRec.onresult = (ev) => {
                    const last = ev.results[ev.results.length - 1][0].transcript;
                    scriptText = (scriptText ? scriptText + " " : "") + last;
                    const box = document.getElementById("csScript");
                    if (box) box.value = scriptText;
                  };
                  speechRec.start();
                } catch {}
              }

              recSec = 0;
              recTimerInt = setInterval(() => {
                recSec++;
              }, 1000);

              draw();
            } catch {
              window.SimetaDialog.alert({
                variant: "warning",
                icon: mode === "video" ? "camera" : "mic",
                badge: mode === "video" ? "AKSES KAMERA & MIKROFON" : "AKSES MIKROFON",
                title: mode === "video" ? "Kamera/Mikrofon Tidak Tersedia" : "Mikrofon Tidak Tersedia",
                message:
                  mode === "video"
                    ? "Kamera/Mikrofon tidak tersedia atau izin ditolak. Anda bisa mencoba Rekam Audio Saja atau menulis skrip presentasi."
                    : "Mikrofon tidak tersedia atau izin ditolak. Anda tetap dapat menuliskan skrip presentasi secara langsung.",
                confirmText: "Mengerti"
              });
            }
          } else {
            mediaRecorder.stop();
            isRecording = false;
          }
        }

        document.getElementById("btnRecVideo").addEventListener("click", () => toggleRecord("video"));
        document.getElementById("btnRecAudio").addEventListener("click", () => toggleRecord("audio"));

        document.getElementById("btnSubmitPresent").addEventListener("click", async () => {
          scriptText = document.getElementById("csScript").value.trim();
          if (scriptText.length < 25 && !recordedAudioUrl && !recordedVideoUrl) {
            await window.SimetaDialog.alert({
              variant: "warning",
              icon: "mic",
              badge: "VALIDASI PRESENTASI",
              title: "Presentasi Belum Tersedia",
              message: "Mohon tulis skrip presentasi (minimal 25 karakter) atau rekam video/audio presentasi Anda terlebih dahulu.",
              confirmText: "Lengkapi Presentasi"
            });
            return;
          }
          const ok = await window.SimetaDialog.confirm({
            variant: "emerald",
            icon: "check",
            badge: "KONFIRMASI SELESAI PRESENTASI",
            title: "Selesaikan & Evaluasi Case Study?",
            message: "Pastikan rekaman video/audio atau skrip presentasi Anda sudah sesuai sebelum dikunci untuk evaluasi.",
            checklist: [
              {
                label: "📝 Analisa Tertulis",
                status: writtenAnswers.join("").length >= 25 ? "done" : "warn",
                detail: `${writtenAnswers.filter(Boolean).length} jawaban tersimpan`
              },
              {
                label: "🎥 Presentasi",
                status: recordedVideoUrl || recordedAudioUrl || scriptText.length >= 25 ? "done" : "pending",
                detail: recordedVideoUrl ? "Video terekam" : recordedAudioUrl ? "Audio terekam" : "Skrip tertulis"
              }
            ],
            cancelText: "← Periksa Kembali",
            confirmText: "✓ Ya, Selesaikan & Evaluasi"
          });
          if (!ok) return;
          clearTimer();
          stage = "eval";
          draw();
        });
      } else {
        document.getElementById("btnNextCs").addEventListener("click", () => {
          if (idx + 1 < pool.length) {
            idx++;
            stage = "written";
            writtenAnswers = [];
            scriptText = "";
            recordedAudioUrl = null;
            recordedVideoUrl = null;
            draw();
          } else {
            if (state.preFlow) state.preFlow.csEnd = new Date().toLocaleString("id-ID");
            persistPreProgress(gradeId);
            if (state.inPreLobby) {
              state.preFlow.step = "lobby";
              openPreAssessmentLobby(gradeId);
            } else if (state.fullFlow) nextInFlow();
            else renderReport();
          }
        });
      }
    }

    function renderCsEval(item) {
      markThemeCompleted(item);
      const combinedRaw = `${writtenAnswers.join(" ")} ${scriptText}`.trim();
      const combined = combinedRaw.toLowerCase();
      const wordList = combinedRaw.split(/\s+/).filter(Boolean);
      const words = wordList.length;
      const uniqueRatio = words > 0 ? new Set(wordList.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))).size / words : 0;
      const isSpammy = words >= 15 && uniqueRatio < 0.42;

      const totalQs = item.writtenQuestions.length;
      const answeredQs = item.writtenQuestions.filter((_, qi) => ((writtenAnswers[qi] || "").trim().split(/\s+/).filter(Boolean).length) >= 12).length;
      const missingQNums = item.writtenQuestions.map((_, qi) => (((writtenAnswers[qi] || "").trim().split(/\s+/).filter(Boolean).length) < 12 ? qi + 1 : null)).filter(Boolean);

      const hasNumbers = /\d+/.test(combinedRaw);
      const hasActionTimeline = /(prioritas|langkah|target|timeline|hari|minggu|sla|checklist|evaluasi|koordinasi|pic|monitoring)/i.test(combined);
      const matched = item.keywords.filter((k) => combined.includes(k.toLowerCase()));
      const missingKeywords = item.keywords.filter((k) => !combined.includes(k.toLowerCase()));

      // Evaluasi per Rubrik Kompetensi BOD-5 secara dinamis
      const rubricSyn = {
        analysis: ["analisis", "analisa", "akar", "penyebab", "data", "hitung", "triase", "masalah", "selisih"],
        managing: ["prioritas", "jadwal", "waktu", "sla", "bagi", "alokasi", "timeline", "target", "kapasitas"],
        business: ["biaya", "efisiensi", "efisien", "lembur", "hemat", "margin", "keuntungan", "sumber daya", "pareto"],
        quality: ["kualitas", "error", "standar", "ketelitian", "teliti", "akurasi", "akurat", "checklist", "double-check", "verifikasi", "sop"],
        customer: ["klien", "pelanggan", "mitra", "komplain", "keluhan", "layanan", "kepuasan", "notifikasi", "transparan"],
        digital: ["digital", "aplikasi", "sistem", "otomatis", "otomatisasi", "dashboard", "template", "software"],
        improvement: ["perbaikan", "tingkat", "pangkas", "proses", "inovasi", "mencegah", "berulang", "solusi"],
        collaboration: ["kolaborasi", "kerja sama", "sinergi", "koordinasi", "lintas", "gudang", "pemasaran", "tim", "pendampingan"],
        valuing: ["senior", "junior", "beragam", "beda", "gaya kerja", "perspektif", "hargai", "masukan", "pasangkan"],
        adaptability: ["adaptasi", "adaptif", "perubahan", "mendadak", "cepat", "fleksibel", "penyesuaian"]
      };
      const rubricChecks = (item.rubric || []).map((r) => {
        const rl = r.toLowerCase();
        const toks = new Set(rl.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t.length >= 4));
        Object.keys(rubricSyn).forEach((k) => {
          if (rl.includes(k)) rubricSyn[k].forEach((s) => toks.add(s));
        });
        let hits = 0;
        toks.forEach((kw) => {
          if (combined.includes(kw)) hits++;
        });
        return { text: r, matched: hits >= 2 };
      });
      const matchedRubrics = rubricChecks.filter((r) => r.matched).length;

      // Rincian Skor Transparan: Kelengkapan Soal (/25) + Relevansi Rubrik & Konsep (/45) + Data & Aksi (/20) + Elaborasi (/10)
      const qScore = Math.round((answeredQs / Math.max(1, totalQs)) * 25);
      const conceptScore = Math.min(25, Math.round((matched.length / Math.max(5, item.keywords.length * 0.45)) * 25));
      const rubScore = Math.round((matchedRubrics / Math.max(1, rubricChecks.length)) * 20);
      const dataActScore = (hasNumbers ? 10 : 3) + (hasActionTimeline ? 10 : 3);
      const elabScore = words >= 100 ? 10 : words >= 60 ? 7 : 4;

      let score = qScore + conceptScore + rubScore + dataActScore + elabScore;
      if (matched.length === 0 && matchedRubrics === 0) score = Math.min(score, 45);
      if (isSpammy) score = Math.min(score, 32);
      score = Math.min(98, Math.max(20, score));

      if (!state.flowResults.casestudy) state.flowResults.casestudy = [];
      state.flowResults.casestudy[idx] = score;
      if (!state.flowResults.casestudyTelemetry) state.flowResults.casestudyTelemetry = [];
      state.flowResults.casestudyTelemetry[idx] = {
        title: item.title,
        words,
        answeredQs,
        totalQs,
        writtenOnly: isWrittenOnly,
        hasVideo: Boolean(recordedVideoUrl),
        hasAudio: Boolean(recordedAudioUrl),
        hasNumbers,
        matchedRubrics,
        totalRubrics: rubricChecks.length,
        matchedKeywords: matched,
        missingKeywords: missingKeywords.slice(0, 4),
        isSpammy,
        score
      };
      if (state.preFlow) state.preFlow.csEnd = new Date().toLocaleString("id-ID");
      persistPreProgress(gradeId);

      const csNotes = [];
      if (isSpammy) csNotes.push("Terdeteksi pengulangan kata berlebih. Tuliskan analisis studi kasus secara objektif dan runtut.");
      if (missingQNums.length > 0) csNotes.push(`Pertanyaan nomor <strong>${missingQNums.join(", ")}</strong> masih kosong atau terlalu singkat (< 12 kata). Pastikan seluruh pertanyaan terjawab tuntas.`);
      if (!hasNumbers) csNotes.push("Belum ada angka kuantitatif dari data kasus (misal: jumlah pesanan, persentase error/biaya, SLA hari). Sertakan angka untuk memperkuat <em>Analysis &amp; Judgment</em>.");
      if (!hasActionTimeline) csNotes.push("Tambahkan langkah prioritas, pembagian peran, dan target waktu penyelesaian yang konkret.");
      const missedR = rubricChecks.filter((r) => !r.matched).map((r) => r.text);
      if (missedR.length > 0) csNotes.push(`Kompetensi rubrik yang belum tampak kuat di jawaban Anda: <em>${missedR.join("; ")}</em>.`);

      return `
        <div class="feedback-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong>Evaluasi ${isWrittenOnly ? "Case Study (Tertulis)" : "Case Study + Async Presentation"} — Berbasis Bukti Aktual</strong>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
                Soal terjawab: <strong>${answeredQs}/${totalQs}</strong> • Total kata: <strong>${words}</strong> • Rubrik terbukti: <strong>${matchedRubrics}/${rubricChecks.length}</strong> • Konsep kunci: <strong>${matched.length}</strong>
              </div>
              <div style="font-size:12px;color:var(--text-muted);">
                Rincian: Kelengkapan ${qScore}/25 · Konsep ${conceptScore}/25 · Rubrik ${rubScore}/20 · Data/Aksi ${dataActScore}/20 · Elaborasi ${elabScore}/10
              </div>
            </div>
            <div class="score-big">${score}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
          </div>
          ${matched.length > 0 ? `<div class="tag-row" style="margin-top:8px;">${matched.map((m) => `<span class="tag">✓ ${m}</span>`).join("")}</div>` : ""}
        </div>
        <div class="rubric-grid">
          ${rubricChecks
            .map(
              (r) => `
            <div class="rubric-item" style="border-left:3px solid ${r.matched ? "#10b981" : "#f59e0b"};">
              <label style="color:${r.matched ? "#047857" : "#b45309"};">${r.matched ? "✓ Terbukti di Jawaban" : "✕ Belum Tampak"}</label>
              <div style="font-size:13px;">${r.text}</div>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          csNotes.length > 0
            ? `<div class="feedback-box warn" style="margin-top:14px;">
                 <strong>🛠️ Catatan Perbaikan Spesifik Berdasarkan Jawaban Anda:</strong>
                 <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
                   ${csNotes.map((n) => `<li>${n}</li>`).join("")}
                 </ul>
               </div>`
            : `<div class="feedback-box info" style="margin-top:14px;"><strong>✓ Analisis Case Study Sangat Kuat:</strong> Seluruh pertanyaan, rubrik kompetensi, data angka, dan langkah prioritas telah terjawab secara konkret.</div>`
        }
        <div class="memo-box" style="margin-top:16px;border-left-color:var(--emerald);background:#f0fdf4;">
          <h4>Benchmark Jawaban Ideal (${gradeId})</h4>
          <p>${item.benchmark}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button class="btn btn-emerald" id="btnNextCs">
            ${idx + 1 < pool.length ? "Kasus Berikutnya" : state.inPreLobby ? "Selesai &amp; Kembali ke Daftar Aktivitas →" : state.fullFlow ? "Lanjut ke Metode Berikutnya" : "Lihat Ringkasan Hasil"}
          </button>
        </div>
      `;
    }

    draw();
  }

  // ======================== CAP — CAREER ACHIEVEMENT PORTFOLIO (DDI FORMAT) ========================
  function renderCapStar(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const items = shuffleArray(data.cap).slice(0, isFull ? 4 : 2);
    const startTimeStr = new Date().toLocaleString("id-ID");
    let idx = 0;
    let essayText = "";
    let evaluated = false;
    let aiCapFeedback = null;
    let finishedAll = false;
    let scores = [];

    startTimer(isFull ? 4500 : items.length * 900, "capTimer", () => {
      state.flowResults.cap = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 65;
      state.preAssessment.capDone = true;
      if (state.fullFlow) nextInFlow();
      else renderReport();
    });

    function draw() {
      if (finishedAll) {
        const endTimeStr = new Date().toLocaleString("id-ID");
        root.innerHTML = `
          <div class="card">
            <div class="feedback-box info" style="margin-top:0;margin-bottom:20px;">
              Jika Anda telah sampai pada halaman ini, berarti Anda telah berhasil menyelesaikan aktivitas <strong>Pre-Assessment: Career Achievement Portfolio (CAP)</strong>. Silakan klik <strong>Next →</strong> untuk melanjutkan aktivitas berikutnya.
            </div>
            <div class="ddi-done-card">
              <h2 style="color:var(--primary);margin-bottom:8px;">Selesai!</h2>
              <p style="font-size:14px;color:var(--text-muted);margin-bottom:18px;">
                Ini adalah akhir dari pengerjaan Career Achievement Portfolio (CAP).<br/>
                Jawaban Anda telah tersimpan dan digunakan untuk memetakan kasus Simulasi PortrAI / Case Study.
              </p>
              <div style="display:flex;justify-content:center;gap:36px;font-size:13px;color:var(--text);margin-bottom:24px;flex-wrap:wrap;">
                <div><strong>Mulai:</strong><br/>${startTimeStr}</div>
                <div><strong>Selesai:</strong><br/>${endTimeStr}</div>
              </div>
              <button class="btn btn-accent" id="btnCapFinalNext" style="min-width:160px;">Next →</button>
            </div>
          </div>
        `;
        document.getElementById("btnCapFinalNext").addEventListener("click", () => {
          if (state.preFlow) state.preFlow.capEnd = new Date().toLocaleString("id-ID");
          if (state.inPreLobby) {
            state.preFlow.step = "lobby";
            openPreAssessmentLobby(gradeId);
          } else if (state.fullFlow) nextInFlow();
          else renderReport();
        });
        return;
      }

      const item = items[idx];
      const pct = Math.round(((idx + (evaluated ? 1 : 0)) / items.length) * 100);

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge">${data.title} • PRE-ASSESSMENT | CAP</span>
              <h2 style="font-size:20px;color:var(--primary);">Career Achievement Portofolio — ${item.competency}</h2>
              <div style="font-size:13px;color:var(--text-muted);">Jawablah dengan contoh pengalaman kerja berdasarkan gambaran situasi, tindakan yang Anda lakukan saat itu, beserta hasilnya.</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${window.NetMonitor ? window.NetMonitor.badgeHtml() : `<span class="pill ${navigator.onLine ? "pill-green" : "pill-red"}" style="border:1px solid currentColor;">Connection: ${navigator.onLine ? "normal" : "terputus"}</span>`}
              <span class="pill" style="background:#f1f5f9;color:var(--primary);">${idx + (evaluated ? 1 : 0)} of ${items.length} Questions</span>
              <div class="timer-pill" id="capTimer">30:00</div>
            </div>
          </div>

          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>

          <div class="feedback-box info" style="margin-top:0;margin-bottom:16px;font-style:italic;font-size:13.5px;">
            <strong>Tips:</strong> Gunakan contoh pengalaman yang nyata dan relevan, serta ceritakan secara konkret apa yang terjadi, peran yang Anda jalankan, langkah yang Anda ambil, dan hasil yang berhasil dicapai. Semakin spesifik dan lengkap jawaban Anda, semakin baik gambaran yang dapat diperoleh dari pengalaman kerja Anda!
          </div>

          ${
            !evaluated
              ? `
            <div class="cap-ddi-box">
              <div>
                <div style="font-size:12px;font-weight:800;color:var(--accent);text-transform:uppercase;margin-bottom:6px;">Pertanyaan Pengalaman Kerja</div>
                <p style="font-size:14.5px;font-weight:600;color:var(--primary);line-height:1.65;">${item.prompt}</p>
              </div>
              <div>
                <label style="font-size:12.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:6px;">Gunakan kolom berikut untuk menceritakan pengalaman Anda (Situasi, Peran, Tindakan, &amp; Hasil):</label>
                <textarea class="textarea-box" id="capEssayInput" style="min-height:200px;" placeholder="Ceritakan secara konkret: situasi yang terjadi, peran Anda, tindakan nyata yang Anda lakukan ('Saya...'), serta hasil terukur yang dicapai...">${essayText}</textarea>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button class="btn btn-primary" id="btnEvalCap">Simpan &amp; Evaluasi Jawaban</button>
            </div>
          `
              : renderCapEval(item)
          }
        </div>
      `;

      if (!evaluated) {
        document.getElementById("btnEvalCap").addEventListener("click", async () => {
          essayText = document.getElementById("capEssayInput").value.trim();
          if (essayText.length < 40) {
            window.SimetaDialog.alert({
              variant: "warning",
              icon: "edit",
              badge: "VALIDASI CAP (STAR)",
              title: "Cerita Pengalaman Terlalu Singkat",
              message: "Mohon ceritakan pengalaman kerja Anda minimal 40 karakter mencakup Situasi/Tugas, Tindakan (Action), dan Hasil (Result).",
              confirmText: "Lengkapi Jawaban"
            });
            return;
          }
          const btn = document.getElementById("btnEvalCap");
          if (btn) {
            btn.disabled = true;
            btn.textContent = "🧠 AI Assessor Menganalisis STAR & BARS...";
          }
          aiCapFeedback = null;
          if (window.SimetaAI && typeof window.SimetaAI.evaluateSingleExercise === "function") {
            aiCapFeedback = await window.SimetaAI.evaluateSingleExercise({
              type: "Career Achievement Portfolio (CAP — STAR)",
              prompt: item.prompt,
              competency: item.competency,
              answerText: essayText,
              gradeId,
              indicators: item.indicators || []
            });
          }
          evaluated = true;
          draw();
        });
      } else {
        document.getElementById("btnNextCap").addEventListener("click", () => {
          if (idx + 1 < items.length) {
            idx++;
            essayText = "";
            aiCapFeedback = null;
            evaluated = false;
            draw();
          } else {
            clearTimer();
            state.flowResults.cap = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
            state.preAssessment.capDone = true;
            if (state.preFlow) state.preFlow.capEnd = new Date().toLocaleString("id-ID");
            persistPreProgress(gradeId);
            finishedAll = true;
            draw();
          }
        });
      }
    }

    function renderCapEval(item) {
      const cleanTxt = essayText.trim();
      const lowerTxt = cleanTxt.toLowerCase();
      const wordList = cleanTxt.split(/\s+/).filter(Boolean);
      const totalWords = wordList.length;
      const uniqueRatio = totalWords > 0 ? new Set(wordList.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))).size / totalWords : 0;
      const isSpammy = totalWords >= 12 && uniqueRatio < 0.42;

      // 1. Evaluasi 4 Pilar STAR secara terpisah
      const hasSituation = /(ketika|saat|pada tahun|di unit|di cabang|menghadapi|terjadi|kendala|masalah|tantangan|kondisi|lonjakan|krisis|proyek|penurunan|selisih|backlog)/i.test(lowerTxt);
      const hasTask = /(peran|tanggung jawab|ditugaskan|sebagai|memimpin|menangani|tugas|kewajiban|diamanahkan|koordinator|pic|target saya|harus memastikan)/i.test(lowerTxt);
      const hasFirstPerson = /\bsaya\b/i.test(lowerTxt);
      const hasActionVerb = /(melakukan|menyusun|membuat|mengajak|berdiskusi|membimbing|menganalisis|menerapkan|mengkoordinasi|mengevaluasi|memperbaiki|memberikan|merancang|memetakan|memutuskan|mengubah|memastikan|mengedukasi|mengembangkan|mengarahkan|memonitor|mengusulkan|memfasilitasi)/i.test(lowerTxt);
      const hasAction = hasFirstPerson && hasActionVerb;
      const hasNumbers = /\d+/.test(cleanTxt);
      const hasResultWord = /(hasil|dampak|meningkat|turun|berhasil|tercapai|efisien|solusi|selesai|membaik|hemat|naik|berkurang|zero|tepat waktu|sla|produktif|puas|tuntas)/i.test(lowerTxt);
      const hasResult = hasResultWord && hasNumbers;

      // 2. Evaluasi Relevansi terhadap Indikator Kompetensi Soal (Anti Jawaban Melenceng)
      const compSynonyms = {
        coaching: ["bimbing", "latih", "mentor", "umpan balik", "feedback", "kembang", "diskusi", "arahkan", "staf", "tim", "performa", "evaluasi", "sharing"],
        valuing: ["beda", "beragam", "karakter", "pendapat", "perspektif", "inklusif", "hargai", "latar belakang", "harmonis", "terbuka", "masukan"],
        differences: ["beda", "beragam", "karakter", "pendapat", "perspektif", "inklusif", "hargai", "latar belakang", "harmonis"],
        digital: ["digital", "aplikasi", "sistem", "otomasi", "otomatis", "dashboard", "excel", "data", "teknologi", "online", "software", "web", "template"],
        customer: ["pelanggan", "nasabah", "klien", "mitra", "layanan", "komplain", "keluhan", "puas", "solusi", "kebutuhan", "respon"],
        business: ["biaya", "efisien", "efisiensi", "untung", "profit", "margin", "anggaran", "sumber daya", "target", "pendapatan", "nilai", "bisnis", "hemat"],
        analysis: ["analisis", "analisa", "data", "akar", "penyebab", "evaluasi", "alternatif", "opsi", "risiko", "hitung", "banding", "temuan"],
        judgment: ["keputusan", "putus", "pertimbang", "alternatif", "risiko", "solusi", "tepat", "prioritas"],
        decision: ["keputusan", "putus", "rekomendasi", "risiko", "dampak", "pertimbang", "pilih", "langkah"],
        managing: ["prioritas", "jadwal", "waktu", "timeline", "deadline", "sla", "target", "bagi", "tugas", "pantau", "monitoring", "sistematis"],
        planning: ["rencana", "prioritas", "jadwal", "timeline", "pic", "koordinasi", "alokasi", "target", "monitoring"],
        collaboration: ["kolaborasi", "kerja sama", "kerjasama", "koordinasi", "sinergi", "lintas", "tim", "bersama", "libatkan", "mitra"],
        partnerships: ["mitra", "kerja sama", "kerjasama", "kolaborasi", "sinergi", "lintas", "stakeholder", "win-win"],
        quality: ["teliti", "akurat", "akurasi", "standar", "sop", "cek", "verifikasi", "error", "kesalahan", "kualitas", "audit", "zero"],
        adaptability: ["adaptasi", "ubah", "perubahan", "mendadak", "fleksibel", "sesuai", "baru", "cepat", "transisi"],
        improvement: ["perbaikan", "tingkat", "inovasi", "baru", "efektif", "cepat", "pangkas", "proses", "solusi", "efisien"],
        change: ["perubahan", "transformasi", "transisi", "sosialisasi", "dukung", "adaptasi", "komunikasi", "resistensi"],
        inspiring: ["inspirasi", "motivasi", "semangat", "visi", "teladan", "dorong", "apresiasi", "tim"],
        driving: ["target", "hasil", "kpi", "capai", "tuntas", "eksekusi", "komitmen", "prestasi"],
        innovation: ["inovasi", "ide", "baru", "kreatif", "terobosan", "solusi", "perbaikan", "uji coba"]
      };

      const stopWords = new Set(["yang", "dan", "atau", "dengan", "untuk", "dalam", "pada", "dari", "secara", "agar", "serta", "dapat", "oleh", "tetap", "lebih", "sangat", "kerja", "tugas", "hasil", "jelas", "nyata", "tepat", "baik"]);

      const indicatorResults = (item.indicators || []).map((ind) => {
        const indLower = ind.toLowerCase();
        const tokens = indLower
          .replace(/[^a-z0-9\s]/g, " ")
          .split(/\s+/)
          .filter((t) => t.length >= 4 && !stopWords.has(t));

        const expanded = new Set(tokens);
        Object.keys(compSynonyms).forEach((k) => {
          if (indLower.includes(k) || item.competency.toLowerCase().includes(k)) {
            compSynonyms[k].forEach((syn) => expanded.add(syn));
          }
        });

        let hits = 0;
        expanded.forEach((kw) => {
          if (lowerTxt.includes(kw)) hits++;
        });
        // Indikator tentang angka/terukur wajib ada angka
        const needsMetric = /(terukur|angka|sla|biaya|efisiensi|metrik|zero-error)/i.test(indLower);
        const needsSelf = /(pribadi|'saya'|"saya")/i.test(indLower);
        let matched = hits >= 2;
        if (needsMetric) matched = hasNumbers && (hasResultWord || hits >= 1);
        if (needsSelf) matched = hasFirstPerson && hasActionVerb;

        return { text: ind, matched };
      });

      const matchedIndCount = indicatorResults.filter((r) => r.matched).length;
      const totalIndCount = Math.max(1, indicatorResults.length);

      // 3. Perhitungan Skor Transparan: STAR (/45) + Relevansi Indikator (/35) + Elaborasi (/20)
      const starScore =
        (hasSituation ? 10 : 3) +
        (hasTask ? 8 : 2) +
        (hasAction ? 14 : hasFirstPerson ? 8 : 2) +
        (hasResult ? 13 : hasResultWord || hasNumbers ? 7 : 2); // max 45

      const relScore = Math.round((matchedIndCount / totalIndCount) * 35); // max 35
      const elabScore = totalWords >= 80 ? 20 : totalWords >= 55 ? 16 : totalWords >= 35 ? 11 : 6; // max 20

      let score = starScore + relScore + elabScore;
      if (matchedIndCount === 0) score = Math.min(score, 48); // penalti keras jika melenceng dari kompetensi
      if (isSpammy) score = Math.min(score, 32); // penalti keras jika spam/pengulangan
      score = Math.min(98, Math.max(20, score));

      scores[idx] = score;
      if (!state.flowResults.capTelemetry) state.flowResults.capTelemetry = [];
      state.flowResults.capTelemetry[idx] = {
        competency: item.competency,
        words: totalWords,
        hasSituation,
        hasTask,
        hasFirstPerson,
        hasAction,
        hasNumbers,
        hasResultWord,
        matchedIndCount,
        totalIndCount,
        isSpammy,
        score
      };

      const probingList = [];
      if (isSpammy) probingList.push("Terdeteksi banyak pengulangan kata. Tuliskan pengalaman kerja nyata dengan kalimat yang runtut dan variatif.");
      if (matchedIndCount === 0) probingList.push(`Isi cerita Anda belum relevan dengan kompetensi <strong>${item.competency}</strong>. Fokuskan cerita pada perilaku yang sesuai dengan indikator kompetensi di atas.`);
      if (!hasSituation) probingList.push("<strong>Situation (S):</strong> Jelaskan konteks masalah/tantangan nyata yang terjadi (kapan, di unit mana, apa kendalanya).");
      if (!hasTask) probingList.push("<strong>Task (T):</strong> Pertegas peran dan tanggung jawab spesifik Anda dalam situasi tersebut.");
      if (!hasFirstPerson) probingList.push("<strong>Action (A):</strong> Perjelas kontribusi pribadi Anda menggunakan kata <em>'Saya...'</em> (bukan hanya 'kami/tim').");
      else if (!hasActionVerb) probingList.push("<strong>Action (A):</strong> Sebutkan langkah konkret yang Anda lakukan (misalnya: saya menganalisis, saya membimbing, saya merancang).");
      if (!hasNumbers) probingList.push("<strong>Result (R — Metrik):</strong> Cantumkan angka dampak terukur (persentase perbaikan, rupiah, jumlah berkas, atau SLA hari).");
      else if (!hasResultWord) probingList.push("<strong>Result (R — Dampak):</strong> Tegaskan hasil akhir yang berubah setelah tindakan Anda (meningkat/menurun/berhasil).");

      const missedInds = indicatorResults.filter((r) => !r.matched).map((r) => r.text);
      if (missedInds.length > 0 && matchedIndCount > 0) {
        probingList.push(`Indikator kompetensi yang belum tampak jelas di tulisan Anda: <em>${missedInds.join("; ")}</em>.`);
      }

      return `
        <div class="feedback-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong>Evaluasi Bukti Perilaku CAP — Analisis STAR &amp; Relevansi Kompetensi</strong>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
                Jumlah kata: <strong>${totalWords}</strong> • Indikator terbukti: <strong>${matchedIndCount}/${totalIndCount}</strong> • Rincian: STAR ${starScore}/45 · Relevansi ${relScore}/35 · Elaborasi ${elabScore}/20
              </div>
            </div>
            <div class="score-big">${score}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
          </div>
          <div class="tag-row" style="margin-top:10px;">
            <span class="tag" style="background:${hasSituation ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasSituation ? "#065f46" : "#991b1b"};">${hasSituation ? "✓" : "✕"} S: Situasi</span>
            <span class="tag" style="background:${hasTask ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasTask ? "#065f46" : "#991b1b"};">${hasTask ? "✓" : "✕"} T: Peran/Tugas</span>
            <span class="tag" style="background:${hasAction ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasAction ? "#065f46" : "#991b1b"};">${hasAction ? "✓" : "✕"} A: Tindakan ("Saya")</span>
            <span class="tag" style="background:${hasResult ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasResult ? "#065f46" : "#991b1b"};">${hasResult ? "✓" : "✕"} R: Hasil + Angka</span>
          </div>
        </div>
        <div class="rubric-grid">
          ${indicatorResults
            .map(
              (r) => `
            <div class="rubric-item" style="border-left:3px solid ${r.matched ? "#10b981" : "#f59e0b"};">
              <label style="color:${r.matched ? "#047857" : "#b45309"};">${r.matched ? "✓ Terbukti di Jawaban" : "✕ Belum Tampak"}</label>
              <div style="font-size:13px;">${r.text}</div>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          probingList.length > 0
            ? `<div class="feedback-box warn" style="margin-top:14px;">
                 <strong>Catatan Probing Asesor DDI (Berdasarkan Tulisan Anda):</strong>
                 <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
                   ${probingList.map((p) => `<li>${p}</li>`).join("")}
                 </ul>
               </div>`
            : `<div class="feedback-box info" style="margin-top:14px;"><strong>✓ Bukti Perilaku STAR &amp; Kompetensi Sangat Lengkap:</strong> Seluruh elemen Situation, Task, Action ("Saya"), Result terukur, dan indikator kompetensi <strong>${item.competency}</strong> sudah terbukti di tulisan Anda.</div>`
        }
        ${
          aiCapFeedback
            ? `<div class="ai-panel-card" style="margin-top:14px;border-left:4px solid #7b3fe4;background:linear-gradient(135deg,#faf5ff 0%,#ffffff 100%);">
                 <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
                   <div>
                     <span class="ai-engine-chip ${aiCapFeedback.mode === "llm" ? "llm" : "hybrid"}">${aiCapFeedback.mode === "llm" ? "⚡" : "🧠"} ${aiCapFeedback.engine || "AI BARS Assessor"}</span>
                     <strong style="margin-left:6px;color:#002B49;">Analisa Mendalam STAR &amp; BARS (${item.competency})</strong>
                   </div>
                   <span class="pill pill-green" style="font-size:12px;">BARS: ${Number(aiCapFeedback.barsScore || 3).toFixed(1)} / 5.0</span>
                 </div>
                 <div style="font-size:13px;line-height:1.6;color:#1e293b;">
                   <p style="margin-bottom:6px;"><strong>✅ Kekuatan Utama:</strong> ${aiCapFeedback.strengthHighlight}</p>
                   <p style="margin-bottom:6px;"><strong>🛠️ Saran Kalibrasi Assessor:</strong> ${aiCapFeedback.improvementAdvice}</p>
                   <p style="background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:8px 10px;"><strong>✨ Contoh Rumusan BARS Level 5:</strong> <em>${aiCapFeedback.level5Example}</em></p>
                 </div>
               </div>`
            : ""
        }
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button class="btn btn-emerald" id="btnNextCap">
            ${idx + 1 < items.length ? "Pertanyaan CAP Berikutnya →" : "Selesaikan CAP →"}
          </button>
        </div>
      `;
    }

    draw();
  }

  // ======================== PRE-ASSESSMENT PERSONALITY TEST — DRAG & DROP OCEAN (DDI FORMAT) ========================
  function renderOceanPersonality(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const startTimeStr = new Date().toLocaleString("id-ID");

    // Susun menjadi 3 halaman x 5 pernyataan (tiap halaman 1 O, 1 C, 1 E, 1 A, 1 N)
    const byDim = { Openness: [], Conscientiousness: [], Extraversion: [], Agreeableness: [], Neuroticism: [] };
    shuffleArray(data.personality).forEach((it) => {
      if (byDim[it.dim]) byDim[it.dim].push(it);
    });
    const pages = [];
    for (let p = 0; p < 3; p++) {
      const group = ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"]
        .map((d) => byDim[d][p])
        .filter(Boolean);
      if (group.length === 5) pages.push(shuffleArray(group));
    }

    let pageIdx = 0;
    let oceanPhase = "welcome"; // welcome | instructions | sample | test | done
    const sampleItems = [
      { id: "smp-1", text: "Saya mendengarkan musik setiap hari." },
      { id: "smp-2", text: "Setelah bangun tidur, saya membiasakan diri untuk minum air putih terlebih dahulu." },
      { id: "smp-3", text: "Untuk belajar saya perlu berada di ruangan yang sepi." },
      { id: "smp-4", text: "Banyak orang di sekitar saya yang mengira saya orang yang pendiam." },
      { id: "smp-5", text: "Saya selalu merapikan meja kerja sebelum meninggalkan kantor." }
    ];
    const sampleMap = { "smp-1": "pool", "smp-2": "pool", "smp-3": "pool", "smp-4": "pool", "smp-5": "pool" };
    // placements[pageIdx] = { id: 'pool' | 'most' | 'neutral' | 'least' }
    const placements = pages.map((grp) => {
      const map = {};
      grp.forEach((it) => (map[it.id] = "pool"));
      return map;
    });

    function computeOceanResults() {
      clearTimer();
      const dims = { Openness: [], Conscientiousness: [], Extraversion: [], Agreeableness: [], Neuroticism: [] };
      pages.forEach((grp, pi) => {
        grp.forEach((it) => {
          const z = placements[pi][it.id];
          const raw = z === "most" ? 5 : z === "least" ? 1 : 3;
          const val = it.reverse ? 6 - raw : raw;
          dims[it.dim].push(val);
        });
      });
      const dimScore = {};
      let total = 0;
      let lowestDim = "Conscientiousness";
      let lowestVal = 101;
      Object.keys(dims).forEach((d) => {
        const avg = dims[d].reduce((a, b) => a + b, 0) / dims[d].length;
        const pct = Math.round((avg / 5) * 100);
        const label = d === "Neuroticism" ? "Emotional Stability" : d;
        dimScore[label] = pct;
        total += pct;
        if (pct < lowestVal) {
          lowestVal = pct;
          lowestDim = label;
        }
      });
      state.flowResults.personality = {
        overall: Math.round(total / 5),
        dimensions: dimScore
      };
      state.preAssessment.personalityDone = true;
      state.preAssessment.focusArea = lowestDim;
      if (state.preFlow) state.preFlow.diveEnd = new Date().toLocaleString("id-ID");
      persistPreProgress(gradeId);
      oceanPhase = "done";
      draw();
    }

    function moveCard(itemId, targetZone) {
      const map = oceanPhase === "sample" ? sampleMap : placements[pageIdx];
      const counts = { most: 0, neutral: 0, least: 0 };
      Object.values(map).forEach((v) => {
        if (counts[v] !== undefined) counts[v]++;
      });
      const limits = { most: 1, neutral: 3, least: 1 };
      if (targetZone !== "pool" && map[itemId] !== targetZone && counts[targetZone] >= limits[targetZone]) {
        const zoneName =
          targetZone === "most"
            ? "Paling Menggambarkan Saya"
            : targetZone === "neutral"
            ? "Netral"
            : "Paling Sedikit Menggambarkan Saya";
        window.SimetaDialog.alert({
          variant: "accent",
          icon: "info",
          badge: "KAPASITAS KOTAK PENUH",
          title: `Kotak "${zoneName}" Sudah Penuh`,
          message: `Kotak "${zoneName}" maksimal berisi ${limits[targetZone]} pernyataan. Pindahkan terlebih dahulu pernyataan lain ke Daftar atau kotak berbeda jika ingin mengganti.`,
          confirmText: "Mengerti"
        });
        return;
      }
      map[itemId] = targetZone;
      draw();
    }

    function draw() {
      const connPill = window.NetMonitor
        ? window.NetMonitor.badgeHtml()
        : `<span class="pill ${navigator.onLine ? "pill-green" : "pill-red"}" style="border:1px solid currentColor;">Connection: ${navigator.onLine ? "normal" : "terputus"}</span>`;

      if (oceanPhase === "welcome") {
        root.innerHTML = `
          <div class="card" style="max-width:780px;margin:0 auto;">
            <div class="assess-header">
              <div><span class="grade-badge">PRE-ASSESSMENT | PERSONALITY TEST — LAMAN AWAL</span></div>
              ${connPill}
            </div>
            <div class="ddi-done-card" style="padding:32px 24px;">
              <h2 style="color:var(--primary);letter-spacing:0.5px;margin-bottom:10px;">SELAMAT DATANG</h2>
              <p style="font-size:14px;color:var(--text-muted);max-width:560px;margin:0 auto 20px;">
                Selamat datang di aktivitas <strong>Disposition-Five (DIVE) Inventory V.2 (Personality Test)</strong>.
                Tes ini bertujuan untuk memahami kecenderungan perilaku dan kepribadian Anda berdasarkan 5 dimensi <strong>OCEAN</strong>.
                Tidak ada jawaban benar atau salah — jawablah secara jujur sesuai diri Anda.
              </p>
              <button class="btn btn-accent" id="btnWelcomeNext">Lanjut ke Instruksi Pengerjaan →</button>
            </div>
          </div>
        `;
        document.getElementById("btnWelcomeNext").addEventListener("click", () => {
          oceanPhase = "instructions";
          draw();
        });
        return;
      }

      if (oceanPhase === "instructions") {
        root.innerHTML = `
          <div class="card" style="max-width:780px;margin:0 auto;">
            <div class="assess-header">
              <div><span class="grade-badge">PRE-ASSESSMENT | PERSONALITY TEST — LAMAN INSTRUKSI</span></div>
              ${connPill}
            </div>
            <div class="memo-box" style="margin-bottom:18px;">
              <h4 style="text-align:center;font-size:17px;margin-bottom:12px;">INSTRUKSI PENGERJAAN</h4>
              <ol style="margin-left:20px;line-height:1.75;font-size:14px;">
                <li>Pada setiap halaman terdapat <strong>5 pernyataan</strong> di kotak kiri (<em>Statement</em>).</li>
                <li>Pindahkan seluruh 5 pernyataan tersebut (dengan cara <em>drag &amp; drop</em> atau tombol cepat) ke <strong>3 kotak di sisi kanan</strong>:
                  <ul style="margin-left:18px;margin-top:4px;">
                    <li><strong>Paling Menggambarkan Saya:</strong> tepat <strong>1 pernyataan</strong></li>
                    <li><strong>Netral:</strong> tepat <strong>3 pernyataan</strong></li>
                    <li><strong>Paling Sedikit Menggambarkan Saya:</strong> tepat <strong>1 pernyataan</strong></li>
                  </ul>
                </li>
                <li>Anda <strong>tidak dapat melanjutkan</strong> ke halaman berikutnya sebelum seluruh 5 pernyataan ditempatkan sesuai kuota.</li>
              </ol>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <button class="btn btn-outline-dark" id="btnInstrBack">← Kembali</button>
              <button class="btn btn-accent" id="btnInstrNext">Coba Contoh Pengerjaan →</button>
            </div>
          </div>
        `;
        document.getElementById("btnInstrBack").addEventListener("click", () => {
          oceanPhase = "welcome";
          draw();
        });
        document.getElementById("btnInstrNext").addEventListener("click", () => {
          oceanPhase = "sample";
          draw();
        });
        return;
      }

      if (oceanPhase === "done") {
        const endTimeStr = new Date().toLocaleString("id-ID");
        root.innerHTML = `
          <div class="card">
            <div class="feedback-box info" style="margin-top:0;margin-bottom:20px;">
              Jika Anda telah sampai pada halaman ini, berarti Anda telah berhasil menyelesaikan aktivitas <strong>Pre-Assessment: Personality Test</strong>. Silakan klik <strong>Next →</strong> untuk melanjutkan ke aktivitas berikutnya.
            </div>
            <div class="ddi-done-card">
              <h2 style="color:var(--primary);margin-bottom:8px;">Selesai!</h2>
              <p style="font-size:14px;color:var(--text-muted);margin-bottom:18px;">
                Ini adalah akhir dari pengerjaan aktivitas Personality Test (OCEAN).<br/>
                Jawaban Anda telah tersimpan. Area prioritas observasi untuk simulasi: <strong>${state.preAssessment.focusArea}</strong>.
              </p>
              <div style="display:flex;justify-content:center;gap:36px;font-size:13px;color:var(--text);margin-bottom:24px;flex-wrap:wrap;">
                <div><strong>Mulai:</strong><br/>${startTimeStr}</div>
                <div><strong>Selesai:</strong><br/>${endTimeStr}</div>
              </div>
              <button class="btn btn-accent" id="btnOceanFinalNext" style="min-width:160px;">Next →</button>
            </div>
          </div>
        `;
        document.getElementById("btnOceanFinalNext").addEventListener("click", () => {
          if (state.preFlow) state.preFlow.diveEnd = new Date().toLocaleString("id-ID");
          if (state.inPreLobby) {
            state.preFlow.step = "lobby";
            persistPreProgress(gradeId);
            openPreAssessmentLobby(gradeId);
          } else if (state.fullFlow) nextInFlow();
          else renderReport();
        });
        return;
      }

      const isSample = oceanPhase === "sample";
      const grp = isSample ? sampleItems : pages[pageIdx];
      const map = isSample ? sampleMap : placements[pageIdx];
      const inPool = grp.filter((it) => map[it.id] === "pool");
      const inMost = grp.filter((it) => map[it.id] === "most");
      const inNeutral = grp.filter((it) => map[it.id] === "neutral");
      const inLeast = grp.filter((it) => map[it.id] === "least");
      const pageComplete = inMost.length === 1 && inNeutral.length === 3 && inLeast.length === 1;

      const renderCard = (it) => `
        <div class="dnd-card" draggable="true" data-drag-id="${it.id}">
          <div>${it.text}</div>
        </div>
      `;

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge ${isSample ? "amber" : ""}">${isSample ? "CONTOH PENGERJAAN (LATIHAN)" : `${data.title} • PRE-ASSESSMENT | PERSONALITY TEST`}</span>
              <h2 style="font-size:20px;color:var(--primary);">${isSample ? "Contoh Pengerjaan — Coba Pindahkan 5 Pernyataan" : `Memilih Pernyataan (Halaman ${pageIdx + 1} dari ${pages.length})`}</h2>
              <div style="font-size:13px;color:var(--text-muted);">Geser (<em>drag &amp; drop</em>) 5 pernyataan di kiri ke 3 kotak kanan: <strong>1 Paling</strong>, <strong>3 Netral</strong>, <strong>1 Paling Sedikit</strong>.</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${connPill}
              ${!isSample ? `<span class="pill" style="background:#f1f5f9;color:var(--primary);">${pageIdx + (pageComplete ? 1 : 0)} of ${pages.length} Sets</span>` : ""}
              ${!isSample && isFull ? `<div class="timer-pill" id="oceanTimer">40:00</div>` : ""}
            </div>
          </div>

          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round(((pageIdx + (pageComplete ? 1 : 0)) / pages.length) * 100)}%"></div></div>

          <div class="dnd-layout">
            <div class="dnd-source-box" data-dropzone="pool">
              <div class="dnd-zone-header">
                <span>Statement (Pernyataan Tersisa)</span>
                <span class="pill ${inPool.length === 0 ? "pill-green" : "pill-amber"}">${inPool.length} / 5</span>
              </div>
              ${inPool.length === 0 ? `<div style="font-size:12.5px;color:var(--emerald-dark);font-weight:700;padding:14px 0;">✓ Semua 5 pernyataan sudah dipindahkan!</div>` : inPool.map((it) => renderCard(it, "pool")).join("")}
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="dnd-dropzone" data-dropzone="most">
                <div class="dnd-zone-header">
                  <span>Paling Menggambarkan Saya</span>
                  <span class="pill ${inMost.length === 1 ? "pill-green" : "pill-amber"}">${inMost.length} / 1</span>
                </div>
                ${inMost.length === 0 ? `<div style="font-size:12px;color:var(--text-muted);">Tarik 1 pernyataan ke sini...</div>` : inMost.map((it) => renderCard(it, "most")).join("")}
              </div>

              <div class="dnd-dropzone" data-dropzone="neutral">
                <div class="dnd-zone-header">
                  <span>Netral</span>
                  <span class="pill ${inNeutral.length === 3 ? "pill-green" : "pill-amber"}">${inNeutral.length} / 3</span>
                </div>
                ${inNeutral.length === 0 ? `<div style="font-size:12px;color:var(--text-muted);">Tarik 3 pernyataan ke sini...</div>` : inNeutral.map((it) => renderCard(it, "neutral")).join("")}
              </div>

              <div class="dnd-dropzone" data-dropzone="least">
                <div class="dnd-zone-header">
                  <span>Paling Sedikit Menggambarkan Saya</span>
                  <span class="pill ${inLeast.length === 1 ? "pill-green" : "pill-amber"}">${inLeast.length} / 1</span>
                </div>
                ${inLeast.length === 0 ? `<div style="font-size:12px;color:var(--text-muted);">Tarik 1 pernyataan ke sini...</div>` : inLeast.map((it) => renderCard(it, "least")).join("")}
              </div>
            </div>
          </div>

          <div class="feedback-box warn" style="margin-top:16px;font-size:13px;">
            ⚠️ Pastikan Anda <strong>telah memindahkan semua pernyataan (5 pernyataan)</strong> ke dalam kotak kanan sesuai instruksi (1 Paling, 3 Netral, 1 Paling Sedikit). Jika belum lengkap, Anda tidak dapat melanjutkan ke halaman selanjutnya.
          </div>

          <div style="display:flex;justify-content:space-between;margin-top:16px;">
            <button class="btn btn-outline-dark" id="btnPrevOcean" ${!isSample && pageIdx === 0 ? "disabled" : ""}>← Sebelumnya</button>
            <button class="btn btn-accent" id="btnNextOcean" ${!pageComplete ? "disabled" : ""}>
              ${isSample ? "Mulai Soal Sebenarnya →" : pageIdx + 1 < pages.length ? "Halaman Selanjutnya →" : "Selesaikan Personality Test →"}
            </button>
          </div>
        </div>
      `;

      // Drag & Drop events
      document.querySelectorAll("[data-drag-id]").forEach((el) => {
        el.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", el.getAttribute("data-drag-id"));
        });
      });

      document.querySelectorAll("[data-dropzone]").forEach((zoneEl) => {
        zoneEl.addEventListener("dragover", (e) => {
          e.preventDefault();
          zoneEl.classList.add("drag-over");
        });
        zoneEl.addEventListener("dragleave", () => zoneEl.classList.remove("drag-over"));
        zoneEl.addEventListener("drop", (e) => {
          e.preventDefault();
          zoneEl.classList.remove("drag-over");
          const itemId = e.dataTransfer.getData("text/plain");
          if (itemId) moveCard(itemId, zoneEl.getAttribute("data-dropzone"));
        });
      });

      document.querySelectorAll("[data-move]").forEach((btn) => {
        btn.addEventListener("click", () => {
          moveCard(btn.getAttribute("data-move"), btn.getAttribute("data-zone"));
        });
      });

      document.getElementById("btnPrevOcean").addEventListener("click", () => {
        if (isSample) {
          oceanPhase = "instructions";
          draw();
        } else if (pageIdx > 0) {
          pageIdx--;
          draw();
        }
      });

      document.getElementById("btnNextOcean").addEventListener("click", () => {
        if (!pageComplete) return;
        if (isSample) {
          oceanPhase = "test";
          if (isFull) startTimer(2400, "oceanTimer", computeOceanResults);
          draw();
        } else if (pageIdx + 1 < pages.length) {
          pageIdx++;
          draw();
        } else {
          computeOceanResults();
        }
      });
    }

    draw();
  }

  // ======================== PSYCHOMETRIC TEST (BOD-5) ========================
  function renderPsychometric(gradeId) {
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const genPsy = window.DATA_GENERAL ? window.DATA_GENERAL.psychometric_general : [];
    const sourcePsy =
      state.unitFilter === "Umum (Generik PortrAI)"
        ? genPsy
        : state.unitFilter === "Semua"
        ? [...data.psychometric, ...genPsy]
        : data.psychometric;
    const items = shuffleArray(sourcePsy).slice(0, isFull ? 10 : 6).map(shuffleQuizOptions);
    let idx = 0;
    let selected = null;
    let checked = false;
    let correctCount = 0;
    const missedAspects = [];

    startTimer(isFull ? 3600 : items.length * 90, "psyTimer", () => {
      state.flowResults.psychometric = Math.round((correctCount / items.length) * 100);
      state.flowResults.psychometricTelemetry = { correctCount, totalItems: items.length, missedAspects };
      if (state.preFlow) state.preFlow.coreEnd = new Date().toLocaleString("id-ID");
      persistPreProgress(gradeId);
      if (state.inPreLobby) {
        state.preFlow.step = "lobby";
        openPreAssessmentLobby(gradeId);
      } else if (state.fullFlow) nextInFlow();
      else renderReport();
    });

    function draw() {
      const q = items[idx];
      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • Cognitive Test (CORE — Profile V.4)</span>
              <div style="font-size:14px;color:var(--text-muted);margin-top:4px;">Butir ${idx + 1}/${items.length} • Aspek: <strong>${q.aspect}</strong></div>
            </div>
            <div class="timer-pill" id="psyTimer">09:00</div>
          </div>

          <p style="font-size:16px;font-weight:600;margin-bottom:14px;">${q.question}</p>

          <div class="option-list">
            ${q.options
              .map((opt, i) => {
                let cls = "option-item";
                if (checked) {
                  if (i === q.answer) cls += " correct";
                  else if (i === selected) cls += " wrong";
                } else if (i === selected) {
                  cls += " selected";
                }
                return `
                  <div class="${cls}" data-opt="${i}">
                    <div class="option-key">${String.fromCharCode(65 + i)}</div>
                    <div>${opt}</div>
                  </div>
                `;
              })
              .join("")}
          </div>

          ${
            checked
              ? `
            <div class="feedback-box ${selected === q.answer ? "" : "warn"}">
              <strong>${selected === q.answer ? "✓ Tepat!" : "✕ Kurang Tepat."}</strong>
              <p style="margin-top:6px;">${q.explanation}</p>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button class="btn btn-primary" id="btnNextPsy">${idx + 1 < items.length ? "Butir Berikutnya" : "Lihat Hasil"}</button>
            </div>
          `
              : `
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button class="btn btn-primary" id="btnCheckPsy" ${selected === null ? "disabled" : ""}>Periksa</button>
            </div>
          `
          }
        </div>
      `;

      if (!checked) {
        document.querySelectorAll("[data-opt]").forEach((el) => {
          el.addEventListener("click", () => {
            selected = Number(el.getAttribute("data-opt"));
            draw();
          });
        });
        document.getElementById("btnCheckPsy").addEventListener("click", () => {
          checked = true;
          if (selected === q.answer) correctCount++;
          else missedAspects.push(q.aspect);
          draw();
        });
      } else {
        document.getElementById("btnNextPsy").addEventListener("click", () => {
          if (idx + 1 < items.length) {
            idx++;
            selected = null;
            checked = false;
            draw();
          } else {
            clearTimer();
            state.flowResults.psychometric = Math.round((correctCount / items.length) * 100);
            state.flowResults.psychometricTelemetry = { correctCount, totalItems: items.length, missedAspects };
            if (state.preFlow) state.preFlow.coreEnd = new Date().toLocaleString("id-ID");
            persistPreProgress(gradeId);
            if (state.inPreLobby) {
              state.preFlow.step = "lobby";
              openPreAssessmentLobby(gradeId);
            } else if (state.fullFlow) nextInFlow();
            else renderReport();
          }
        });
      }
    }

    draw();
  }

  // ======================== 4. MOTIVATION & VALUES TEST (MOVE) — BOD-5 ========================
  function renderMoveTest(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const items = data.move || [];
    const answers = {};
    let idx = 0;

    function finishMove() {
      const byDriver = {};
      let sum = 0;
      items.forEach((it) => {
        const val = answers[it.id] || 3;
        sum += val;
        if (!byDriver[it.driver]) byDriver[it.driver] = [];
        byDriver[it.driver].push(val);
      });
      const driverScores = {};
      Object.keys(byDriver).forEach((d) => {
        const avg = byDriver[d].reduce((a, b) => a + b, 0) / byDriver[d].length;
        driverScores[d] = Math.round((avg / 5) * 100);
      });
      const sorted = Object.entries(driverScores).sort((a, b) => b[1] - a[1]);
      const overall = Math.round((sum / (items.length * 5)) * 100);
      state.flowResults.move = overall;
      state.flowResults.moveTelemetry = {
        overall,
        driverScores,
        topDriver: sorted[0] ? `${sorted[0][0]} (${sorted[0][1]}/100)` : "-",
        lowDriver: sorted[sorted.length - 1] ? `${sorted[sorted.length - 1][0]} (${sorted[sorted.length - 1][1]}/100)` : "-"
      };
      if (state.preFlow) state.preFlow.moveEnd = new Date().toLocaleString("id-ID");
      persistPreProgress(gradeId);
      if (state.inPreLobby) {
        state.preFlow.step = "lobby";
        openPreAssessmentLobby(gradeId);
      } else {
        renderReport();
      }
    }

    function draw() {
      const it = items[idx];
      const curVal = answers[it.id] || null;
      const pct = Math.round(((idx + (curVal ? 1 : 0)) / items.length) * 100);
      const scaleLabels = [
        { v: 1, label: "1 — Sangat Tidak Sesuai" },
        { v: 2, label: "2 — Tidak Sesuai" },
        { v: 3, label: "3 — Netral / Cukup Sesuai" },
        { v: 4, label: "4 — Sesuai" },
        { v: 5, label: "5 — Sangat Sesuai / Mendorong Saya" }
      ];

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • Motivation &amp; Values Test (MOVE)</span>
              <h2 style="font-size:20px;color:var(--primary);">Motivation and Values at the Workplace</h2>
              <div style="font-size:13px;color:var(--text-muted);">Pernyataan ${idx + 1} dari ${items.length} • Pilih tingkat kesesuaian yang paling mencerminkan faktor motivasi &amp; nilai kerja Anda.</div>
            </div>
            <span class="pill" style="background:#f1f5f9;color:var(--primary);">${idx + 1} / ${items.length}</span>
          </div>

          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>

          <div class="memo-box" style="margin-top:16px;">
            <div style="font-size:12px;font-weight:700;color:var(--primary-light);text-transform:uppercase;margin-bottom:6px;">Dimensi Motivasi: ${it.driver}</div>
            <p style="font-size:16px;font-weight:700;color:var(--primary);line-height:1.6;">"${it.statement}"</p>
          </div>

          <div class="option-list" style="margin-top:14px;">
            ${scaleLabels
              .map(
                (s) => `
              <div class="option-item ${curVal === s.v ? "selected" : ""}" data-move-val="${s.v}">
                <div class="option-key">${s.v}</div>
                <div>${s.label}</div>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="display:flex;justify-content:space-between;margin-top:18px;">
            <button class="btn btn-outline-dark" id="btnMovePrev" ${idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
            <button class="btn btn-accent" id="btnMoveNext" ${!curVal ? "disabled" : ""}>
              ${idx + 1 < items.length ? "Pernyataan Berikutnya →" : "Selesaikan MOVE Test →"}
            </button>
          </div>
        </div>
      `;

      document.querySelectorAll("[data-move-val]").forEach((el) => {
        el.addEventListener("click", () => {
          answers[it.id] = Number(el.getAttribute("data-move-val"));
          draw();
        });
      });
      document.getElementById("btnMovePrev").addEventListener("click", () => {
        if (idx > 0) {
          idx--;
          draw();
        }
      });
      document.getElementById("btnMoveNext").addEventListener("click", () => {
        if (!answers[it.id]) return;
        if (idx + 1 < items.length) {
          idx++;
          draw();
        } else {
          finishMove();
        }
      });
    }

    draw();
  }

  // ======================== 6. SELF-PRESENTATION + AI VIDEO ANALYZER (BOD-5) ========================
  function renderSelfPresentation(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const lastCs =
      Array.isArray(state.flowResults.casestudyTelemetry) && state.flowResults.casestudyTelemetry[0]
        ? state.flowResults.casestudyTelemetry[0]
        : null;
    const topicTitle = lastCs
      ? `Presentasi Rekomendasi Solusi — ${lastCs.title}`
      : "Presentasi Mandiri: Profil Kontribusi, Analisis Masalah Kerja & Usulan Perbaikan Proses (BOD-5)";

    let scriptText = "";
    let recordedVideoUrl = null;
    let recordedAudioUrl = null;
    let uploadedMediaUrl = null;
    let uploadStatusLabel = "";
    let activeStream = null;
    let mediaRecorder = null;
    let speechRec = null;
    let aiInterval = null;
    let isRecording = false;
    let recMode = "video";
    let recStartedAt = 0;
    let recDurationSec = 0;
    let evaluated = false;

    // Telemetri AI Video Real-Time (Kontak Mata, Ekspresi, Stabilitas Postur)
    const aiTrack = {
      framesChecked: 0,
      eyeContactFrames: 0,
      confidentFrames: 0,
      tenseFrames: 0,
      exprCounts: {},
      centerXs: []
    };

    async function loadPresAiModels() {
      if (!window.faceapi) return false;
      try {
        const uri = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/";
        if (!window.faceapi.nets.tinyFaceDetector.isLoaded) {
          await window.faceapi.nets.tinyFaceDetector.loadFromUri(uri);
        }
        if (!window.faceapi.nets.faceExpressionNet.isLoaded) {
          await window.faceapi.nets.faceExpressionNet.loadFromUri(uri);
        }
        return true;
      } catch {
        return false;
      }
    }

    function stopAiScan() {
      if (aiInterval) {
        clearInterval(aiInterval);
        aiInterval = null;
      }
    }

    function computeAiDeliveryMetrics(words) {
      const dur = Math.max(1, recDurationSec);
      const wpm = words > 0 && recDurationSec >= 5 ? Math.round((words / dur) * 60) : 0;
      const eyeContactPct = aiTrack.framesChecked > 0 ? Math.round((aiTrack.eyeContactFrames / aiTrack.framesChecked) * 100) : null;
      const confidentPct = aiTrack.framesChecked > 0 ? Math.round((aiTrack.confidentFrames / aiTrack.framesChecked) * 100) : null;

      let dominantExpr = "Tidak terukur";
      const exprEntries = Object.entries(aiTrack.exprCounts).sort((a, b) => b[1] - a[1]);
      if (exprEntries[0]) {
        const mapExpr = {
          neutral: "Tenang & Profesional",
          happy: "Positif & Antusias",
          surprised: "Ekspresif",
          fearful: "Tegang / Gugup",
          sad: "Kurang Berenergi",
          angry: "Terlalu Tegas / Tegang",
          disgusted: "Kurang Nyaman"
        };
        dominantExpr = mapExpr[exprEntries[0][0]] || exprEntries[0][0];
      }

      let stabilityLabel = "Tidak terukur";
      if (aiTrack.centerXs.length >= 3) {
        let totalMove = 0;
        for (let i = 1; i < aiTrack.centerXs.length; i++) {
          totalMove += Math.abs(aiTrack.centerXs[i] - aiTrack.centerXs[i - 1]);
        }
        const avgMove = totalMove / (aiTrack.centerXs.length - 1);
        stabilityLabel = avgMove < 0.035 ? "Sangat Stabil" : avgMove < 0.075 ? "Cukup Stabil" : "Banyak Bergerak / Gelisah";
      }

      const wpmLabel =
        wpm === 0
          ? "Belum terukur"
          : wpm >= 100 && wpm <= 160
          ? `${wpm} WPM (Tempo Ideal)`
          : wpm > 160
          ? `${wpm} WPM (Terlalu Cepat)`
          : `${wpm} WPM (Agak Lambat)`;

      return { durationSec: recDurationSec, wpm, wpmLabel, eyeContactPct, confidentPct, dominantExpr, stabilityLabel, framesChecked: aiTrack.framesChecked };
    }

    function draw() {
      if (evaluated) {
        stopAiScan();
        const wordList = scriptText.trim().split(/\s+/).filter(Boolean);
        const words = wordList.length;
        const uniqueRatio = words > 0 ? new Set(wordList.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))).size / words : 0;
        const isSpammy = words >= 15 && uniqueRatio < 0.42;

        const hasOpening = /(selamat|perkenalkan|nama saya|hari ini saya|tujuan|ringkasan|latar belakang)/i.test(scriptText);
        const hasBody = /(masalah|akar|analisis|analisa|solusi|rekomendasi|perbaikan|digital|kolaborasi|prioritas)/i.test(scriptText);
        const hasClosing = /(timeline|target|kpi|minggu|hari|terima kasih|demikian|kesimpulan|penutup)/i.test(scriptText);
        const hasStruct = hasOpening && hasBody && hasClosing;
        const hasNumbers = /\d+/.test(scriptText);
        const aiMetrics = computeAiDeliveryMetrics(words);
        const structScore = (hasOpening ? 6 : 1) + (hasBody ? 10 : 2) + (hasClosing ? 6 : 1); // max 22
        const aiBonus =
          (aiMetrics.eyeContactPct !== null && aiMetrics.eyeContactPct >= 70 ? 8 : 0) +
          (aiMetrics.confidentPct !== null && aiMetrics.confidentPct >= 70 ? 6 : 0) +
          (aiMetrics.wpm >= 100 && aiMetrics.wpm <= 160 ? 4 : 0); // max 18
        const mediaBonus = recordedVideoUrl ? 16 : recordedAudioUrl ? 12 : 0; // max 16
        const elabScore = words >= 70 ? 32 : words >= 40 ? 24 : words >= 20 ? 15 : 8; // max 32
        const numScore = hasNumbers ? 12 : 4; // max 12

        let score = structScore + aiBonus + mediaBonus + elabScore + numScore;
        if (isSpammy) score = Math.min(score, 32);
        score = Math.min(99, Math.max(25, score));

        const presNotes = [];
        if (isSpammy) presNotes.push("Terdeteksi banyak pengulangan kata pada skrip/transkrip. Sampaikan paparan secara natural dan runtut.");
        if (!hasOpening) presNotes.push("<strong>Pembukaan:</strong> Mulai dengan salam, perkenalan singkat, dan ringkasan inti masalah/tujuan.");
        if (!hasBody) presNotes.push("<strong>Isi Analisis &amp; Solusi:</strong> Perkuat analisis akar masalah, usulan perbaikan proses/digital, dan kolaborasi tim.");
        if (!hasClosing) presNotes.push("<strong>Timeline, KPI &amp; Penutup:</strong> Tutup dengan jadwal implementasi, target KPI, dan ucapan terima kasih.");
        if (!hasNumbers) presNotes.push("<strong>Angka/Metrik:</strong> Sebutkan angka target (%, hari SLA, efisiensi biaya) agar presentasi lebih meyakinkan.");
        if (aiMetrics.eyeContactPct !== null && aiMetrics.eyeContactPct < 70) presNotes.push(`<strong>Kontak Mata (${aiMetrics.eyeContactPct}%):</strong> Pertahankan pandangan ke lensa kamera dan posisi wajah di tengah frame.`);
        if (aiMetrics.wpm && (aiMetrics.wpm > 160 || aiMetrics.wpm < 95)) presNotes.push(`<strong>Tempo Bicara (${aiMetrics.wpmLabel}):</strong> Sesuaikan kecepatan bicara ke rentang ideal 105–155 kata/menit.`);

        state.flowResults.presentation = score;
        state.flowResults.presentationTelemetry = {
          topicTitle,
          words,
          hasVideo: Boolean(recordedVideoUrl),
          hasAudio: Boolean(recordedAudioUrl),
          mediaUrl: uploadedMediaUrl || recordedVideoUrl || recordedAudioUrl || null,
          hasStruct,
          hasNumbers,
          aiMetrics,
          score
        };
        if (state.preFlow) state.preFlow.presEnd = new Date().toLocaleString("id-ID");
        persistPreProgress(gradeId);

        if (window.SupabaseService && state.currentUser && (uploadedMediaUrl || recordedVideoUrl || recordedAudioUrl)) {
          window.SupabaseService.saveMediaRecord({
            nip: state.currentUser.nip,
            fullName: state.currentUser.full_name,
            grade: gradeId,
            unit: state.currentUser.unit || state.unitFilter,
            activity: `BOD-5 Self-Presentation — ${topicTitle}`,
            mediaType: recordedVideoUrl ? "video" : "audio",
            mediaUrl: uploadedMediaUrl || "",
            transcript: scriptText,
            durationSec: recDurationSec,
            score,
            aiMetrics
          });
        }

        root.innerHTML = `
          <div class="card">
            <div class="assess-header">
              <div>
                <span class="grade-badge emerald">${data.title} • Self-Presentation (Selesai)</span>
                <h2 style="font-size:20px;color:var(--primary);">Evaluasi AI Video &amp; Self-Presentation</h2>
              </div>
              <div class="score-big">${score}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            </div>

            <div class="tag-row" style="margin-bottom:10px;">
              <span class="tag" style="background:var(--emerald-soft);color:#065f46;">📹 Media: ${recordedVideoUrl ? "Video + Suara" : recordedAudioUrl ? "Audio Saja" : "Skrip Teks"}</span>
              <span class="tag" style="background:${hasOpening ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasOpening ? "#065f46" : "#991b1b"};">${hasOpening ? "✓" : "✕"} Pembukaan</span>
              <span class="tag" style="background:${hasBody ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasBody ? "#065f46" : "#991b1b"};">${hasBody ? "✓" : "✕"} Analisis &amp; Solusi</span>
              <span class="tag" style="background:${hasClosing ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${hasClosing ? "#065f46" : "#991b1b"};">${hasClosing ? "✓" : "✕"} Timeline/KPI &amp; Penutup</span>
              ${aiMetrics.eyeContactPct !== null ? `<span class="tag">👁️ Kontak Mata: ${aiMetrics.eyeContactPct}%</span>` : ""}
              ${aiMetrics.confidentPct !== null ? `<span class="tag">😊 Ekspresi: ${aiMetrics.confidentPct}% (${aiMetrics.dominantExpr})</span>` : ""}
              ${aiMetrics.stabilityLabel !== "Tidak terukur" ? `<span class="tag">🧍 Postur: ${aiMetrics.stabilityLabel}</span>` : ""}
              <span class="tag">⏱️ Tempo: ${aiMetrics.wpmLabel}</span>
            </div>

            <div class="feedback-box info">
              <strong>Ringkasan Aktual Presentasi Anda:</strong>
              <ul style="margin-left:18px;margin-top:6px;font-size:13.5px;line-height:1.6;">
                <li>Durasi rekaman: <strong>${recDurationSec} detik</strong> • Panjang paparan/transkrip: <strong>${words} kata</strong> • Metrik angka: <strong>${hasNumbers ? "Ada ✓" : "Belum ada angka"}</strong>.</li>
                ${aiMetrics.eyeContactPct !== null ? `<li><strong>Analisis AI Kamera:</strong> Kontak mata &amp; posisi wajah di tengah frame <strong>${aiMetrics.eyeContactPct}%</strong>, ekspresi dominan <strong>${aiMetrics.dominantExpr}</strong> (${aiMetrics.confidentPct}% tenang/positif), stabilitas postur: <strong>${aiMetrics.stabilityLabel}</strong>.</li>` : ""}
                ${uploadStatusLabel ? `<li>Status penyimpanan file rekaman: <strong>${uploadStatusLabel}</strong></li>` : ""}
              </ul>
            </div>

            ${
              presNotes.length > 0
                ? `<div class="feedback-box warn" style="margin-top:12px;">
                     <strong>🛠️ Saran Perbaikan Presentasi Anda:</strong>
                     <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
                       ${presNotes.map((n) => `<li>${n}</li>`).join("")}
                     </ul>
                   </div>`
                : ""
            }

            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button class="btn btn-emerald" id="btnPresFinish">Selesai &amp; Kembali ke Daftar Aktivitas →</button>
            </div>
          </div>
        `;
        document.getElementById("btnPresFinish").addEventListener("click", () => {
          if (state.inPreLobby) {
            state.preFlow.step = "lobby";
            openPreAssessmentLobby(gradeId);
          } else {
            renderReport();
          }
        });
        return;
      }

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • 6. Self-Presentation (AI Video Analyzer)</span>
              <h2 style="font-size:20px;color:var(--primary);">${topicTitle}</h2>
              <div style="font-size:13px;color:var(--text-muted);">Sampaikan ide, analisis, dan rekomendasi Anda melalui rekaman kamera/suara (3–5 menit). AI akan menganalisis kontak mata, ekspresi, postur, tempo bicara (WPM), serta menyimpan rekaman untuk review Admin.</div>
            </div>
            <div class="timer-pill" id="presTimer">05:00</div>
          </div>

          <div class="feedback-box info" style="margin-top:0;margin-bottom:14px;font-size:13px;">
            <strong>Panduan Struktur Self-Presentation (3 Bagian):</strong>
            <ol style="margin-left:18px;margin-top:4px;">
              <li><strong>Pembukaan (30 dtk):</strong> Perkenalan singkat &amp; ringkasan inti masalah/tujuan.</li>
              <li><strong>Analisis &amp; Rekomendasi Solusi (90–120 dtk):</strong> Akar penyebab berbasis data, usulan perbaikan proses/digital, dan kolaborasi lintas tim.</li>
              <li><strong>Timeline, KPI &amp; Penutup (60 dtk):</strong> Target terukur, mitigasi kualitas, dan penutup yang percaya diri.</li>
            </ol>
          </div>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
            <button class="btn ${isRecording && recMode === "video" ? "btn-danger" : "btn-primary"}" id="btnPresVideo" ${isRecording && recMode !== "video" ? "disabled" : ""}>
              ${isRecording && recMode === "video" ? "⏹ Stop Rekaman Video" : "🎥 Rekam Video Kamera + Suara"}
            </button>
            <button class="btn ${isRecording && recMode === "audio" ? "btn-danger" : "btn-outline-dark"}" id="btnPresAudio" ${isRecording && recMode !== "audio" ? "disabled" : ""}>
              ${isRecording && recMode === "audio" ? "⏹ Stop Rekaman Audio" : "🎙️ Rekam Audio Saja"}
            </button>
            ${
              recordedVideoUrl || recordedAudioUrl
                ? `<a class="btn btn-outline-dark btn-sm" href="${recordedVideoUrl || recordedAudioUrl}" download="presentasi_${state.participantNip || "peserta"}.webm">⬇ Unduh File Rekaman</a>`
                : ""
            }
          </div>

          ${
            isRecording && recMode === "video"
              ? `
                <div style="margin-bottom:12px;">
                  <video id="presLivePreview" autoplay muted playsinline style="width:100%;max-width:460px;border-radius:12px;border:2px solid #ef4444;background:#000;"></video>
                  <div id="presAiLiveBadge" style="font-size:12px;color:#0f172a;background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:8px;margin-top:6px;max-width:460px;font-weight:600;">
                    ● Merekam video + AI menganalisis kontak mata, ekspresi &amp; postur secara real-time...
                  </div>
                </div>
              `
              : ""
          }
          ${recordedVideoUrl ? `<div style="margin-bottom:12px;"><video controls src="${recordedVideoUrl}" style="width:100%;max-width:460px;border-radius:12px;border:1px solid var(--border);"></video></div>` : ""}
          ${recordedAudioUrl ? `<div style="margin-bottom:12px;"><audio controls src="${recordedAudioUrl}" style="width:100%;max-width:460px;"></audio></div>` : ""}
          ${uploadStatusLabel ? `<div style="font-size:12.5px;font-weight:700;color:var(--emerald-dark);margin-bottom:10px;">${uploadStatusLabel}</div>` : ""}

          <label style="display:block;font-size:13px;font-weight:700;margin-bottom:6px;">Transkrip Otomatis / Poin Skrip Presentasi Anda:</label>
          <textarea class="textarea-box" id="presScript" style="min-height:140px;" placeholder="Ucapan Anda saat merekam akan tertulis otomatis di sini, atau Anda dapat menuliskan poin presentasi secara langsung...">${scriptText}</textarea>

          <div style="display:flex;justify-content:flex-end;margin-top:14px;">
            <button class="btn btn-emerald" id="btnSubmitPres" ${isRecording ? "disabled" : ""}>Selesaikan &amp; Evaluasi Self-Presentation →</button>
          </div>
        </div>
      `;

      startTimer(300, "presTimer", () => {
        if (isRecording && mediaRecorder && mediaRecorder.state !== "inactive") {
          mediaRecorder.stop();
          isRecording = false;
        }
        evaluated = true;
        draw();
      });

      if (isRecording && recMode === "video" && activeStream) {
        const vEl = document.getElementById("presLivePreview");
        if (vEl) vEl.srcObject = activeStream;
      }

      async function togglePresRec(mode) {
        if (!isRecording) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia(
              mode === "video" ? { video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: true } : { audio: true }
            );
            activeStream = stream;
            recMode = mode;
            recStartedAt = Date.now();
            uploadedMediaUrl = null;
            uploadStatusLabel = "";
            aiTrack.framesChecked = 0;
            aiTrack.eyeContactFrames = 0;
            aiTrack.confidentFrames = 0;
            aiTrack.tenseFrames = 0;
            aiTrack.exprCounts = {};
            aiTrack.centerXs = [];

            const chunks = [];
            const opts = mode === "video" ? { videoBitsPerSecond: 350000, audioBitsPerSecond: 48000 } : { audioBitsPerSecond: 48000 };
            mediaRecorder = new MediaRecorder(stream, opts);
            mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
            mediaRecorder.onstop = async () => {
              stopAiScan();
              recDurationSec = Math.max(1, Math.round((Date.now() - recStartedAt) / 1000));
              if (speechRec) { try { speechRec.stop(); } catch {} speechRec = null; }
              const blob = new Blob(chunks, { type: mode === "video" ? "video/webm" : "audio/webm" });
              const localUrl = URL.createObjectURL(blob);
              if (mode === "video") { recordedVideoUrl = localUrl; recordedAudioUrl = null; }
              else { recordedAudioUrl = localUrl; recordedVideoUrl = null; }
              stream.getTracks().forEach((t) => t.stop());
              activeStream = null;
              uploadStatusLabel = "⏳ Mengunggah file rekaman ke Server untuk review Admin...";
              draw();

              if (window.SupabaseService && state.currentUser) {
                const up = await window.SupabaseService.uploadMedia(blob, `pres_${state.currentUser.nip}_${gradeId}_${mode}.webm`);
                if (up.ok && up.url) {
                  uploadedMediaUrl = up.url;
                  uploadStatusLabel =
                    up.storage === "cloud"
                      ? "✓ File rekaman berhasil tersimpan di Cloud Server (dapat dilihat Admin)."
                      : "✓ File rekaman tersimpan di Database (dapat dilihat Admin).";
                } else {
                  uploadStatusLabel = "⚠ Rekaman siap diputar & diunduh lokal (aktifkan bucket 'assessment-media' di Supabase Storage untuk simpan file besar).";
                }
                draw();
              }
            };
            mediaRecorder.start();
            isRecording = true;

            const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SR) {
              try {
                speechRec = new SR();
                speechRec.lang = "id-ID";
                speechRec.continuous = true;
                speechRec.interimResults = false;
                speechRec.onresult = (ev) => {
                  const last = ev.results[ev.results.length - 1][0].transcript;
                  scriptText = (scriptText ? scriptText + " " : "") + last;
                  const box = document.getElementById("presScript");
                  if (box) box.value = scriptText;
                };
                speechRec.start();
              } catch {}
            }

            draw();

            if (mode === "video") {
              const aiReady = await loadPresAiModels();
              if (aiReady) {
                stopAiScan();
                aiInterval = setInterval(async () => {
                  const vEl = document.getElementById("presLivePreview");
                  if (!vEl || vEl.readyState < 2 || !vEl.videoWidth) return;
                  try {
                    const det = await window.faceapi
                      .detectSingleFace(vEl, new window.faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 }))
                      .withFaceExpressions();
                    aiTrack.framesChecked++;
                    if (det && det.detection) {
                      const b = det.detection.box;
                      const cx = (b.x + b.width / 2) / vEl.videoWidth;
                      aiTrack.centerXs.push(cx);
                      if (cx >= 0.25 && cx <= 0.75) aiTrack.eyeContactFrames++;
                      if (det.expressions) {
                        const top = Object.entries(det.expressions).sort((a, b2) => b2[1] - a[1])[0];
                        if (top) {
                          aiTrack.exprCounts[top[0]] = (aiTrack.exprCounts[top[0]] || 0) + 1;
                          if (top[0] === "neutral" || top[0] === "happy") aiTrack.confidentFrames++;
                          else aiTrack.tenseFrames++;
                        }
                      }
                    }
                    const badge = document.getElementById("presAiLiveBadge");
                    if (badge && aiTrack.framesChecked > 0) {
                      const ec = Math.round((aiTrack.eyeContactFrames / aiTrack.framesChecked) * 100);
                      const cf = Math.round((aiTrack.confidentFrames / aiTrack.framesChecked) * 100);
                      const sec = Math.max(1, Math.round((Date.now() - recStartedAt) / 1000));
                      badge.textContent = `● Merekam (${sec} dtk) • 👁️ Kontak Mata: ${ec}% • 😊 Ekspresi Tenang/Positif: ${cf}%`;
                    }
                  } catch {}
                }, 850);
              }
            }
          } catch {
            window.SimetaDialog.alert({
              variant: "warning",
              icon: "camera",
              badge: "AKSES KAMERA & MIKROFON",
              title: "Kamera/Mikrofon Tidak Tersedia",
              message: "Kamera atau mikrofon tidak tersedia atau izin ditolak browser. Anda tetap dapat menuliskan poin presentasi secara langsung.",
              confirmText: "Mengerti"
            });
          }
        } else {
          if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
          isRecording = false;
        }
      }

      document.getElementById("btnPresVideo").addEventListener("click", () => togglePresRec("video"));
      document.getElementById("btnPresAudio").addEventListener("click", () => togglePresRec("audio"));
      document.getElementById("btnSubmitPres").addEventListener("click", async () => {
        scriptText = document.getElementById("presScript").value.trim();
        if (scriptText.length < 25 && !recordedVideoUrl && !recordedAudioUrl) {
          await window.SimetaDialog.alert({
            variant: "warning",
            icon: "mic",
            badge: "VALIDASI PRESENTASI",
            title: "Presentasi Belum Tersedia",
            message: "Mohon rekam video/audio presentasi atau tuliskan poin presentasi minimal 25 karakter terlebih dahulu.",
            confirmText: "Lengkapi Presentasi"
          });
          return;
        }
        const ok = await window.SimetaDialog.confirm({
          variant: "emerald",
          icon: "check",
          badge: "KONFIRMASI SELF-PRESENTATION",
          title: "Selesaikan & Evaluasi Presentasi?",
          message: "Pastikan rekaman atau poin presentasi Anda sudah optimal sebelum hasil dievaluasi.",
          checklist: [
            {
              label: "🎥 Rekaman Video/Audio",
              status: recordedVideoUrl || recordedAudioUrl ? "done" : "warn",
              detail: recordedVideoUrl ? "Video terekam" : recordedAudioUrl ? "Audio terekam" : "Tidak direkam (opsional)"
            },
            {
              label: "📝 Poin / Transkrip",
              status: scriptText.length >= 25 ? "done" : "warn",
              detail: scriptText.length >= 25 ? `${scriptText.length} karakter` : "Belum ditulis"
            }
          ],
          cancelText: "← Periksa Kembali",
          confirmText: "✓ Ya, Selesaikan & Evaluasi"
        });
        if (!ok) return;
        clearTimer();
        stopAiScan();
        evaluated = true;
        draw();
      });
    }

    draw();
  }

  // ======================== REPORT & RADAR CHART ========================
  function renderReport() {
    clearTimer();
    const res = state.flowResults;
    const scores = [];

    if (res.potrai) {
      const avg = Math.round(res.potrai.reduce((a, b) => a + b, 0) / res.potrai.length);
      scores.push({ label: "PotrAI Simulation", score: avg });
    }
    if (typeof res.cap === "number") {
      scores.push({ label: "CAP (Career Achievement Portfolio)", score: res.cap });
    }
    if (typeof res.psychometric === "number") {
      scores.push({ label: "Cognitive Test (CORE)", score: res.psychometric });
    }
    if (res.personality) {
      scores.push({ label: "Personality Test (DIVE / OCEAN)", score: res.personality.overall });
    }
    if (typeof res.move === "number") {
      scores.push({ label: "Motivation & Values Test (MOVE)", score: res.move });
    }
    if (res.casestudy) {
      const avg = Math.round(res.casestudy.reduce((a, b) => a + b, 0) / res.casestudy.length);
      scores.push({ label: state.selectedGrade === "BOD-5" ? "Case Study (Tertulis)" : "Case Study + Async Presentation", score: avg });
    }
    if (typeof res.presentation === "number") {
      scores.push({ label: "Self-Presentation", score: res.presentation });
    }

    const totalAvg = scores.length ? Math.round(scores.reduce((a, b) => a + b.score, 0) / scores.length) : 0;
    const status =
      totalAvg >= 80
        ? { text: "Ready Now (Direkomendasikan)", cls: "pill-green" }
        : totalAvg >= 65
        ? { text: "Ready with Development", cls: "pill-amber" }
        : { text: "Need Strengthening", cls: "pill-red" };

    // === BANGUN FEEDBACK 100% DARI BUKTI AKTUAL PENGERJAAN PESERTA ===
    const realStrengths = [];
    const realImprovements = [];
    const scenariosCompleted = [];

    // 1. Analisis Aktual Simulasi PortrAI
    if (Array.isArray(res.potraiTelemetry) && res.potraiTelemetry.length > 0) {
      res.potraiTelemetry.filter(Boolean).forEach((t) => {
        if (t.scenarioTitle) {
          scenariosCompleted.push({ id: t.scenarioId || "", title: t.scenarioTitle });
          markThemeCompleted({ id: t.scenarioId || "", title: t.scenarioTitle });
        }
        (t.strengths || []).forEach((s) => realStrengths.push(`[PortrAI] <strong>${s.area}:</strong> ${s.detail}`));
        (t.improvements || []).forEach((im) => realImprovements.push(`[PortrAI] <strong>${im.area}:</strong> ${im.detail}`));
      });
    }

    // 2. Analisis Aktual Career Achievement Portfolio (CAP)
    if (Array.isArray(res.capTelemetry) && res.capTelemetry.length > 0) {
      const capItems = res.capTelemetry.filter(Boolean);
      const avgCapWords = Math.round(capItems.reduce((a, c) => a + c.words, 0) / capItems.length);
      const fpOk = capItems.filter((c) => c.hasFirstPerson).length;
      const numOk = capItems.filter((c) => c.hasNumbers).length;
      const resOk = capItems.filter((c) => c.hasResultWord).length;
      const noNumComps = capItems.filter((c) => !c.hasNumbers).map((c) => c.competency);
      const noFpComps = capItems.filter((c) => !c.hasFirstPerson).map((c) => c.competency);

      if (avgCapWords >= 60 && fpOk === capItems.length && numOk === capItems.length) {
        realStrengths.push(
          `[CAP] <strong>Bukti Perilaku STAR Sangat Lengkap:</strong> Rata-rata ${avgCapWords} kata/soal, seluruh jawaban (${fpOk}/${capItems.length}) menegaskan peran pribadi ("Saya") dan menyertakan metrik angka terukur (${numOk}/${capItems.length}).`
        );
      } else {
        if (avgCapWords >= 50) {
          realStrengths.push(`[CAP] <strong>Elaborasi Cerita Baik:</strong> Rata-rata panjang jawaban Anda ${avgCapWords} kata per pertanyaan.`);
        } else {
          realImprovements.push(
            `[CAP] <strong>Jawaban Terlalu Singkat (Rata-rata ${avgCapWords} kata):</strong> Perdalam alur Situasi → Peran → Langkah Nyata → Hasil (idealnya minimal 70–100 kata per kasus) agar bukti perilaku mudah dinilai asesor.`
          );
        }
        if (fpOk < capItems.length) {
          realImprovements.push(
            `[CAP] <strong>Kepemilikan Tindakan ("Saya") Kurang Tegas (${fpOk}/${capItems.length}):</strong> Pada kompetensi <em>${noFpComps.join(", ")}</em>, perjelas kontribusi pribadi Anda dengan kata "Saya...", bukan hanya "Kami/Tim".`
          );
        }
        if (numOk < capItems.length) {
          realImprovements.push(
            `[CAP] <strong>Angka Dampak Terukur Belum Lengkap (${numOk}/${capItems.length}):</strong> Pada kompetensi <em>${noNumComps.join(", ")}</em>, belum ada angka konkret (%, Rp, target hari SLA, jumlah proyek).`
          );
        }
        if (resOk < capItems.length) {
          realImprovements.push(
            `[CAP] <strong>Penegasan Hasil Akhir (Result):</strong> Pastikan setiap cerita ditutup dengan dampak nyata yang dicapai bagi unit/perusahaan.`
          );
        }
      }
    }

    // 3. Analisis Aktual Personality Test (OCEAN)
    if (res.personality && res.personality.dimensions) {
      const dimEntries = Object.entries(res.personality.dimensions).sort((a, b) => b[1] - a[1]);
      const topDim = dimEntries[0];
      const lowDim = dimEntries[dimEntries.length - 1];
      const dimAdvice = {
        Openness: "Perkuat keberanian mengajukan inovasi proses, adaptasi teknologi digital, dan alternatif solusi di luar kebiasaan lama.",
        Conscientiousness: "Tingkatkan ketelitian terhadap detail SOP, struktur rencana kerja (PIC & timeline), serta disiplin evaluasi target.",
        Extraversion: "Perbanyak inisiatif komunikasi proaktif, keberanian memimpin diskusi stakeholder, dan energi dalam menginspirasi tim.",
        Agreeableness: "Perkuat empati saat merespon keluhan, bangun kesepakatan win-win lintas divisi, dan hindari nada terlalu konfrontatif.",
        "Emotional Stability": "Jaga ketenangan saat menerima interupsi/tekanan krisis (terutama saat Call & Chat mendesak) agar keputusan tetap objektif."
      };
      if (topDim) {
        realStrengths.push(
          `[Personality OCEAN] <strong>Dimensi Paling Menonjol — ${topDim[0]} (${topDim[1]}/100):</strong> Menjadi modal perilaku utama Anda dalam menjalankan peran ${state.selectedGrade}.`
        );
      }
      if (lowDim && lowDim[1] < 80) {
        realImprovements.push(
          `[Personality OCEAN] <strong>Area Prioritas Observasi — ${lowDim[0]} (${lowDim[1]}/100):</strong> ${dimAdvice[lowDim[0]] || "Selaraskan konsistensi perilaku dengan tuntutan kompetensi jabatan."}`
        );
      }
    }

    // 4. Analisis Aktual Case Study (BOD-5)
    if (Array.isArray(res.casestudyTelemetry) && res.casestudyTelemetry.length > 0) {
      res.casestudyTelemetry.filter(Boolean).forEach((cs) => {
        if (cs.writtenOnly) {
          if (cs.words >= 60 && cs.matchedKeywords.length >= 5) {
            realStrengths.push(
              `[Case Study] <strong>Analisis Tertulis Kuat (${cs.score}/100):</strong> ${cs.words} kata analisis mencakup ${cs.matchedKeywords.length} konsep kunci (${cs.matchedKeywords.slice(0, 5).join(", ")}).`
            );
          } else {
            realImprovements.push(
              `[Case Study] <strong>Kedalaman Analisis Tertulis (${cs.words} kata):</strong> Perdalam akar masalah berbasis data & solusi operasional; aspek yang belum tersentuh: ${(cs.missingKeywords || []).join(", ")}.`
            );
          }
        } else {
          if (cs.hasVideo || cs.hasAudio) {
            realStrengths.push(
              `[Case Study] <strong>Presentasi Asinkron Tercatat:</strong> Anda merekam ${cs.hasVideo ? "Video + Suara" : "Audio"} dengan total ${cs.words} kata analisis & ${cs.matchedKeywords.length} konsep kunci.`
            );
          } else {
            realImprovements.push(
              `[Case Study] <strong>Rekaman Presentasi Belum Dilakukan:</strong> Anda hanya mengisi teks (${cs.words} kata) tanpa rekaman video/audio.`
            );
          }
          if (cs.missingKeywords && cs.missingKeywords.length > 0 && cs.matchedKeywords.length < 5) {
            realImprovements.push(
              `[Case Study] <strong>Aspek Analisis yang Belum Disentuh:</strong> Pertimbangkan membahas poin berikut: ${cs.missingKeywords.join(", ")}.`
            );
          }
        }
      });
    }

    // 5. Analisis Aktual Cognitive Test (CORE) — BOD-5
    if (typeof res.psychometric === "number") {
      const pt = res.psychometricTelemetry;
      if (res.psychometric >= 80) {
        realStrengths.push(
          `[Cognitive Test CORE] <strong>Ketepatan Kognitif Tinggi (${res.psychometric}/100${pt ? ` • ${pt.correctCount}/${pt.totalItems} benar` : ""}):</strong> Logika analitis, numerik efisiensi, dan ketelitian data sudah sangat siap.`
        );
      } else {
        realImprovements.push(
          `[Cognitive Test CORE] <strong>Akurasi Kognitif Perlu Ditingkatkan (${res.psychometric}/100${pt ? ` • ${pt.correctCount}/${pt.totalItems} benar` : ""}):</strong>${pt && pt.missedAspects && pt.missedAspects.length ? ` Aspek yang masih keliru: <em>${[...new Set(pt.missedAspects)].join(", ")}</em>.` : " Latih ketelitian membaca angka, pola deret, dan manajemen waktu."}`
        );
      }
    }

    // 6. Analisis Aktual Motivation & Values Test (MOVE) — BOD-5
    if (res.moveTelemetry) {
      realStrengths.push(
        `[MOVE — Motivation & Values] <strong>Pendorong Motivasi Utama:</strong> ${res.moveTelemetry.topDriver} — selaraskan peran kerja harian dengan nilai ini agar energi kerja tetap optimal.`
      );
      if (res.moveTelemetry.lowDriver) {
        realImprovements.push(
          `[MOVE — Motivation & Values] <strong>Area Penguatan Nilai Kerja:</strong> ${res.moveTelemetry.lowDriver} — bangun kebiasaan positif pada dimensi ini untuk menunjang 10 Kompetensi IFG BOD-5.`
        );
      }
    }

    // 7. Analisis Aktual Self-Presentation + AI Video Analyzer — BOD-5
    if (res.presentationTelemetry) {
      const pr = res.presentationTelemetry;
      const ai = pr.aiMetrics || {};
      if (pr.hasVideo || pr.hasAudio) {
        realStrengths.push(
          `[Self-Presentation] <strong>Rekaman Presentasi Mandiri (${pr.score}/100):</strong> Anda merekam ${pr.hasVideo ? "Video Kamera + Suara" : "Audio"} (${pr.words} kata, ${ai.durationSec || 0} dtk)${pr.hasStruct ? " dengan alur pembukaan–solusi–penutup yang runtut" : ""}.`
        );
      } else {
        realImprovements.push(
          `[Self-Presentation] <strong>Belum Merekam Kamera/Suara (${pr.words} kata skrip):</strong> Pada asesmen resmi BOD-5, artikulasi suara, kontak mata kamera, dan gestur presentasi dinilai langsung oleh asesor.`
        );
      }
      if (ai.eyeContactPct !== null && ai.eyeContactPct !== undefined) {
        if (ai.eyeContactPct >= 70) {
          realStrengths.push(`[AI Video Analyzer] <strong>Kontak Mata &amp; Framing Baik (${ai.eyeContactPct}%):</strong> Wajah Anda konsisten menghadap kamera dengan ekspresi dominan <em>${ai.dominantExpr}</em> (${ai.confidentPct}% tenang/positif) dan postur <em>${ai.stabilityLabel}</em>.`);
        } else {
          realImprovements.push(`[AI Video Analyzer] <strong>Kontak Mata &amp; Posisi Wajah Perlu Ditingkatkan (${ai.eyeContactPct}%):</strong> Pertahankan pandangan ke lensa kamera dan posisi wajah di tengah frame (ekspresi terdeteksi: ${ai.dominantExpr}, postur: ${ai.stabilityLabel}).`);
        }
      }
      if (ai.wpm && (ai.wpm > 160 || ai.wpm < 95)) {
        realImprovements.push(`[AI Delivery Tempo] <strong>Kecepatan Bicara (${ai.wpmLabel}):</strong> Usahakan berbicara pada tempo ideal 105–155 kata/menit agar artikulasi tetap jernih dan meyakinkan.`);
      } else if (ai.wpm) {
        realStrengths.push(`[AI Delivery Tempo] <strong>Tempo Bicara Ideal (${ai.wpmLabel}):</strong> Ritme penyampaian Anda nyaman disimak dan mudah dipahami asesor.`);
      }
      if (!pr.hasNumbers) {
        realImprovements.push(
          `[Self-Presentation] <strong>Tambahkan Metrik/Target dalam Paparan:</strong> Sebutkan angka target KPI, persentase efisiensi, atau batas waktu implementasi agar presentasi lebih meyakinkan.`
        );
      }
    }

    root.innerHTML = `
      <div class="card">
        <div class="assess-header">
          <div>
            <span class="grade-badge">${GRADES[state.selectedGrade].title}</span>
            <h2 style="font-size:22px;color:var(--primary);">Laporan Hasil Simulasi Asesmen</h2>
            <div style="font-size:13px;color:var(--text-muted);">Fokus Unit: ${state.unitFilter} • Evaluasi 100% Berbasis Bukti Pengerjaan Aktual</div>
          </div>
          <div style="text-align:right;">
            <div class="score-big">${totalAvg}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            <span class="pill ${status.cls}">${status.text}</span>
            <div id="supaSaveInfo" style="margin-top:6px;"></div>
          </div>
        </div>

        <div class="grid-2">
          <div>
            <h3 style="font-size:16px;color:var(--primary);margin-bottom:10px;">Rincian Skor Metode</h3>
            <ul class="method-list">
              ${scores
                .map(
                  (s) => `
                <li>
                  <strong>${s.label}</strong>
                  <span class="pill ${s.score >= 80 ? "pill-green" : s.score >= 65 ? "pill-amber" : "pill-red"}">${s.score} / 100</span>
                </li>
              `
                )
                .join("")}
            </ul>

            <div class="feedback-box info" style="margin-top:12px;">
              <strong>✅ Kekuatan Nyata dari Pengerjaan Anda:</strong>
              <ul style="margin-left:18px;margin-top:8px;font-size:13px;line-height:1.65;">
                ${
                  realStrengths.length > 0
                    ? realStrengths.map((item) => `<li>${item}</li>`).join("")
                    : `<li>Belum cukup bukti pengerjaan yang tuntas pada sesi ini. Selesaikan seluruh modul agar kekuatan perilaku Anda dapat terpetakan.</li>`
                }
              </ul>
            </div>

            <div class="feedback-box warn" style="margin-top:12px;">
              <strong>🛠️ Perbaikan Spesifik Berdasarkan Aktivitas &amp; Jawaban Anda:</strong>
              <ul style="margin-left:18px;margin-top:8px;font-size:13px;line-height:1.65;">
                ${
                  realImprovements.length > 0
                    ? realImprovements.map((item) => `<li>${item}</li>`).join("")
                    : `<li>Luar biasa! Seluruh indikator utama pada modul yang Anda kerjakan sudah terpenuhi secara lengkap, cepat, dan terukur.</li>`
                }
              </ul>
            </div>
          </div>

          ${
            res.personality
              ? `
            <div style="text-align:center;">
              <h3 style="font-size:16px;color:var(--primary);margin-bottom:8px;">Profil 5 Dimensi OCEAN</h3>
              ${buildRadarSvg(res.personality.dimensions)}
            </div>
          `
              : `
            <div class="memo-box">
              <h4>Catatan Asesor</h4>
              <p>Jalankan <strong>Simulasi Lengkap (${state.selectedGrade})</strong> untuk melihat profil gabungan seluruh 3 metode asesmen.</p>
            </div>
          `
          }
        </div>

        <div class="memo-box" style="margin-top:22px;border-left-color:var(--accent);background:linear-gradient(135deg,#fffbf5 0%,#f8fafc 100%);">
          <h3 style="font-size:16px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;">${ic("target", 18)} Tips &amp; Trik Strategi Pengerjaan Asesmen yang Benar (${state.selectedGrade})</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:14px;">
            Panduan praktis berikut merangkum pola perilaku yang dinilai tinggi oleh asesor pada Assessment Center resmi (DDI × IFG):
          </p>
          <div class="grid-2" style="gap:12px;">
            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("chat", 15)}</span> 1. Chat (Pesan Singkat) — Cepat &amp; To the Point</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li><strong>Jangan dibiarkan lama tanpa balasan</strong> saat notifikasi chat masuk — respon cepat menunjukkan <em>Customer Orientation</em> &amp; <em>Driving for Results</em>.</li>
                <li><strong>Jangan menulis terlalu panjang seperti email.</strong> Balas ringkas (2–4 kalimat), hangat, langsung sebutkan langkah tindak lanjut &amp; jam targetnya.</li>
                <li><em>Contoh baik:</em> "Baik Bu, terima kasih infonya. Saya segera koordinasikan dengan tim Operasional sekarang dan kirim opsi penyelesaiannya via email maksimal pukul 15.00 hari ini."</li>
              </ul>
            </div>

            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("mail", 15)}</span> 2. Email (Inbox) — Tuntas, Terstruktur &amp; Berbasis Data</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li><strong>Wajib balas seluruh email masuk</strong> sebelum waktu habis — setiap email memetakan kompetensi berbeda (bahkan yang terlihat rutin).</li>
                <li>Prioritaskan email krisis/eskalasi terlebih dahulu, lalu gunakan struktur: <strong>Sikap/Keputusan → Dasar Data → Langkah Aksi → PIC &amp; Deadline</strong>.</li>
                <li>Hindari membalas hanya <em>"Baik, akan saya pelajari"</em> tanpa arah solusi atau keputusan konkret.</li>
              </ul>
            </div>

            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("phone", 15)}</span> 3. Telepon Masuk (Call) — Tenang &amp; Solutif</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li><strong>Segera angkat panggilan masuk</strong> (jangan diabaikan/ditolak) agar tidak kehilangan poin kompetensi kepemimpinan saat krisis.</li>
                <li>Tetap tenang meski lawan bicara panik/mendesak: <strong>akui urgensi → tanyakan 1–2 fakta kunci → beri arahan sementara + komitmen follow-up</strong>.</li>
                <li>Jangan menyalahkan divisi lain atau membuat janji di luar kewenangan jabatan Anda.</li>
              </ul>
            </div>

            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("file", 15)}</span> 4. Dokumen Analisa &amp; AI Assistant</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li>Susun memo/laporan eksekutif dengan pola: <strong>Ringkasan Masalah → Akar Penyebab (Angka) → Rekomendasi &amp; Mitigasi Risiko → PIC &amp; Timeline</strong>.</li>
                <li>Gunakan <em>AI Assistant</em> untuk membantu merangkum data atau mengecek kerangka, <strong>jangan copy-paste mentah</strong> tanpa menyesuaikan angka &amp; konteks jabatan Anda.</li>
                <li>Cek folder <em>Documents</em> sejak awal agar keputusan Anda di Email/Chat konsisten dengan data perusahaan.</li>
              </ul>
            </div>

            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("brain", 15)}</span> 5. Personality Test &amp; CAP (Pre-Assessment)</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li><strong>Personality Test:</strong> Jawab spontan, jujur, dan konsisten sesuai kebiasaan kerja nyata. Jangan memanipulasi agar terlihat "sempurna" (<em>faking good</em>) karena terdeteksi oleh cek konsistensi.</li>
                <li><strong>CAP:</strong> Gunakan pola <strong>STAR</strong> (<em>Situation–Task–Action–Result</em>) dari pengalaman nyata 2 tahun terakhir, perbanyak kata <strong>"Saya..."</strong> (bukan hanya "Kami"), dan wajib cantumkan <strong>angka dampak terukur</strong> (%, Rp, SLA).</li>
              </ul>
            </div>

            <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px;"><span class="tip-icon-badge">${ic("clock", 15)}</span> 6. Manajemen Waktu &amp; Peran Jabatan</div>
              <ul style="margin-left:16px;font-size:12.5px;color:var(--text);line-height:1.6;">
                <li><strong>Selalu berpikir sesuai level jabatan (${state.selectedGrade}):</strong> ${
                  state.selectedGrade === "BOD-3"
                    ? "fokus pada arah strategis lintas divisi, dampak bisnis jangka panjang, tata kelola, dan coaching pimpinan unit."
                    : state.selectedGrade === "BOD-4"
                    ? "fokus pada eksekusi taktis, koordinasi lintas tim, kontrol SLA/KPI, dan pembinaan anggota tim secara langsung."
                    : "fokus pada akurasi analisis masalah, solusi operasional yang realistis, dan presentasi kamera yang terstruktur (30 dtk ringkasan, 90 dtk solusi, 60 dtk timeline)."
                }</li>
                <li>Sisakan <strong>10–15 menit terakhir</strong> untuk memastikan tidak ada email draft yang belum terkirim atau chat penting yang terlewat.</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap;">
          <button class="btn btn-outline-dark" id="btnPrintReport">Cetak / Simpan PDF</button>
          <button class="btn btn-primary" id="btnBackHome">Kembali ke Beranda</button>
        </div>
      </div>
    `;

    document.getElementById("btnBackHome").addEventListener("click", renderHome);
    document.getElementById("btnPrintReport").addEventListener("click", () => window.print());

    // Simpan Hasil + Feedback Lengkap (Strengths, Improvements, Skenario, & Dossier) ke Lokal & Supabase
    const alreadySavedOnlyPortrai =
      scores.length === 1 &&
      scores[0].label === "PotrAI Simulation" &&
      Array.isArray(res.potraiTelemetry) &&
      res.potraiTelemetry.filter(Boolean).length === 1 &&
      res.potraiTelemetry.filter(Boolean)[0].alreadySavedIndividually;

    if (scores.length > 0 && !alreadySavedOnlyPortrai) {
      const primaryTitle =
        scenariosCompleted.length > 0
          ? scenariosCompleted.map((s) => s.title).join(" • ")
          : scores.map((s) => s.label).join(" + ");
      const entry = {
        id: `rep-${Date.now()}`,
        date: new Date().toLocaleString("id-ID"),
        participantName: state.participantName || (state.currentUser && state.currentUser.full_name) || "Anonim",
        participantNip: state.participantNip || (state.currentUser && state.currentUser.nip) || "-",
        grade: state.selectedGrade,
        unit: state.unitFilter,
        scenarioTitle: primaryTitle,
        score: totalAvg,
        status: status.text,
        details: {
          type: "full_report",
          scenarioTitle: primaryTitle,
          scores,
          strengths: realStrengths,
          improvements: realImprovements,
          scenariosCompleted,
          potraiTelemetry: (res.potraiTelemetry || []).filter(Boolean)
        }
      };
      saveHistory(entry);
      trackActivity(
        "ASSESSMENT",
        "Selesai Laporan Asesmen",
        `Skor akhir ${totalAvg}/100 (${status.text}) — ${primaryTitle} (${state.selectedGrade}).`,
        { score: totalAvg, grade: state.selectedGrade }
      );
      if (window.SupabaseService) {
        window.SupabaseService.saveResult(entry).then((r) => {
          const el = document.getElementById("supaSaveInfo");
          if (el) {
            el.innerHTML = r.ok
              ? `<span class="pill pill-green">✓ Hasil &amp; Feedback Tersimpan di Server</span>`
              : `<span class="pill pill-amber">✓ Tersimpan Lokal (${r.reason || "Mode Offline"})</span>`;
          }
        });
      }
    } else if (alreadySavedOnlyPortrai) {
      const el = document.getElementById("supaSaveInfo");
      if (el) el.innerHTML = `<span class="pill pill-green">✓ Hasil &amp; Feedback Dossier Sudah Tersimpan di Riwayat</span>`;
    }
  }

  function buildRadarSvg(dims) {
    const keys = Object.keys(dims);
    const n = keys.length;
    if (n < 3) return "";
    const cx = 165,
      cy = 140,
      r = 90;
    const angleStep = (Math.PI * 2) / n;

    const rings = [0.25, 0.5, 0.75, 1].map((scale) => {
      const pts = keys
        .map((_, i) => {
          const a = -Math.PI / 2 + i * angleStep;
          return `${cx + r * scale * Math.cos(a)},${cy + r * scale * Math.sin(a)}`;
        })
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`;
    });

    const axes = keys.map((k, i) => {
      const a = -Math.PI / 2 + i * angleStep;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      const lx = cx + (r + 26) * Math.cos(a);
      const ly = cy + (r + 18) * Math.sin(a);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cbd5e1" stroke-width="1"/>
        <text x="${lx}" y="${ly}" font-size="10" font-weight="600" fill="#1e293b" text-anchor="middle">${k} (${dims[k]})</text>
      `;
    });

    const dataPts = keys
      .map((k, i) => {
        const a = -Math.PI / 2 + i * angleStep;
        const val = (dims[k] / 100) * r;
        return `${cx + val * Math.cos(a)},${cy + val * Math.sin(a)}`;
      })
      .join(" ");

    return `
      <svg viewBox="0 0 330 280" style="max-width:350px;width:100%;">
        ${rings.join("")}
        ${axes.join("")}
        <polygon points="${dataPts}" fill="rgba(15, 44, 89, 0.25)" stroke="#0f2c59" stroke-width="2.5"/>
      </svg>
    `;
  }

  // ======================== HISTORY VIEW (SKOR, FEEDBACK LENGKAP & ANTI-REPEAT THEMES) ========================
  async function renderHistory() {
    if (!state.currentUser) return renderLogin();
    clearTimer();
    const localList = getHistory().filter(
      (h) => state.currentUser.role === "admin" || !h.participantNip || h.participantNip === state.currentUser.nip
    );
    let list = [...localList];
    let sourceLabel = "Penyimpanan Lokal Browser";

    if (window.SupabaseService) {
      const nipFilter = state.currentUser.role === "admin" ? null : state.currentUser.nip;
      const res = await window.SupabaseService.fetchResults(60, nipFilter);
      if (res.ok && Array.isArray(res.data)) {
        sourceLabel =
          state.currentUser.role === "admin"
            ? "Database Pusat + Arsip Lokal (Semua Pegawai)"
            : `Database Pusat + Arsip Lokal (NIP: ${state.currentUser.nip})`;
        const cloudList = res.data.map((row) => {
          const d = row && row.details && !Array.isArray(row.details) ? row.details : null;
          if (d && d.scenarioTitle) markThemeCompleted({ id: d.scenarioId || "", title: d.scenarioTitle });
          if (d && Array.isArray(d.scenariosCompleted)) {
            d.scenariosCompleted.forEach((sc) => markThemeCompleted({ id: sc.id || "", title: sc.title || "" }));
          }
          return {
            date: new Date(row.created_at).toLocaleString("id-ID"),
            participantName: row.participant_name,
            participantNip: row.participant_nip,
            grade: row.grade,
            unit: row.unit,
            scenarioTitle: (d && d.scenarioTitle) || row.unit,
            compositeBars: d && d.compositeBars ? d.compositeBars : null,
            score: row.score,
            status: row.status,
            details: row.details
          };
        });
        // Gabungkan cloud + lokal tanpa duplikat (utamakan entri yang punya details/feedback lengkap)
        const merged = [...cloudList];
        localList.forEach((loc) => {
          const dup = merged.some(
            (c) =>
              c.score === loc.score &&
              c.grade === loc.grade &&
              (c.scenarioTitle === loc.scenarioTitle || c.unit === loc.unit) &&
              c.date.slice(0, 10) === (loc.date || "").slice(0, 10)
          );
          if (!dup) merged.push(loc);
        });
        list = merged;
      }
    }

    const completedThemes = getCompletedThemes();
    const escH = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    root.innerHTML = `
      <div class="card">
        <div class="assess-header">
          <div>
            <span class="grade-badge">ARSIP HASIL, FEEDBACK BARS/STAR &amp; ROTASI TEMA</span>
            <h2 style="font-size:21px;color:var(--primary);">Riwayat Skor &amp; Feedback Simulasi</h2>
            <div style="font-size:13px;color:var(--text-muted);">Sumber: <strong>${sourceLabel}</strong> • Setiap sesi menyimpan skor + feedback lengkap &amp; otomatis mencegah tema yang sama terulang.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-emerald btn-sm" id="btnHistStartFresh">⚡ Simulasi Tema Baru</button>
            <button class="btn btn-outline-dark btn-sm" id="btnClearHist">Hapus Riwayat Lokal</button>
          </div>
        </div>

        <!-- Panel Anti-Repeat Completed Themes -->
        <div class="memo-box" style="margin-bottom:18px;border-left-color:#10b981;background:linear-gradient(135deg,#f0fdf4 0%,#f8fafc 100%);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <h4 style="margin:0;color:#065f46;">🗂️ Tema yang Sudah Pernah Dikerjakan (${completedThemes.length} Tema — Otomatis Dilewati)</h4>
              <div style="font-size:12px;color:#475569;">Tema di bawah ini tidak akan muncul lagi saat Anda menjalankan simulasi berikutnya, sehingga Anda selalu mendapat tema kasus yang baru.</div>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            ${
              completedThemes.length === 0
                ? `<span style="font-size:12.5px;color:#64748b;">Belum ada tema yang ditandai selesai.</span>`
                : completedThemes
                    .map(
                      (th) => `
                  <span class="pill" style="background:#ffffff;border:1px solid #a7f3d0;color:#065f46;font-size:12px;padding:5px 10px;display:inline-flex;align-items:center;gap:8px;">
                    <span>✓ ${escH(th.title)}</span>
                    <button type="button" data-unmark-theme="${escH(th.title)}" title="Izinkan tema ini muncul lagi" style="background:none;border:none;color:#dc2626;font-weight:800;cursor:pointer;font-size:11px;">✕</button>
                  </span>
                `
                    )
                    .join("")
            }
          </div>
        </div>

        ${
          list.length === 0
            ? `<p style="color:var(--text-muted);">Belum ada riwayat skor tersimpan. Selesaikan satu simulasi untuk melihat arsip skor &amp; feedback lengkap Anda di sini.</p>`
            : `
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Tema / Skenario</th>
                  <th>Grade</th>
                  <th>Skor &amp; BARS</th>
                  <th>Status</th>
                  <th>Feedback</th>
                </tr>
              </thead>
              <tbody>
                ${list
                  .map((it, rowIdx) => {
                    const d = it && it.details && !Array.isArray(it.details) ? it.details : null;
                    const themeLabel = it.scenarioTitle || (d && d.scenarioTitle) || it.unit || "Simulasi Assessment";
                    const barsTxt = it.compositeBars || (d && d.compositeBars) ? ` • BARS ${Number(it.compositeBars || d.compositeBars).toFixed(2)}/5` : "";
                    return `
                  <tr>
                    <td style="white-space:nowrap;font-size:12.5px;">${escH(it.date)}</td>
                    <td>
                      <strong style="color:var(--primary);">${escH(themeLabel)}</strong>
                      <div style="font-size:11.5px;color:var(--text-muted);">${escH(it.participantName || "Anonim")} (${escH(it.participantNip || "-")}) • ${escH(it.unit || "-")}</div>
                    </td>
                    <td><strong>${escH(it.grade)}</strong></td>
                    <td style="white-space:nowrap;"><strong>${it.score}/100</strong><span style="font-size:11.5px;color:#6d28d9;font-weight:700;">${barsTxt}</span></td>
                    <td style="font-size:12.5px;">${escH(it.status)}</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-view-feedback="${rowIdx}">📋 Lihat Feedback</button>
                    </td>
                  </tr>
                `;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        }
        <div style="margin-top:16px;">
          <button class="btn btn-primary" id="btnHistBack">← Kembali ke Beranda</button>
        </div>
      </div>
    `;

    document.getElementById("btnHistBack").addEventListener("click", renderHome);
    document.getElementById("btnHistStartFresh").addEventListener("click", () => {
      const targetG = state.currentUser && state.currentUser.grade === "BOD-3" ? "BOD-3" : "BOD-4";
      state.selectedGrade = targetG;
      state.fullFlow = false;
      state.flowResults = {};
      renderPotrai(targetG);
    });
    document.querySelectorAll("[data-view-feedback]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = list[Number(btn.getAttribute("data-view-feedback"))];
        if (entry && window.SimetaAI && typeof window.SimetaAI.openSavedFeedbackModal === "function") {
          window.SimetaAI.openSavedFeedbackModal(entry);
        }
      });
    });
    document.querySelectorAll("[data-unmark-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unmarkThemeCompleted(btn.getAttribute("data-unmark-theme"));
        renderHistory();
      });
    });
    document.getElementById("btnClearHist").addEventListener("click", async () => {
      const ok = await window.SimetaDialog.confirm({
        variant: "danger",
        icon: "trash",
        badge: "HAPUS RIWAYAT LOKAL",
        title: "Hapus Riwayat Lokal Browser?",
        message: "Riwayat yang tersimpan di localStorage browser akan dihapus (data yang sudah tersimpan di server tetap aman).",
        cancelText: "Batal",
        confirmText: "Hapus Riwayat Lokal"
      });
      if (!ok) return;
      localStorage.removeItem("askrindo_sim_history_v2");
      renderHistory();
    });
  }

  // ======================== ADMIN PANEL (KELOLA PEGAWAI, HISTORY LOG & AI ENGINE) ========================
  async function renderAdminPanel(initialTab = "users") {
    if (!state.currentUser || state.currentUser.role !== "admin") return renderHome();
    clearTimer();
    let adminTab = ["users", "results", "media", "logs", "ai"].includes(initialTab) ? initialTab : "users"; // users | results | media | logs | ai
    let users = [];
    let results = [];
    let mediaList = [];
    let rawActivityLogs = [];
    let preProgressLogs = [];
    let searchQ = "";
    let gradeFilter = "Semua";
    let logSearchQ = "";
    let logUserFilter = "Semua";
    let logCatFilter = "Semua";
    let logRangeFilter = "all"; // all | today | 7d | 30d
    let logVisibleLimit = 60;
    let statusMsg = "";
    let editingId = null;

    async function loadData() {
      const [uRes, rRes, mRes, aRes, pRes] = await Promise.all([
        window.SupabaseService.fetchAllUsers(),
        window.SupabaseService.fetchResults(200, null),
        typeof window.SupabaseService.fetchMediaRecords === "function"
          ? window.SupabaseService.fetchMediaRecords(100)
          : Promise.resolve({ ok: false, data: [] }),
        typeof window.SupabaseService.fetchActivityLogs === "function"
          ? window.SupabaseService.fetchActivityLogs(300)
          : Promise.resolve({ ok: false, data: [] }),
        typeof window.SupabaseService.fetchPreProgressEvents === "function"
          ? window.SupabaseService.fetchPreProgressEvents(100)
          : Promise.resolve({ ok: false, data: [] })
      ]);
      if (uRes && uRes.ok) users = uRes.data;
      if (rRes && rRes.ok) results = rRes.data;
      if (mRes && mRes.ok) mediaList = mRes.data;
      if (aRes && Array.isArray(aRes.data)) rawActivityLogs = aRes.data;
      if (pRes && pRes.ok && Array.isArray(pRes.data)) preProgressLogs = pRes.data;
      draw();
    }

    function buildUnifiedActivityLogs() {
      const items = [];
      const seenKeys = new Set();
      const pushUnique = (entry) => {
        const tsMs = new Date(entry.created_at).getTime() || 0;
        const minuteBucket = Math.floor(tsMs / 60000);
        const key = `${entry.nip}|${entry.category}|${entry.action}|${minuteBucket}`;
        if (seenKeys.has(key)) return;
        seenKeys.add(key);
        items.push({ ...entry, tsMs });
      };

      // 1. Real-time explicit ACTIVITY_LOG rows from Supabase
      rawActivityLogs.forEach((row) => {
        const d = row && row.details && typeof row.details === "object" ? row.details : {};
        pushUnique({
          id: `act-${row.id || row.created_at}`,
          created_at: row.created_at || d.timestamp || new Date().toISOString(),
          nip: row.participant_nip || "-",
          name: row.participant_name || "Anonim",
          role: d.role || (row.grade === "ADMIN" ? "admin" : "pegawai"),
          grade: row.grade || "-",
          unit: row.unit || "-",
          category: String(d.category || "SYSTEM").toUpperCase(),
          action: d.action || "Aktivitas Sistem",
          detail: d.detail || "-",
          device: d.device || "-",
          source: "live"
        });
      });

      // 2. Reconstruct historical assessment completions (already in DB)
      results.forEach((r) => {
        const d = r && r.details && !Array.isArray(r.details) ? r.details : null;
        const title = (d && d.scenarioTitle) || r.unit || "Simulasi Assessment";
        const bars = d && d.compositeBars ? ` • BARS ${Number(d.compositeBars).toFixed(2)}/5` : "";
        pushUnique({
          id: `res-${r.id || r.created_at}`,
          created_at: r.created_at,
          nip: r.participant_nip || "-",
          name: r.participant_name || "Peserta",
          role: "pegawai",
          grade: r.grade || "-",
          unit: r.unit || "-",
          category: "ASSESSMENT",
          action: "Selesai Simulasi & Skor",
          detail: `Skor ${r.score}/100${bars} (${r.status}) — ${title}`,
          device: "Riwayat Server",
          source: "archive"
        });
      });

      // 3. Reconstruct historical media recordings
      mediaList.forEach((m) => {
        const d = m && m.details && typeof m.details === "object" ? m.details : {};
        pushUnique({
          id: `med-${m.id || m.created_at}`,
          created_at: m.created_at,
          nip: m.participant_nip || "-",
          name: m.participant_name || "Peserta",
          role: "pegawai",
          grade: m.grade || "-",
          unit: m.unit || "-",
          category: "MEDIA",
          action: d.mediaType === "video" ? "Rekaman Video Presentasi" : "Rekaman Suara Telepon",
          detail: `${d.activity || "Rekaman Asesmen"} • Durasi ${d.durationSec || 0} detik`,
          device: "Media Recorder",
          source: "archive"
        });
      });

      // 4. Reconstruct Pre-Assessment checkpoints
      preProgressLogs.forEach((p) => {
        const d = p && p.details && typeof p.details === "object" ? p.details : {};
        if (d.cleared) return;
        const doneParts = [];
        if (d.preAssessment && d.preAssessment.personalityDone) doneParts.push("DIVE V.2");
        if (d.preAssessment && d.preAssessment.capDone) doneParts.push("CAP STAR");
        if (d.flowResults && typeof d.flowResults.psychometric === "number") doneParts.push("Psikometri");
        if (d.flowResults && typeof d.flowResults.move === "number") doneParts.push("MOVE");
        pushUnique({
          id: `pre-${p.id || p.created_at}`,
          created_at: p.created_at,
          nip: p.participant_nip || "-",
          name: p.participant_name || "Peserta",
          role: "pegawai",
          grade: p.grade || "-",
          unit: p.unit || "-",
          category: "ASSESSMENT",
          action: "Checkpoint Pre-Assessment",
          detail: doneParts.length > 0 ? `Menyimpan progres: ${doneParts.join(", ")}` : "Menyimpan progres lobi pra-asesmen",
          device: "Server Sync",
          source: "archive"
        });
      });

      // 5. Reconstruct account registrations from app_users
      users.forEach((u) => {
        if (!u.created_at) return;
        pushUnique({
          id: `usr-${u.id}`,
          created_at: u.created_at,
          nip: u.nip || "-",
          name: u.full_name || "User",
          role: u.role || "pegawai",
          grade: u.role === "admin" ? "ADMIN" : u.grade || "-",
          unit: u.unit || "-",
          category: "AUTH",
          action: "Akun Terdaftar",
          detail: `Akun ${u.role === "admin" ? "Administrator" : `Pegawai (${u.grade} • ${u.unit})`} — Status: ${u.is_active ? "Aktif" : "Menunggu Verifikasi"}`,
          device: "Database User",
          source: "archive"
        });
      });

      items.sort((a, b) => b.tsMs - a.tsMs);
      return items;
    }

    function formatRelativeTime(iso) {
      const diffSec = Math.max(0, Math.floor((Date.now() - (new Date(iso).getTime() || Date.now())) / 1000));
      if (diffSec < 60) return "Baru saja";
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)} mnt lalu`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam lalu`;
      const days = Math.floor(diffSec / 86400);
      if (days < 30) return `${days} hari lalu`;
      return `${Math.floor(days / 30)} bln lalu`;
    }

    const escHtml = (s) =>
      String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    function draw() {
      const filteredUsers = users.filter((u) => {
        const q = searchQ.toLowerCase();
        const matchQ = !q || u.nip.toLowerCase().includes(q) || u.full_name.toLowerCase().includes(q) || u.unit.toLowerCase().includes(q);
        const matchG =
          gradeFilter === "Semua"
            ? true
            : gradeFilter === "ADMIN"
            ? u.role === "admin"
            : u.role !== "admin" && u.grade === gradeFilter;
        return matchQ && matchG;
      });

      const filteredResults = results.filter((r) => gradeFilter === "Semua" || r.grade === gradeFilter);
      const filteredMedia = mediaList.filter((m) => gradeFilter === "Semua" || m.grade === gradeFilter);
      const allLogs = buildUnifiedActivityLogs();

      const nowMs = Date.now();
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      const todayMs = startOfToday.getTime();

      const distinctLogUsersMap = new Map();
      allLogs.forEach((l) => {
        if (l.nip && l.nip !== "-" && !distinctLogUsersMap.has(l.nip)) {
          distinctLogUsersMap.set(l.nip, l.name || l.nip);
        }
      });
      const distinctLogUsers = Array.from(distinctLogUsersMap.entries()).sort((a, b) => a[1].localeCompare(b[1]));

      const filteredLogs = allLogs.filter((l) => {
        if (logUserFilter !== "Semua" && l.nip !== logUserFilter) return false;
        if (logCatFilter !== "Semua" && l.category !== logCatFilter) return false;
        if (logRangeFilter === "today" && l.tsMs < todayMs) return false;
        if (logRangeFilter === "7d" && l.tsMs < nowMs - 7 * 86400000) return false;
        if (logRangeFilter === "30d" && l.tsMs < nowMs - 30 * 86400000) return false;
        if (logSearchQ.trim()) {
          const q = logSearchQ.trim().toLowerCase();
          const hay = `${l.nip} ${l.name} ${l.grade} ${l.unit} ${l.category} ${l.action} ${l.detail} ${l.device}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const todayCount = allLogs.filter((l) => l.tsMs >= todayMs).length;
      const authAndExamCount = allLogs.filter((l) => l.category === "AUTH" || l.category === "ASSESSMENT").length;
      const catMeta = {
        AUTH: { label: "🔐 Akun & Login", cls: "auth" },
        ASSESSMENT: { label: "🎯 Simulasi & Ujian", cls: "assessment" },
        LEARNING: { label: "📚 Materi & Playbook", cls: "learning" },
        MEDIA: { label: "🎥 Rekaman Media", cls: "media" },
        ADMIN: { label: "🛡️ Aksi Admin", cls: "admin" }
      };

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge amber">Panel Administrator SDM</span>
              <h2 style="font-size:22px;color:var(--primary);">Kelola Data User Pegawai, History Log &amp; Rekap Asesmen</h2>
              <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">Akun Administrator khusus untuk pengelolaan user pegawai, verifikasi akun, pemantauan rekap hasil, audit history log seluruh aktivitas user, review rekaman media, serta konfigurasi AI Engine.</p>
            </div>
          </div>

          <div class="potrai-tabs">
            <button class="potrai-tab ${adminTab === "users" ? "active" : ""}" data-atab="users">Data User Pegawai (${users.length})</button>
            <button class="potrai-tab ${adminTab === "results" ? "active" : ""}" data-atab="results">Rekap Hasil Asesmen (${results.length})</button>
            <button class="potrai-tab ${adminTab === "media" ? "active" : ""}" data-atab="media" style="display:inline-flex;align-items:center;gap:6px;">${ic("video", 15)} Rekaman Video &amp; Suara (${mediaList.length})</button>
            <button class="potrai-tab ${adminTab === "logs" ? "active" : ""}" data-atab="logs" style="display:inline-flex;align-items:center;gap:6px;">${ic("clock", 15)} History Log (${allLogs.length})</button>
            <button class="potrai-tab ${adminTab === "ai" ? "active" : ""}" data-atab="ai" style="display:inline-flex;align-items:center;gap:6px;">${ic("brain", 15)} Pengaturan AI Engine</button>
          </div>

          ${statusMsg ? `<div class="feedback-box info" style="margin-top:0;margin-bottom:14px;">${statusMsg}</div>` : ""}

          ${
            adminTab === "users"
              ? `
            <div class="memo-box" style="border-left-color:var(--emerald);background:#f0fdf4;">
              <h4>Tambah Akun Pegawai / Admin Baru</h4>
              <div class="grid-3" style="gap:10px;margin-top:10px;">
                <input type="text" id="newNip" class="select-input" style="min-width:0;" placeholder="NIP / Username *" />
                <input type="text" id="newName" class="select-input" style="min-width:0;" placeholder="Nama Lengkap *" />
                <input type="password" id="newPw" class="select-input" style="min-width:0;" placeholder="Password awal *" />
                <select id="newGrade" class="select-input" style="min-width:0;">
                  <option value="BOD-3">BOD-3 (Grade 15–16)</option>
                  <option value="BOD-4" selected>BOD-4 (Grade 12–14)</option>
                  <option value="BOD-5">BOD-5 (Grade 8–11)</option>
                </select>
                <select id="newUnit" class="select-input" style="min-width:0;">
                  ${renderUnitOptions("Underwriting", false)}
                </select>
                <select id="newRole" class="select-input" style="min-width:0;">
                  <option value="pegawai" selected>Role: Pegawai</option>
                  <option value="admin">Role: Admin</option>
                </select>
              </div>
              <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <label id="newAllGradesWrap" style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;">
                  <input type="checkbox" id="newAllGrades" /> Izinkan akses semua grade (BOD-3, BOD-4, BOD-5)
                </label>
                <span id="newAdminNote" style="display:none;font-size:12.5px;color:#92400e;font-weight:600;">
                  🛡️ Akun Admin tidak memiliki grade dan hanya berfungsi mengelola user.
                </span>
                <button class="btn btn-emerald btn-sm" id="btnAddUser">+ Tambah User</button>
              </div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
              <input type="text" id="adminSearch" class="select-input" style="flex:1;" placeholder="Cari NIP, nama, atau unit..." value="${searchQ}" />
              <select id="adminGradeFilter" class="select-input" style="min-width:160px;">
                <option value="Semua" ${gradeFilter === "Semua" ? "selected" : ""}>Semua Grade</option>
                <option value="ADMIN" ${gradeFilter === "ADMIN" ? "selected" : ""}>Admin</option>
                <option value="BOD-3" ${gradeFilter === "BOD-3" ? "selected" : ""}>BOD-3</option>
                <option value="BOD-4" ${gradeFilter === "BOD-4" ? "selected" : ""}>BOD-4</option>
                <option value="BOD-5" ${gradeFilter === "BOD-5" ? "selected" : ""}>BOD-5</option>
              </select>
            </div>

            <div style="overflow-x:auto;">
              <table class="data-table">
                <thead>
                  <tr><th>NIP</th><th>Nama Lengkap</th><th>Grade</th><th>Semua Grade</th><th>Unit</th><th>Role</th><th>Status</th><th>Aksi</th></tr>
                </thead>
                <tbody>
                  ${filteredUsers
                    .map((u) =>
                      editingId === u.id
                        ? `
                    <tr>
                      <td><strong>${u.nip}</strong></td>
                      <td><input type="text" id="editName" class="select-input" style="min-width:140px;padding:4px 8px;" value="${u.full_name}" /></td>
                      <td>
                        <select id="editGrade" class="select-input" style="min-width:95px;padding:4px 6px;${u.role === "admin" ? "display:none;" : ""}">
                          <option value="BOD-3" ${u.grade === "BOD-3" ? "selected" : ""}>BOD-3</option>
                          <option value="BOD-4" ${u.grade === "BOD-4" ? "selected" : ""}>BOD-4</option>
                          <option value="BOD-5" ${u.grade === "BOD-5" ? "selected" : ""}>BOD-5</option>
                        </select>
                        <span id="editGradeAdminBadge" class="pill pill-amber" style="${u.role === "admin" ? "" : "display:none;"}">Admin</span>
                      </td>
                      <td style="text-align:center;">
                        <input type="checkbox" id="editAllGrades" ${u.allow_all_grades ? "checked" : ""} title="Izinkan semua grade" style="${u.role === "admin" ? "display:none;" : ""}" />
                        <span id="editAllGradesAdminDash" style="color:var(--text-muted);${u.role === "admin" ? "" : "display:none;"}">—</span>
                      </td>
                      <td>
                        <select id="editUnit" class="select-input" style="min-width:140px;padding:4px 6px;">
                          ${renderUnitOptions(u.unit, false)}
                        </select>
                      </td>
                      <td>
                        <select id="editRole" class="select-input" style="min-width:95px;padding:4px 6px;">
                          <option value="pegawai" ${u.role === "pegawai" ? "selected" : ""}>pegawai</option>
                          <option value="admin" ${u.role === "admin" ? "selected" : ""}>admin</option>
                        </select>
                      </td>
                      <td>
                        <select id="editActive" class="select-input" style="min-width:85px;padding:4px 6px;">
                          <option value="true" ${u.is_active ? "selected" : ""}>Aktif</option>
                          <option value="false" ${!u.is_active ? "selected" : ""}>Nonaktif</option>
                        </select>
                      </td>
                      <td style="white-space:nowrap;">
                        <button class="btn btn-emerald btn-sm" data-save-user="${u.id}">Simpan</button>
                        <button class="btn btn-outline-dark btn-sm" id="btnCancelEdit">Batal</button>
                      </td>
                    </tr>
                  `
                        : `
                    <tr>
                      <td><strong>${u.nip}</strong></td>
                      <td>${u.full_name}</td>
                      <td>${u.role === "admin" ? `<span class="pill pill-amber">Admin</span>` : u.grade}</td>
                      <td style="text-align:center;">${
                        u.role === "admin"
                          ? `<span style="color:var(--text-muted);">— (Non-Asesi)</span>`
                          : u.allow_all_grades
                          ? `<span class="pill pill-green">✓ Ya</span>`
                          : `<span style="color:var(--text-muted);">Hanya ${u.grade}</span>`
                      }</td>
                      <td>${u.unit}</td>
                      <td><span class="pill ${u.role === "admin" ? "pill-amber" : "pill-green"}">${u.role}</span></td>
                      <td>${u.is_active ? `<span class="pill pill-green">Aktif</span>` : `<span class="pill pill-red">Menunggu Verifikasi</span>`}</td>
                      <td style="white-space:nowrap;">
                        ${!u.is_active ? `<button class="btn btn-emerald btn-sm" data-verify-user="${u.id}" data-nip="${u.nip}">✓ Verifikasi</button>` : ""}
                        <button class="btn btn-outline-dark btn-sm" data-edit-user="${u.id}">Edit</button>
                        <button class="btn btn-outline-dark btn-sm" data-reset-pw="${u.id}" data-nip="${u.nip}">Reset PW</button>
                        ${u.nip !== state.currentUser.nip ? `<button class="btn btn-danger btn-sm" data-del-user="${u.id}" data-nip="${u.nip}">Hapus</button>` : ""}
                      </td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
              : adminTab === "results"
              ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:10px;">
              <select id="adminGradeFilter" class="select-input" style="min-width:160px;">
                <option value="Semua" ${gradeFilter === "Semua" ? "selected" : ""}>Semua Grade</option>
                <option value="BOD-3" ${gradeFilter === "BOD-3" ? "selected" : ""}>BOD-3</option>
                <option value="BOD-4" ${gradeFilter === "BOD-4" ? "selected" : ""}>BOD-4</option>
                <option value="BOD-5" ${gradeFilter === "BOD-5" ? "selected" : ""}>BOD-5</option>
              </select>
              <button class="btn btn-primary btn-sm" id="btnExportCsv">Export CSV Rekap</button>
            </div>
            <div style="overflow-x:auto;">
              <table class="data-table">
                <thead>
                  <tr><th>Waktu</th><th>NIP</th><th>Nama</th><th>Grade</th><th>Unit</th><th>Skor</th><th>Status</th></tr>
                </thead>
                <tbody>
                  ${filteredResults
                    .map(
                      (r) => `
                    <tr>
                      <td>${new Date(r.created_at).toLocaleString("id-ID")}</td>
                      <td>${r.participant_nip}</td>
                      <td>${r.participant_name}</td>
                      <td><strong>${r.grade}</strong></td>
                      <td>${r.unit}</td>
                      <td><strong>${r.score}/100</strong></td>
                      <td>${r.status}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
              : adminTab === "logs"
              ? `
            <div class="admin-log-kpis">
              <div class="admin-log-kpi kpi-indigo">
                <div class="kpi-label">Total Aktivitas Tercatat</div>
                <div class="kpi-val">${allLogs.length}</div>
                <div class="kpi-sub">Tersaring saat ini: ${filteredLogs.length} log</div>
              </div>
              <div class="admin-log-kpi kpi-cyan">
                <div class="kpi-label">User Aktif Unik</div>
                <div class="kpi-val">${distinctLogUsers.length}</div>
                <div class="kpi-sub">Pegawai &amp; Admin tercatat</div>
              </div>
              <div class="admin-log-kpi kpi-emerald">
                <div class="kpi-label">Aktivitas Hari Ini</div>
                <div class="kpi-val">${todayCount}</div>
                <div class="kpi-sub">Update real-time ke server</div>
              </div>
              <div class="admin-log-kpi kpi-rose">
                <div class="kpi-label">Login &amp; Sesi Asesmen</div>
                <div class="kpi-val">${authAndExamCount}</div>
                <div class="kpi-sub">Audit jejak masuk &amp; ujian</div>
              </div>
            </div>

            <div class="admin-log-toolbar">
              <input type="text" id="logSearchInput" class="select-input" style="flex:1;min-width:210px;" placeholder="Cari NIP, nama user, aktivitas, atau detail..." value="${escHtml(logSearchQ)}" />
              <select id="logUserSelect" class="select-input" style="min-width:190px;">
                <option value="Semua" ${logUserFilter === "Semua" ? "selected" : ""}>Semua User (${distinctLogUsers.length})</option>
                ${distinctLogUsers
                  .map(([uNip, uName]) => `<option value="${escHtml(uNip)}" ${logUserFilter === uNip ? "selected" : ""}>${escHtml(uName)} (${escHtml(uNip)})</option>`)
                  .join("")}
              </select>
              <select id="logCatSelect" class="select-input" style="min-width:170px;">
                <option value="Semua" ${logCatFilter === "Semua" ? "selected" : ""}>Semua Kategori</option>
                <option value="AUTH" ${logCatFilter === "AUTH" ? "selected" : ""}>🔐 Akun &amp; Login</option>
                <option value="ASSESSMENT" ${logCatFilter === "ASSESSMENT" ? "selected" : ""}>🎯 Simulasi &amp; Ujian</option>
                <option value="LEARNING" ${logCatFilter === "LEARNING" ? "selected" : ""}>📚 Materi &amp; Playbook</option>
                <option value="MEDIA" ${logCatFilter === "MEDIA" ? "selected" : ""}>🎥 Rekaman Media</option>
                <option value="ADMIN" ${logCatFilter === "ADMIN" ? "selected" : ""}>🛡️ Aksi Admin</option>
              </select>
              <select id="logRangeSelect" class="select-input" style="min-width:140px;">
                <option value="all" ${logRangeFilter === "all" ? "selected" : ""}>Semua Waktu</option>
                <option value="today" ${logRangeFilter === "today" ? "selected" : ""}>Hari Ini</option>
                <option value="7d" ${logRangeFilter === "7d" ? "selected" : ""}>7 Hari Terakhir</option>
                <option value="30d" ${logRangeFilter === "30d" ? "selected" : ""}>30 Hari Terakhir</option>
              </select>
              <button type="button" class="btn btn-outline-dark btn-sm" id="btnRefreshLogs" style="height:40px;">🔄 Refresh</button>
              <button type="button" class="btn btn-primary btn-sm" id="btnExportLogsCsv" style="height:40px;">⬇ Export CSV Log</button>
            </div>

            ${
              filteredLogs.length === 0
                ? `<div class="memo-box"><p>Tidak ada catatan aktivitas yang sesuai dengan filter saat ini.</p></div>`
                : `
              <div style="overflow-x:auto;">
                <table class="data-table admin-log-table">
                  <thead>
                    <tr>
                      <th style="width:155px;">Waktu</th>
                      <th style="width:205px;">User</th>
                      <th style="width:150px;">Kategori</th>
                      <th style="width:190px;">Aktivitas</th>
                      <th>Detail &amp; Keterangan</th>
                      <th style="width:125px;">Perangkat</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredLogs
                      .slice(0, logVisibleLimit)
                      .map((l) => {
                        const cm = catMeta[l.category] || { label: `• ${l.category}`, cls: "system" };
                        const dtStr = l.created_at ? new Date(l.created_at).toLocaleString("id-ID") : "-";
                        return `
                      <tr>
                        <td style="white-space:nowrap;">
                          <div style="font-weight:700;font-size:12px;color:#0f172a;">${escHtml(dtStr)}</div>
                          <div style="font-size:11px;color:#64748b;">${escHtml(formatRelativeTime(l.created_at))}</div>
                        </td>
                        <td>
                          <div style="font-weight:800;font-size:12.5px;color:var(--primary);">${escHtml(l.name)}</div>
                          <div style="font-size:11px;color:#64748b;">NIP: <strong>${escHtml(l.nip)}</strong> • ${l.role === "admin" ? `<span style="color:#b45309;font-weight:700;">ADMIN</span>` : escHtml(l.grade)}</div>
                        </td>
                        <td><span class="log-cat-pill ${cm.cls}">${cm.label}</span></td>
                        <td style="font-weight:700;font-size:12.5px;color:#1e293b;">${escHtml(l.action)}</td>
                        <td style="font-size:12.5px;color:#334155;line-height:1.45;">${escHtml(l.detail)}</td>
                        <td style="font-size:11.5px;color:#64748b;white-space:nowrap;">${escHtml(l.device)}</td>
                      </tr>
                    `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
              ${
                filteredLogs.length > logVisibleLimit
                  ? `<div style="text-align:center;margin-top:14px;">
                       <button type="button" class="btn btn-outline-dark btn-sm" id="btnLoadMoreLogs">Tampilkan Lebih Banyak (${filteredLogs.length - logVisibleLimit} tersisa)</button>
                     </div>`
                  : ""
              }
            `
            }
          `
              : adminTab === "ai"
              ? `
            <div id="adminAiPanelMount"></div>
          `
              : `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
              <select id="adminGradeFilter" class="select-input" style="min-width:160px;">
                <option value="Semua" ${gradeFilter === "Semua" ? "selected" : ""}>Semua Grade</option>
                <option value="BOD-3" ${gradeFilter === "BOD-3" ? "selected" : ""}>BOD-3</option>
                <option value="BOD-4" ${gradeFilter === "BOD-4" ? "selected" : ""}>BOD-4</option>
                <option value="BOD-5" ${gradeFilter === "BOD-5" ? "selected" : ""}>BOD-5</option>
              </select>
              <span style="font-size:12.5px;color:var(--text-muted);">Menampilkan rekaman video presentasi &amp; suara telepon peserta beserta analisis AI &amp; transkrip.</span>
            </div>
            ${
              filteredMedia.length === 0
                ? `<div class="memo-box"><p>Belum ada rekaman video atau suara yang tersimpan di server.</p></div>`
                : `<div style="display:flex;flex-direction:column;gap:14px;">
                    ${filteredMedia
                      .map((m) => {
                        const d = m.details || {};
                        const ai = d.aiMetrics || {};
                        return `
                          <div class="memo-box" style="background:#fff;border-left-color:var(--primary-light);">
                            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                              <div>
                                <span class="grade-badge">${m.grade} • ${d.mediaType === "video" ? "🎥 VIDEO" : "🎙️ AUDIO"}</span>
                                <h4 style="margin-top:4px;">${m.participant_name} (NIP: ${m.participant_nip}) — ${d.activity || "Rekaman Asesmen"}</h4>
                                <div style="font-size:12px;color:var(--text-muted);">${new Date(m.created_at).toLocaleString("id-ID")} • Durasi: ${d.durationSec || 0} detik</div>
                              </div>
                              ${d.mediaUrl ? `<a class="btn btn-outline-dark btn-sm" href="${d.mediaUrl}" target="_blank" download>⬇ Unduh File</a>` : ""}
                            </div>

                            ${
                              d.mediaUrl
                                ? d.mediaType === "video"
                                  ? `<video controls src="${d.mediaUrl}" style="width:100%;max-width:480px;border-radius:10px;border:1px solid var(--border);margin-bottom:10px;"></video>`
                                  : `<audio controls src="${d.mediaUrl}" style="width:100%;max-width:480px;margin-bottom:10px;"></audio>`
                                : `<div style="font-size:12.5px;color:#b45309;margin-bottom:8px;">⚠ File media belum terunggah ke Cloud Storage (hanya transkrip &amp; metrik AI yang tercatat).</div>`
                            }

                            <div class="tag-row" style="margin-bottom:8px;">
                              ${ai.eyeContactPct !== null && ai.eyeContactPct !== undefined ? `<span class="tag">👁️ Kontak Mata: ${ai.eyeContactPct}%</span>` : ""}
                              ${ai.confidentPct !== null && ai.confidentPct !== undefined ? `<span class="tag">😊 Ekspresi: ${ai.dominantExpr || "-"} (${ai.confidentPct}%)</span>` : ""}
                              ${ai.stabilityLabel && ai.stabilityLabel !== "Tidak terukur" ? `<span class="tag">🧍 Postur: ${ai.stabilityLabel}</span>` : ""}
                              ${ai.wpmLabel ? `<span class="tag">⏱️ Tempo: ${ai.wpmLabel}</span>` : ""}
                              ${ai.pickupDelaySec ? `<span class="tag">📞 Diangkat dalam: ${ai.pickupDelaySec} dtk</span>` : ""}
                            </div>

                            ${
                              d.transcript
                                ? `<div style="background:#f8fafc;border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:12.5px;">
                                     <strong>Transkrip Ucapan:</strong>
                                     <p style="margin-top:4px;white-space:pre-wrap;">${d.transcript}</p>
                                   </div>`
                                : ""
                            }
                          </div>
                        `;
                      })
                      .join("")}
                   </div>`
            }
          `
          }
        </div>
      `;

      document.querySelectorAll("[data-atab]").forEach((b) => {
        b.addEventListener("click", () => {
          adminTab = b.getAttribute("data-atab");
          statusMsg = "";
          draw();
        });
      });

      const gf = document.getElementById("adminGradeFilter");
      if (gf) {
        gf.addEventListener("change", (e) => {
          gradeFilter = e.target.value;
          draw();
        });
      }

      if (adminTab === "users") {
        document.getElementById("adminSearch").addEventListener("input", (e) => {
          searchQ = e.target.value;
          draw();
        });

        const newRoleEl = document.getElementById("newRole");
        const newGradeEl = document.getElementById("newGrade");
        const newAllGradesWrap = document.getElementById("newAllGradesWrap");
        const newAdminNote = document.getElementById("newAdminNote");
        if (newRoleEl && newGradeEl) {
          const syncNewRoleUi = () => {
            const isAdm = newRoleEl.value === "admin";
            newGradeEl.disabled = isAdm;
            newGradeEl.style.opacity = isAdm ? "0.45" : "1";
            if (newAllGradesWrap) newAllGradesWrap.style.display = isAdm ? "none" : "flex";
            if (newAdminNote) newAdminNote.style.display = isAdm ? "inline" : "none";
          };
          newRoleEl.addEventListener("change", syncNewRoleUi);
          syncNewRoleUi();
        }

        document.getElementById("btnAddUser").addEventListener("click", async () => {
          const nip = document.getElementById("newNip").value.trim();
          const full_name = document.getElementById("newName").value.trim();
          const password = document.getElementById("newPw").value;
          const role = document.getElementById("newRole").value;
          const grade = role === "admin" ? "BOD-3" : document.getElementById("newGrade").value;
          const unit = document.getElementById("newUnit").value;
          const allow_all_grades = role === "admin" ? false : document.getElementById("newAllGrades").checked;
          if (!nip || !full_name || password.length < 6) {
            statusMsg = "NIP, Nama Lengkap, dan Password (min. 6 karakter) wajib diisi.";
            draw();
            return;
          }
          const res = await window.SupabaseService.createUser({ nip, full_name, password, role, grade, unit, is_active: true, allow_all_grades });
          if (res.ok) {
            trackActivity("ADMIN", "Admin: Tambah User", `Menambahkan akun ${full_name} (NIP: ${nip}, Role: ${role}, Grade: ${grade}, Unit: ${unit}).`);
          }
          statusMsg = res.ok ? `✓ User ${nip} (${full_name}) berhasil ditambahkan.` : `✕ Gagal: ${res.reason}`;
          await loadData();
        });

        document.querySelectorAll("[data-verify-user]").forEach((b) => {
          b.addEventListener("click", async () => {
            const id = b.getAttribute("data-verify-user");
            const nip = b.getAttribute("data-nip");
            const res = await window.SupabaseService.updateUser(id, { is_active: true });
            if (res.ok) {
              trackActivity("ADMIN", "Admin: Verifikasi User", `Memverifikasi & mengaktifkan akun NIP ${nip}.`);
            }
            statusMsg = res.ok ? `✓ Akun ${nip} berhasil diverifikasi & diaktifkan.` : `✕ Gagal verifikasi: ${res.reason}`;
            await loadData();
          });
        });

        document.querySelectorAll("[data-edit-user]").forEach((b) => {
          b.addEventListener("click", () => {
            editingId = b.getAttribute("data-edit-user");
            draw();
          });
        });

        const btnCancel = document.getElementById("btnCancelEdit");
        if (btnCancel) {
          btnCancel.addEventListener("click", () => {
            editingId = null;
            draw();
          });
        }

        const editRoleEl = document.getElementById("editRole");
        if (editRoleEl) {
          editRoleEl.addEventListener("change", () => {
            const isAdm = editRoleEl.value === "admin";
            const eg = document.getElementById("editGrade");
            const egb = document.getElementById("editGradeAdminBadge");
            const eag = document.getElementById("editAllGrades");
            const eagd = document.getElementById("editAllGradesAdminDash");
            if (eg) eg.style.display = isAdm ? "none" : "";
            if (egb) egb.style.display = isAdm ? "" : "none";
            if (eag) eag.style.display = isAdm ? "none" : "";
            if (eagd) eagd.style.display = isAdm ? "" : "none";
          });
        }

        document.querySelectorAll("[data-save-user]").forEach((b) => {
          b.addEventListener("click", async () => {
            const id = b.getAttribute("data-save-user");
            const roleVal = document.getElementById("editRole").value;
            const res = await window.SupabaseService.updateUser(id, {
              full_name: document.getElementById("editName").value.trim(),
              grade: roleVal === "admin" ? "BOD-3" : document.getElementById("editGrade").value,
              allow_all_grades: roleVal === "admin" ? false : document.getElementById("editAllGrades").checked,
              unit: document.getElementById("editUnit").value.trim(),
              role: roleVal,
              is_active: document.getElementById("editActive").value === "true"
            });
            if (res.ok) {
              const targetU = users.find((x) => String(x.id) === String(id));
              trackActivity("ADMIN", "Admin: Edit User", `Memperbarui profil user ${targetU ? `${targetU.full_name} (${targetU.nip})` : id} — Role: ${roleVal}.`);
            }
            editingId = null;
            statusMsg = res.ok ? "✓ Data pegawai berhasil diperbarui." : `✕ Gagal update: ${res.reason}`;
            await loadData();
          });
        });

        document.querySelectorAll("[data-reset-pw]").forEach((b) => {
          b.addEventListener("click", async () => {
            const id = b.getAttribute("data-reset-pw");
            const nip = b.getAttribute("data-nip");
            const newPw = await window.SimetaDialog.prompt({
              variant: "primary",
              icon: "key",
              badge: "RESET PASSWORD",
              title: `Reset Password Pegawai`,
              message: `Masukkan password baru untuk akun dengan NIP ${nip} (minimal 6 karakter).`,
              inputType: "password",
              placeholder: "Minimal 6 karakter...",
              minLength: 6,
              minLengthMsg: "Password baru harus minimal 6 karakter.",
              cancelText: "Batal",
              confirmText: "Simpan Password"
            });
            if (!newPw || newPw.length < 6) return;
            const res = await window.SupabaseService.updateUser(id, { password: newPw });
            if (res.ok) {
              trackActivity("ADMIN", "Admin: Reset Password", `Mereset password untuk akun NIP ${nip}.`);
            }
            statusMsg = res.ok ? `✓ Password ${nip} berhasil direset.` : `✕ Gagal reset: ${res.reason}`;
            draw();
          });
        });

        document.querySelectorAll("[data-del-user]").forEach((b) => {
          b.addEventListener("click", async () => {
            const id = b.getAttribute("data-del-user");
            const nip = b.getAttribute("data-nip");
            const ok = await window.SimetaDialog.confirm({
              variant: "danger",
              icon: "trash",
              badge: "HAPUS PEGAWAI",
              title: `Hapus Permanen User ${nip}?`,
              message: `Akun pegawai dengan NIP ${nip} akan dihapus secara permanen dari sistem.`,
              callout: {
                type: "danger",
                text: "Tindakan ini tidak dapat dibatalkan. Pastikan NIP yang dipilih sudah benar."
              },
              cancelText: "Batal",
              confirmText: "Hapus Permanen"
            });
            if (!ok) return;
            const res = await window.SupabaseService.deleteUser(id);
            if (res.ok) {
              trackActivity("ADMIN", "Admin: Hapus User", `Menghapus permanen akun NIP ${nip}.`);
            }
            statusMsg = res.ok ? `✓ User ${nip} berhasil dihapus.` : `✕ Gagal hapus: ${res.reason}`;
            await loadData();
          });
        });
      } else if (adminTab === "results") {
        const btnExp = document.getElementById("btnExportCsv");
        if (btnExp) {
          btnExp.addEventListener("click", () => {
            trackActivity("ADMIN", "Admin: Export CSV Rekap", `Mengunduh CSV Rekap Hasil Asesmen (${filteredResults.length} baris).`);
            const header = "Waktu,NIP,Nama,Grade,Unit,Skor,Status\n";
            const rows = filteredResults
              .map((r) => `"${new Date(r.created_at).toLocaleString("id-ID")}","${r.participant_nip}","${r.participant_name}","${r.grade}","${r.unit}",${r.score},"${r.status}"`)
              .join("\n");
            const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `rekap-asesmen-${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
          });
        }
      } else if (adminTab === "logs") {
        const sInp = document.getElementById("logSearchInput");
        if (sInp) {
          sInp.addEventListener("input", (e) => {
            logSearchQ = e.target.value;
            logVisibleLimit = 60;
            draw();
            const restored = document.getElementById("logSearchInput");
            if (restored) {
              restored.focus();
              restored.setSelectionRange(restored.value.length, restored.value.length);
            }
          });
        }
        const uSel = document.getElementById("logUserSelect");
        if (uSel) {
          uSel.addEventListener("change", (e) => {
            logUserFilter = e.target.value;
            logVisibleLimit = 60;
            draw();
          });
        }
        const cSel = document.getElementById("logCatSelect");
        if (cSel) {
          cSel.addEventListener("change", (e) => {
            logCatFilter = e.target.value;
            logVisibleLimit = 60;
            draw();
          });
        }
        const rSel = document.getElementById("logRangeSelect");
        if (rSel) {
          rSel.addEventListener("change", (e) => {
            logRangeFilter = e.target.value;
            logVisibleLimit = 60;
            draw();
          });
        }
        const btnRef = document.getElementById("btnRefreshLogs");
        if (btnRef) {
          btnRef.addEventListener("click", async () => {
            btnRef.disabled = true;
            btnRef.textContent = "⏳ Memuat...";
            await loadData();
          });
        }
        const btnMore = document.getElementById("btnLoadMoreLogs");
        if (btnMore) {
          btnMore.addEventListener("click", () => {
            logVisibleLimit += 60;
            draw();
          });
        }
        const btnExpLogs = document.getElementById("btnExportLogsCsv");
        if (btnExpLogs) {
          btnExpLogs.addEventListener("click", () => {
            const escCsv = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
            const header = "Waktu,NIP,Nama,Role,Grade,Unit,Kategori,Aktivitas,Detail,Perangkat\n";
            const rows = filteredLogs
              .map((l) =>
                [
                  l.created_at ? new Date(l.created_at).toLocaleString("id-ID") : "-",
                  l.nip,
                  l.name,
                  l.role,
                  l.grade,
                  l.unit,
                  l.category,
                  l.action,
                  l.detail,
                  l.device
                ]
                  .map(escCsv)
                  .join(",")
              )
              .join("\n");
            const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `simeta-history-log-${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
            trackActivity("ADMIN", "Admin: Export History Log", `Mengunduh audit trail CSV (${filteredLogs.length} catatan aktivitas).`);
          });
        }
      } else if (adminTab === "ai") {
        const aiMount = document.getElementById("adminAiPanelMount");
        if (aiMount && window.SimetaAI && typeof window.SimetaAI.renderAdminAiSettingsPanel === "function") {
          window.SimetaAI.renderAdminAiSettingsPanel(aiMount, {
            adminUser: state.currentUser,
            onSaved: (cfg) => {
              trackActivity(
                "ADMIN",
                "Admin: Update AI Engine",
                `Provider: ${cfg && cfg.provider ? cfg.provider : "-"} | Model: ${cfg && cfg.model ? cfg.model : "-"} | Kalibrasi: ${cfg && cfg.strictness ? cfg.strictness : "-"}.`
              );
              updateTopbarSession();
            }
          });
        }
      }
    }

    await loadData();
  }

  btnHome.addEventListener("click", renderHome);
  btnResetHome.addEventListener("click", renderHome);
  btnHistory.addEventListener("click", () => {
    trackActivity("LEARNING", "Buka Riwayat Skor", "Melihat halaman Riwayat Skor & Feedback Simulasi.");
    renderHistory();
  });
  btnAdmin.addEventListener("click", () => renderAdminPanel("users"));
  btnLogout.addEventListener("click", () => {
    if (state.currentUser) {
      trackActivity("AUTH", "Logout", "Keluar dari sesi portal SIMETA.");
    }
    localStorage.removeItem("askrindo_session_v1");
    if (window.SimetaAI && typeof window.SimetaAI.clearAdminAuthHash === "function") {
      window.SimetaAI.clearAdminAuthHash();
    }
    state.currentUser = null;
    renderLogin();
  });

  const btnAiHub = document.getElementById("btnAiHub");
  if (btnAiHub) {
    btnAiHub.addEventListener("click", () => {
      if (state.currentUser && state.currentUser.role === "admin") {
        renderAdminPanel("ai");
      } else if (window.SimetaAI) {
        window.SimetaAI.openAiControlCenter();
      }
    });
  }
  if (window.SimetaAI) {
    if (typeof window.SimetaAI.syncServerConfig === "function") {
      window.SimetaAI.syncServerConfig().then(() => updateTopbarSession());
    }
    if (typeof window.SimetaAI.updateTopbarAiBadge === "function") {
      window.SimetaAI.updateTopbarAiBadge();
    }
  }

  initSupabaseStatus();
  updateTopbarSession();
  if (state.currentUser) {
    if (state.currentUser.role === "admin") renderAdminPanel();
    else renderHome();
  } else {
    renderLogin();
  }
})();
