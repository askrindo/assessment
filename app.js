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
    brain: `<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>`,
    user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    lock: `<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
    eye: `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
    eyeOff: `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>`,
    shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
    play: `<polygon points="6 3 20 12 6 21 6 3"/>`,
    book: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>`,
    award: `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>`,
    activity: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`,
    zap: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
    checkCircle: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
    arrowRight: `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`
  };
  function ic(name, size = 18) {
    return `<svg class="lucide-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LUCIDE_PATHS[name] || ""}</svg>`;
  }

  const UNIT_OPTIONS = [
    { value: "Umum (Perusahaan Simulasi)", label: "Standar Virtual Office — Perusahaan Fiktif (Non-Asuransi)" },
    { value: "Branch Manager", label: "Branch Manager" },
    { value: "Technical Head", label: "Technical Head (Underwriting & Klaim)" },
    { value: "Underwriting", label: "Underwriting" },
    { value: "Klaim", label: "Klaim" },
    { value: "Subrogasi", label: "Subrogasi" },
    { value: "Keuangan", label: "Keuangan" },
    { value: "Bisnis & Pemasaran", label: "Bisnis & Pemasaran" },
    { value: "Manajemen Risiko", label: "Manajemen Risiko" }
  ];

  function renderUnitOptions(selectedVal, includeAll = false, excludeSimCorp = false) {
    const allOpt = includeAll
      ? `<option value="Semua" ${selectedVal === "Semua" ? "selected" : ""}>In General — Semua Bidang (Campuran)</option>`
      : "";
    const list = excludeSimCorp ? UNIT_OPTIONS.filter((u) => u.value !== "Umum (Perusahaan Simulasi)") : UNIT_OPTIONS;
    const opts = list
      .map((u) => `<option value="${u.value}" ${selectedVal === u.value ? "selected" : ""}>${u.label}</option>`)
      .join("");
    const tailAll = !includeAll
      ? `<option value="Semua" ${selectedVal === "Semua" ? "selected" : ""}>Semua Bidang / Umum</option>`
      : "";
    return allOpt + opts + tailAll;
  }

  function isBod5OnlyUser(u = state.currentUser) {
    return Boolean(u && u.role !== "admin" && !u.allow_all_grades && u.grade === "BOD-5");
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
    unitFilter: "Umum (Perusahaan Simulasi)",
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
    state.unitFilter = isBod5OnlyUser(state.currentUser)
      ? state.currentUser.unit && state.currentUser.unit !== "Umum (Perusahaan Simulasi)"
        ? state.currentUser.unit
        : "Semua"
      : "Umum (Perusahaan Simulasi)";
    state.participantName = state.currentUser.full_name || "";
    state.participantNip = state.currentUser.nip || "";
  }

  function getInitials(name) {
    const parts = String(name || "U").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return String(parts[0] || "U").slice(0, 2).toUpperCase();
  }

  let activeNavKey = "home";
  let cachedAdminBadges = { pendingUsers: 0, totalLogs: 0, totalResults: 0, totalMedia: 0, totalUsers: 0 };

  function renderSidebarNav(navKey = activeNavKey) {
    activeNavKey = navKey;
    const navEl = document.getElementById("sidebarNav");
    const u = state.currentUser;
    if (!navEl || !u) return;
    const isAdmin = u.role === "admin";
    const isBod5Only = isBod5OnlyUser(u);
    const completedThemesCount = isBod5Only ? 0 : getCompletedThemes().length;

    const groups = isAdmin
      ? [
          {
            title: "Executive Command",
            items: [
              { id: "admin-overview", icon: "dashboard", label: "Executive Overview", badge: "LIVE", badgeCls: "live", run: () => renderAdminPanel("overview") },
              { id: "admin-users", icon: "users", label: "Data User Pegawai", badge: cachedAdminBadges.pendingUsers > 0 ? `${cachedAdminBadges.pendingUsers} Baru` : (cachedAdminBadges.totalUsers || ""), badgeCls: cachedAdminBadges.pendingUsers > 0 ? "warn" : "", run: () => renderAdminPanel("users") },
              { id: "admin-results", icon: "award", label: "Rekap Hasil Asesmen", badge: cachedAdminBadges.totalResults || "", run: () => renderAdminPanel("results") }
            ]
          },
          {
            title: "Monitoring & Audit",
            items: [
              { id: "admin-media", icon: "video", label: "Rekaman Video & Suara", badge: cachedAdminBadges.totalMedia || "", run: () => renderAdminPanel("media") },
              { id: "admin-logs", icon: "activity", label: "History Log Aktivitas", badge: cachedAdminBadges.totalLogs || "", badgeCls: "accent", run: () => renderAdminPanel("logs") }
            ]
          },
          {
            title: "Konfigurasi Sistem",
            items: [
              { id: "admin-ai", icon: "brain", label: "Pengaturan AI Engine", badge: "PRO", badgeCls: "live", run: () => renderAdminPanel("ai") }
            ]
          }
        ]
      : isBod5Only
      ? [
          {
            title: "Workspace Utama",
            items: [
              { id: "home", icon: "dashboard", label: "Dashboard Peserta", run: () => renderHome() },
              { id: "history", icon: "award", label: "Riwayat & Dossier", run: () => { trackActivity("LEARNING", "Buka Riwayat Skor", "Melihat halaman Riwayat Skor & Feedback Simulasi."); renderHistory(); } }
            ]
          },
          {
            title: "Virtual Assessment BOD-5",
            items: [
              { id: "prelobby", icon: "target", label: "Alur Lengkap (6 Tes)", badge: "BOD-5", badgeCls: "live", run: () => startFullAssessment("BOD-5") },
              { id: "casestudy", icon: "file", label: "Studi Kasus Tertulis", run: () => launchMethod("BOD-5", "casestudy") },
              { id: "presentation", icon: "video", label: "Presentasi Video", run: () => launchMethod("BOD-5", "presentation") },
              { id: "cap", icon: "clipboard", label: "Portofolio Karier (PPK)", run: () => launchMethod("BOD-5", "cap") },
              { id: "cognitive", icon: "brain", label: "Kognitif & SIMETA-MV", run: () => launchMethod("BOD-5", "cognitive") }
            ]
          }
        ]
      : [
          {
            title: "Workspace Utama",
            items: [
              { id: "home", icon: "dashboard", label: "Dashboard Peserta", run: () => renderHome() },
              { id: "history", icon: "award", label: "Riwayat & Dossier", badge: completedThemesCount > 0 ? `${completedThemesCount}` : "", run: () => { trackActivity("LEARNING", "Buka Riwayat Skor", "Melihat halaman Riwayat Skor & Feedback Simulasi."); renderHistory(); } }
            ]
          },
          {
            title: "Assessment Suite",
            items: [
              {
                id: "portrai",
                icon: "layers",
                label: "Simulasi Virtual Office",
                badge: "5 Modul",
                badgeCls: "accent",
                run: () => {
                  const targetG = u.grade === "BOD-3" ? "BOD-3" : "BOD-4";
                  state.selectedGrade = targetG;
                  state.fullFlow = false;
                  state.flowResults = {};
                  renderPotrai(targetG);
                }
              },
              {
                id: "prelobby",
                icon: "target",
                label: "Alur Lengkap Asesmen",
                run: () => startFullAssessment(u.grade || "BOD-4")
              },
              {
                id: "aigen",
                icon: "zap",
                label: "Generate Kasus AI",
                badge: "PRO AI",
                badgeCls: "live",
                run: () => {
                  if (!window.SimetaAI) return;
                  const targetG = u.grade === "BOD-3" ? "BOD-3" : "BOD-4";
                  window.SimetaAI.openScenarioGeneratorModal({
                    gradeId: targetG,
                    onLaunchScenario: (gId, customScenario) => {
                      trackActivity("ASSESSMENT", "Generate Skenario AI", `Menciptakan skenario dinamis: ${customScenario.title || "Skenario AI"} (${gId}).`);
                      state.selectedGrade = gId;
                      state.fullFlow = false;
                      state.flowResults = {};
                      renderPotrai(gId, customScenario);
                    }
                  });
                }
              }
            ]
          },
          {
            title: "Panduan & Referensi (BOD-3 & BOD-4)",
            items: [
              {
                id: "amboja",
                icon: "book",
                label: "Profil Perusahaan",
                badge: "4 Kasus",
                run: () => {
                  trackActivity("LEARNING", "Buka Profil Perusahaan", "Membaca katalog Company Overview 4 perusahaan simulasi (40 halaman).");
                  if (window.SimetaOverview) window.SimetaOverview.openModal("overview", "GM of Earth Manufacturing", "amboja");
                }
              }
            ]
          }
        ];

    const flatRunners = {};
    navEl.innerHTML = groups
      .map(
        (g) => `
      <div>
        <div class="ent-nav-group-title">${g.title}</div>
        <div class="ent-nav-list">
          ${g.items
            .map((it) => {
              flatRunners[it.id] = it.run;
              return `
                <button type="button" class="ent-nav-item ${navKey === it.id ? "active" : ""}" data-snav="${it.id}">
                  <span class="ent-nav-ic">${ic(it.icon, 17)}</span>
                  <span class="ent-nav-label">${it.label}</span>
                  ${it.badge ? `<span class="ent-nav-badge ${it.badgeCls || ""}">${it.badge}</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    navEl.querySelectorAll("[data-snav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-snav");
        if (window.SimetaUX) window.SimetaUX.closeMobileSidebar();
        if (flatRunners[id]) flatRunners[id]();
      });
    });

    // Register Command Palette Commands dynamically
    if (window.SimetaUX && typeof window.SimetaUX.registerCommands === "function") {
      const cmdList = [];
      groups.forEach((g) => {
        g.items.forEach((it) => {
          cmdList.push({
            group: g.title,
            title: it.label,
            subtitle: isAdmin ? "Panel Administrator SDM SIMETA" : "Portal Assessment Center SIMETA",
            badge: it.badge || "",
            icon: ic(it.icon, 16),
            run: it.run
          });
        });
      });
      cmdList.push({
        group: "Preferensi Tampilan",
        title: "Ubah Tema Terang / Gelap",
        subtitle: "Beralih antara Corporate Light & Executive Dark Mode",
        badge: "TEMA",
        icon: ic("sliders", 16),
        run: () => window.SimetaUX && window.SimetaUX.toggleTheme()
      });
      window.SimetaUX.registerCommands(() => cmdList);
    }
  }

  function updateTopbarSession() {
    const u = state.currentUser;
    const btnAiHubEl = document.getElementById("btnAiHub");
    const sideAv = document.getElementById("sideUserAvatar");
    const sideName = document.getElementById("sideUserName");
    const sideMeta = document.getElementById("sideUserMeta");

    if (u) {
      const isAdmin = u.role === "admin";
      const initials = getInitials(u.full_name);
      if (sideAv) sideAv.textContent = initials;
      if (sideName) sideName.textContent = u.full_name || u.nip;
      if (sideMeta) sideMeta.textContent = isAdmin ? `Administrator SDM • ${u.nip}` : `${u.grade} • ${u.unit}`;

      if (userSessionBadge) {
        userSessionBadge.style.display = "inline-flex";
        userSessionBadge.title = `${u.full_name} (${isAdmin ? "Administrator SDM" : `${u.grade} • ${u.unit}`})`;
        userSessionBadge.innerHTML = `<span class="mini-av">${initials}</span><span class="chip-name">${u.full_name}</span>`;
      }
      if (btnAiHubEl) btnAiHubEl.style.display = isAdmin ? "inline-flex" : "none";
      renderSidebarNav(activeNavKey);
    } else {
      if (userSessionBadge) userSessionBadge.style.display = "none";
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
        badge.innerHTML = `<span style="width:7px;height:7px;border-radius:99px;background:#10b981;display:inline-block;"></span> Server Cloud`;
        badge.style.background = "rgba(16, 185, 129, 0.12)";
        badge.style.color = "#059669";
        badge.style.border = "1px solid rgba(16, 185, 129, 0.28)";
      } else {
        badge.innerHTML = `<span style="width:7px;height:7px;border-radius:99px;background:#f59e0b;display:inline-block;"></span> Mode Lokal`;
        badge.title = res.reason || "Server database belum siap";
        badge.style.background = "rgba(245, 158, 11, 0.12)";
        badge.style.color = "#d97706";
        badge.style.border = "1px solid rgba(245, 158, 11, 0.3)";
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
      if (el) {
        const m = Math.floor(state.secondsLeft / 60);
        const s = state.secondsLeft % 60;
        el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
        if (state.secondsLeft <= 60) el.classList.add("danger");
        else el.classList.remove("danger");
      }
      try {
        window.dispatchEvent(new CustomEvent("simeta:timer-tick", { detail: { elId, secondsLeft: state.secondsLeft } }));
      } catch (_) {}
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

  function getSavedVoDraftsForUser(nip) {
    const out = [];
    if (!nip) return out;
    const prefix = `simeta_vo_draft_${nip}_`;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith(prefix)) continue;
        const parsed = JSON.parse(localStorage.getItem(k) || "null");
        if (parsed && parsed.savedAt) {
          out.push({ storageKey: k, ...parsed });
        }
      }
      out.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
    } catch (_) {}
    return out;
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

  // Anti-Repeat Question Bank Engine for multi-attempt BOD-5 practice
  const BOD5_SEEN_BANK_KEY = "simeta_bod5_seen_bank_v1";

  function loadBod5SeenStore() {
    const uKey = getActiveUserKey();
    try {
      const all = JSON.parse(localStorage.getItem(BOD5_SEEN_BANK_KEY) || "{}");
      return all && typeof all[uKey] === "object" && all[uKey] ? all[uKey] : {};
    } catch {
      return {};
    }
  }

  function markBod5BankSeen(bucket, ids = []) {
    if (!bucket || !Array.isArray(ids) || !ids.length) return;
    const uKey = getActiveUserKey();
    try {
      const all = JSON.parse(localStorage.getItem(BOD5_SEEN_BANK_KEY) || "{}");
      if (!all[uKey] || typeof all[uKey] !== "object") all[uKey] = {};
      const prev = Array.isArray(all[uKey][bucket]) ? all[uKey][bucket] : [];
      const merged = [...prev];
      ids.forEach((id) => {
        const s = String(id || "");
        if (s && !merged.includes(s)) merged.push(s);
      });
      all[uKey][bucket] = merged;
      localStorage.setItem(BOD5_SEEN_BANK_KEY, JSON.stringify(all));
    } catch {}
  }

  function pickUnseenFromBank(bucket, pool, count, getId = (x) => x.id) {
    const list = Array.isArray(pool) ? [...pool] : [];
    if (list.length <= count) return shuffleArray(list);
    const store = loadBod5SeenStore();
    const seenArr = Array.isArray(store[bucket]) ? store[bucket] : [];
    const seenSet = new Set(seenArr);
    const unseen = shuffleArray(list.filter((x) => !seenSet.has(String(getId(x)))));
    if (unseen.length >= count) {
      return unseen.slice(0, count);
    }
    const picked = [...unseen];
    const pickedIds = new Set(picked.map((x) => String(getId(x))));
    const remainder = shuffleArray(list.filter((x) => !pickedIds.has(String(getId(x)))));
    while (picked.length < count && remainder.length > 0) {
      picked.push(remainder.shift());
    }
    try {
      const uKey = getActiveUserKey();
      const all = JSON.parse(localStorage.getItem(BOD5_SEEN_BANK_KEY) || "{}");
      if (all[uKey]) {
        all[uKey][bucket] = [];
        localStorage.setItem(BOD5_SEEN_BANK_KEY, JSON.stringify(all));
      }
    } catch {}
    return picked;
  }
  window.SimetaBod5Bank = { loadBod5SeenStore, markBod5BankSeen, pickUnseenFromBank };

  function getCompletedThemes(nipOverride) {
    const uKey = getActiveUserKey(nipOverride);
    let store = {};
    try {
      store = JSON.parse(localStorage.getItem(COMPLETED_THEMES_KEY) || "{}");
    } catch {
      store = {};
    }
    if (!Array.isArray(store[uKey])) store[uKey] = [];

    // Seed tema burnout hanya untuk akun BOD-3/BOD-4 (bukan BOD-5 karena PortrAI tidak ada di BOD-5)
    const seedFlag = `${BURNOUT_SEED_KEY}_${uKey}`;
    if (!isBod5OnlyUser() && !localStorage.getItem(seedFlag)) {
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
      scenarioTitle: item.title || "Simulasi Virtual Office",
      score: dossier.overallScore100,
      compositeBars: dossier.compositeBars,
      status: (dossier.readinessTier && dossier.readinessTier.label) || "Selesai",
      details: {
        type: "portrai_dossier",
        mode: dossier.mode,
        engineLabel: dossier.engineLabel,
        scenarioId: item.id || "",
        scenarioTitle: item.title || "Simulasi Virtual Office",
        compositeBars: dossier.compositeBars,
        targetBench: dossier.targetBench,
        readinessTier: dossier.readinessTier,
        executiveSummary: dossier.executiveSummary,
        competencies: dossier.competencies,
        starEvidence: dossier.starEvidence,
        idp: dossier.idp,
        channelAudit: dossier.channelAudit || [],
        matchedKeywords: dossier.matchedKeywords || [],
        missingKeywords: dossier.missingKeywords || [],
        shortcomings: dossier.shortcomings || [],
        concreteImprovements: dossier.concreteImprovements || [],
        tipsAndTricks: dossier.tipsAndTricks || null,
        telemetry: dossier.telemetry,
        strengths: derivedStrengths,
        improvements: derivedImprovements,
        personality: state.flowResults && state.flowResults.personality ? state.flowResults.personality : null,
        personalityOverall: state.flowResults && state.flowResults.personality ? state.flowResults.personality.overall : null,
        oceanDimensions: state.flowResults && state.flowResults.personality ? state.flowResults.personality.dimensions : null,
        capScore: state.flowResults && typeof state.flowResults.cap === "number" ? state.flowResults.cap : null,
        capTelemetry: state.flowResults && Array.isArray(state.flowResults.capTelemetry) ? state.flowResults.capTelemetry : null,
        scenariosCompleted: [{ id: item.id || "", title: item.title || "Simulasi Virtual Office" }]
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

  // ======================== ARCHITECTURAL SPLIT LOGIN & REGISTER ========================
  function renderLogin() {
    cleanupAllSessions();
    if (window.SimetaUX) window.SimetaUX.setShellMode("login");
    updateTopbarSession();
    let mode = "login"; // login | register
    let msg = "";

    function draw() {
      root.innerHTML = `
        <div class="ent-login-split">
          <!-- Left Architectural Showcase Panel -->
          <section class="ent-login-left">
            <div class="ent-login-brand">
              <div class="ent-login-brand-lockup">
                <img src="askrindo_assessment_icon_transparent.png" alt="Logo SIMETA" />
                <div>
                  <div style="font-size:16px;font-weight:800;letter-spacing:-0.3px;color:#ffffff;">SIMETA <span class="ent-tier-tag" style="vertical-align:middle;margin-left:4px;">ENTERPRISE</span></div>
                  <div style="font-size:11.5px;color:#94a3b8;font-weight:500;">PT Asuransi Kredit Indonesia • Member of IFG</div>
                </div>
              </div>
              <span class="ent-sc-chip" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.34);color:#6ee7b7;">
                <span style="width:7px;height:7px;border-radius:99px;background:#34d399;display:inline-block;"></span>
                Cloud &amp; AI Pro Online
              </span>
            </div>

            <div class="ent-login-hero-copy">
              <div class="ent-login-eyebrow">${ic("sparkles", 13)} AI-Powered Executive Assessment Center</div>
              <h1>Standar Baru Asesmen <span>Kompetensi &amp; Kesiapan Pemimpin</span></h1>
              <p>
                Platform simulasi asesmen terpadu berstandar <strong>Assessment Center &amp; Kompetensi IFG</strong>.
                Dilengkapi Virtual Office 5-Modul, interupsi telepon AI bersuara natural, kalibrasi <strong>BARS 1–5</strong>, dan evaluasi bukti perilaku <strong>STAR</strong> secara real-time.
              </p>
            </div>

            <!-- Executive Telemetry Glass Showcase -->
            <div class="ent-login-showcase-card">
              <div class="ent-sc-top">
                <div>
                  <div style="font-size:11px;font-weight:700;letter-spacing:0.6px;color:#7dd3fc;text-transform:uppercase;">SIMETA INTELLIGENCE ENGINE</div>
                  <div style="font-size:15px;font-weight:800;color:#ffffff;margin-top:2px;">Simulasi Virtual Office × Neural Assessor</div>
                </div>
                <span class="ent-sc-chip" style="background:rgba(243,112,33,0.2);border-color:rgba(243,112,33,0.4);color:#fdba74;">BOD-3 • BOD-4 • BOD-5</span>
              </div>

              <div class="ent-sc-metrics">
                <div class="ent-sc-metric">
                  <small>Matriks Penilaian</small>
                  <strong>BARS 1–5</strong>
                </div>
                <div class="ent-sc-metric">
                  <small>Kompetensi IFG</small>
                  <strong>8 Dimensi</strong>
                </div>
                <div class="ent-sc-metric">
                  <small>Anti-Repeat Case</small>
                  <strong>Dinamis AI</strong>
                </div>
              </div>

              <div class="ent-sc-channels">
                <span class="ent-sc-chip">${ic("mail", 13)} Email Strategis</span>
                <span class="ent-sc-chip">${ic("chat", 13)} Live Stakeholder Chat</span>
                <span class="ent-sc-chip">${ic("phone", 13)} Voice Call Auto-Transcript</span>
                <span class="ent-sc-chip">${ic("file", 13)} Dokumen Analisa Bisnis</span>
                <span class="ent-sc-chip">${ic("brain", 13)} RAG AI Assistant</span>
              </div>
            </div>

            <div class="ent-login-foot">
              <span>${ic("shield", 14)} Enkripsi SHA-256 &amp; Audit Trail Terpusat</span>
              <span>Virtual Office • SIMETA-5P • PPK STAR • 4 Perusahaan Kasus</span>
            </div>
          </section>

          <!-- Right Luxury Auth Surface -->
          <section class="ent-login-right">
            <div class="ent-login-box">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
                <img src="askrindo_assessment_icon_transparent.png" alt="Logo ASKRINDO Assessment" style="width:44px;height:44px;border-radius:12px;padding:5px;background:linear-gradient(135deg,#f8fafc,#e0f2fe);border:1px solid var(--ent-border-strong);object-fit:contain;box-shadow:var(--ent-shadow-xs);" />
                <div>
                  <div style="font-size:17px;font-weight:800;letter-spacing:-0.3px;color:var(--ent-text);line-height:1.15;">ASKRINDO <span style="color:#0077b6;">Assessment</span></div>
                  <div style="font-size:11.5px;font-weight:600;color:var(--ent-text-muted);margin-top:2px;">SIMETA Enterprise Portal</div>
                </div>
              </div>
              <h2>${mode === "login" ? "Masuk ke Portal SIMETA" : "Registrasi Akun Pegawai"}</h2>
              <p class="sub">${mode === "login" ? "Gunakan NIP / Username terdaftar untuk mengakses dashboard asesmen Anda." : "Daftarkan akun pegawai baru untuk mendapatkan akses simulasi sesuai grade."}</p>

              <div class="ent-auth-tabs">
                <button type="button" class="ent-auth-tab ${mode === "login" ? "active" : ""}" id="tabSwitchLogin">Masuk Akun</button>
                <button type="button" class="ent-auth-tab ${mode === "register" ? "active" : ""}" id="tabSwitchReg">Daftar Baru</button>
              </div>

              ${msg ? `<div class="feedback-box warn" style="margin-bottom:14px;margin-top:0;font-size:12.5px;">${msg}</div>` : ""}

              ${
                mode === "login"
                  ? `
                <div style="display:flex;flex-direction:column;gap:14px;">
                  <div>
                    <label class="ent-field-label" for="loginNip">NIP / Username</label>
                    <div class="ent-input-group">
                      <span class="ent-input-ic">${ic("user", 16)}</span>
                      <input type="text" id="loginNip" class="select-input" placeholder="Masukkan NIP atau username" autocomplete="username" />
                    </div>
                  </div>
                  <div>
                    <label class="ent-field-label" for="loginPw">Password</label>
                    <div class="ent-input-group">
                      <span class="ent-input-ic">${ic("lock", 16)}</span>
                      <input type="password" id="loginPw" class="select-input" placeholder="Masukkan password Anda" autocomplete="current-password" />
                      <button type="button" class="ent-pw-toggle" id="btnToggleLoginPw" title="Tampilkan / Sembunyikan Password">${ic("eye", 16)}</button>
                    </div>
                  </div>
                  <button class="btn btn-primary" id="btnDoLogin" style="height:46px;font-size:14px;margin-top:4px;width:100%;">
                    Masuk ke Portal SIMETA ${ic("arrowRight", 16)}
                  </button>
                  <div style="text-align:center;font-size:12.5px;color:var(--ent-text-muted);margin-top:2px;">
                    Belum memiliki akun pegawai? <a href="#" id="linkToReg" style="color:#0077b6;font-weight:700;text-decoration:none;">Registrasi di sini</a>
                  </div>
                </div>
              `
                  : `
                <div style="display:flex;flex-direction:column;gap:11px;">
                  <div class="grid-2 ent-reg-grid" style="gap:10px;">
                    <div>
                      <label class="ent-field-label" for="regNip">NIP / NPP Pegawai</label>
                      <input type="text" id="regNip" name="simeta_reg_nip" class="select-input" style="width:100%;height:42px;min-width:0;" placeholder="Contoh: 19900123" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" />
                    </div>
                    <div>
                      <label class="ent-field-label" for="regName">Nama Lengkap</label>
                      <input type="text" id="regName" name="simeta_reg_fullname" class="select-input" style="width:100%;height:42px;min-width:0;" placeholder="Nama lengkap" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" />
                    </div>
                  </div>
                  <div class="grid-2 ent-reg-grid" style="gap:10px;">
                    <div>
                      <label class="ent-field-label" for="regGrade">Level / Grade</label>
                      <select id="regGrade" class="select-input" style="width:100%;height:42px;min-width:0;">
                        <option value="" selected disabled>-- Pilih Level / Grade --</option>
                        <option value="BOD-3">BOD-3 (Grade 15–16)</option>
                        <option value="BOD-4">BOD-4 (Grade 12–14)</option>
                        <option value="BOD-5">BOD-5 (Grade 8–11)</option>
                      </select>
                    </div>
                    <div>
                      <label class="ent-field-label" for="regUnit">Unit / Bidang</label>
                      <select id="regUnit" class="select-input" style="width:100%;height:42px;min-width:0;">
                        <option value="" selected disabled>-- Pilih Unit / Bidang --</option>
                        ${renderUnitOptions("", false)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label class="ent-field-label" for="regPw">Password</label>
                    <input type="password" id="regPw" name="simeta_reg_pw" class="select-input" style="width:100%;height:42px;" placeholder="Minimal 6 karakter" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" />
                  </div>
                  <button class="btn btn-emerald" id="btnDoReg" style="height:44px;font-size:13.5px;margin-top:4px;width:100%;">Kirim Pendaftaran Pegawai</button>
                  <div style="text-align:center;font-size:12.5px;color:var(--ent-text-muted);margin-top:2px;">
                    Sudah punya akun? <a href="#" id="linkToLogin" style="color:#0077b6;font-weight:700;text-decoration:none;">Masuk di sini</a>
                  </div>
                </div>
              `
              }

              <div class="ent-trust-strip">
                <span style="display:inline-flex;align-items:center;gap:6px;">${ic("shield", 14)} Koneksi Terenkripsi</span>
                <span style="font-weight:700;color:#059669;">● Server Cloud Aktif</span>
              </div>
              ${
                window.SimetaAI && typeof window.SimetaAI.renderSimulationDisclaimerHtml === "function"
                  ? window.SimetaAI.renderSimulationDisclaimerHtml("compact")
                  : ""
              }
            </div>
          </section>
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
          btn.textContent = "Memverifikasi Kredensial...";
          const res = await window.SupabaseService.login(nip, pw);
          if (!res.ok) {
            trackActivity("AUTH", "Login Gagal", `Percobaan masuk NIP "${nip}" gagal: ${res.reason}`, { nip }, { nip, full_name: `Percobaan (${nip})`, role: "guest", grade: "-", unit: "-" });
            msg = res.reason;
            draw();
            return;
          }
          state.currentUser = res.user;
          state.selectedGrade = res.user.grade || "BOD-4";
          state.unitFilter = isBod5OnlyUser(res.user)
            ? res.user.unit && res.user.unit !== "Umum (Perusahaan Simulasi)"
              ? res.user.unit
              : "Semua"
            : "Umum (Perusahaan Simulasi)";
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
            btnEye.innerHTML = isPw ? ic("eyeOff", 16) : ic("eye", 16);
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
          if (!nip || !full_name || !grade || !unit || password.length < 6) {
            msg = "Mohon lengkapi NIP, Nama Lengkap, Level / Grade, Unit / Bidang, dan Password minimal 6 karakter.";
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

  // ======================== EXECUTIVE PARTICIPANT DASHBOARD ========================
  async function renderHome(cloudHistOverride = null) {
    if (!state.currentUser) {
      renderLogin();
      return;
    }
    if (state.currentUser.role === "admin") {
      renderAdminPanel("overview");
      return;
    }
    cleanupAllSessions();
    if (window.SimetaUX) {
      window.SimetaUX.setShellMode("app");
      window.SimetaUX.setBreadcrumb("SIMETA", "Dashboard Peserta");
    }
    activeNavKey = "home";
    updateTopbarSession();
    state.view = "home";
    state.fullFlow = false;
    state.flowQueue = [];
    state.flowResults = {};

    const u = state.currentUser;
    const localHist = getHistory().filter((h) => !h.participantNip || h.participantNip === u.nip);
    let userHist = Array.isArray(cloudHistOverride) ? cloudHistOverride : [...localHist];

    // Hydrate real completed results from Supabase (Formal + Pre-Assessment + PortrAI Archive)
    if (!Array.isArray(cloudHistOverride) && window.SupabaseService && typeof window.SupabaseService.fetchUserCompleteHistory === "function") {
      window.SupabaseService.fetchUserCompleteHistory(u.nip, 40).then((res) => {
        if (!res || !res.ok || !Array.isArray(res.data) || state.view !== "home") return;
        const merged = [...res.data];
        res.data.forEach((entry) => {
          if (entry.recordOrigin === "formal" || entry.recordOrigin === "media_archive") {
            if (entry.scenarioTitle) markThemeCompleted({ id: entry.scenarioId || "", title: entry.scenarioTitle });
          }
        });
        localHist.forEach((loc) => {
          const dup = merged.some(
            (c) =>
              c.score === loc.score &&
              c.grade === loc.grade &&
              (c.scenarioTitle === loc.scenarioTitle || c.unit === loc.unit)
          );
          if (!dup) merged.push(loc);
        });
        if (merged.length !== userHist.length || (merged[0] && (!userHist[0] || merged[0].id !== userHist[0].id))) {
          renderHome(merged);
        }
      });
    }

    const isBod5Only = isBod5OnlyUser(u);
    if (isBod5Only && state.unitFilter === "Umum (Perusahaan Simulasi)") {
      state.unitFilter = u.unit && u.unit !== "Umum (Perusahaan Simulasi)" ? u.unit : "Semua";
    }
    const completedThemes = isBod5Only ? [] : getCompletedThemes();
    const avgScore = userHist.length
      ? Math.round(userHist.reduce((sum, x) => sum + (Number(x.score) || 0), 0) / userHist.length)
      : 0;
    const latestDossierEntry = userHist.find((h) => h.details && Array.isArray(h.details.competencies) && h.details.competencies.length > 0);
    const avgBars = latestDossierEntry && latestDossierEntry.details && latestDossierEntry.details.compositeBars
      ? Number(latestDossierEntry.details.compositeBars).toFixed(2)
      : avgScore > 0
      ? (avgScore / 20).toFixed(2)
      : "—";
    const targetGrade = u.grade === "BOD-3" || u.grade === "BOD-5" ? u.grade : "BOD-4";
    const gradeInfo = GRADES[targetGrade] || GRADES["BOD-4"];
    const greeting = window.SimetaUX ? window.SimetaUX.getGreeting() : "Selamat Datang";
    const checklist = window.SimetaUX ? window.SimetaUX.getChecklist(u.nip) : { playbook: false, amboja: false, device: false, firstSim: false };
    const checklistDoneCount = Object.values(checklist).filter(Boolean).length;
    const gaugeHtml = window.SimetaUX ? window.SimetaUX.renderReadinessGaugeSvg(avgScore, avgScore > 0 ? "READINESS" : "SIAP MULAI") : "";

    const previewRadarComps =
      latestDossierEntry && latestDossierEntry.details && Array.isArray(latestDossierEntry.details.competencies)
        ? latestDossierEntry.details.competencies
        : [
            { shortName: "Decision", score: 3.6 },
            { shortName: "Acumen", score: 3.6 },
            { shortName: "Execution", score: 3.6 },
            { shortName: "Partnerships", score: 3.6 },
            { shortName: "Coaching", score: 3.6 },
            { shortName: "Communication", score: 3.6 }
          ];
    const radarSvg =
      window.SimetaAI && typeof window.SimetaAI.renderBarsRadarSvg === "function"
        ? window.SimetaAI.renderBarsRadarSvg(previewRadarComps, targetGrade === "BOD-3" ? 4.0 : 3.6)
        : "";
    const escH = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const savedVoDrafts = getSavedVoDraftsForUser(u.nip);
    const latestVoDraft = savedVoDrafts.length ? savedVoDrafts[0] : null;

    root.innerHTML = `
      <!-- Executive Hero Banner -->
      <section class="exec-hero">
        <div class="exec-hero-left">
          <div class="exec-hero-kicker">${ic("sparkles", 13)} SIMETA EXECUTIVE WORKSPACE • ${escH(u.grade)} • ${escH(u.unit)}</div>
          <h1>${greeting}, ${escH(u.full_name)}</h1>
          <p>
            ${
              isBod5Only
                ? `Seluruh instrumen Virtual Assessment <strong>BOD-5 (6 Tes Terpadu)</strong> telah diselaraskan dengan <strong>Kompetensi IFG</strong> — mencakup SIMETA-Kog, SIMETA-5P, SIMETA-MV, PPK (STAR), Studi Kasus Tertulis, dan Presentasi Video.`
                : `Seluruh instrumen simulasi telah diselaraskan dengan standar <strong>Assessment Center</strong> &amp; <strong>Kompetensi IFG</strong>. Sistem anti-pengulangan tema memastikan setiap sesi menyajikan studi kasus segar dengan penilaian BARS 1–5 otomatis.`
            }
          </p>
          <div class="exec-hero-cta">
            <button type="button" class="btn btn-accent" id="btnHeroStartNext">
              ${ic("play", 15)} ${isBod5Only ? "Mulai Studi Kasus BOD-5" : "Mulai Simulasi Tema Baru"}
            </button>
            <button type="button" class="btn" id="btnHeroFullFlow" style="background:rgba(255,255,255,0.12);color:#ffffff;border:1px solid rgba(255,255,255,0.24);">
              ${ic("target", 15)} ${isBod5Only ? "Alur Lengkap 6 Tes BOD-5" : "Alur Lengkap Pre-Assessment"}
            </button>
          </div>
        </div>
        <div class="exec-hero-right">
          ${gaugeHtml}
          <div class="exec-gauge-meta">
            <small>Indeks Kesiapan Anda</small>
            <strong>${avgScore >= 80 ? "Siap Eksekutif" : avgScore >= 65 ? "Berkembang Baik" : avgScore > 0 ? "Perlu Penguatan" : "Belum Ada Skor"}</strong>
            <div style="font-size:12px;color:#cbd5e1;">BARS: <strong style="font-size:12.5px;color:#7dd3fc;">${avgBars} / 5.00</strong></div>
            <div style="font-size:11px;color:#94a3b8;">NIP: ${escH(u.nip)}</div>
          </div>
        </div>
      </section>

      <!-- 4 Executive KPI Cards -->
      <section class="exec-kpi-grid">
        <div class="exec-kpi-card">
          <div class="exec-kpi-top">
            <span class="exec-kpi-label">Rata-rata Skor Kesiapan</span>
            <span class="exec-kpi-icon sapphire">${ic("award", 18)}</span>
          </div>
          <div class="exec-kpi-value">${avgScore > 0 ? `${avgScore}<span style="font-size:14px;color:var(--ent-text-muted);font-weight:600;">/100</span>` : "—"}</div>
          <div class="exec-kpi-foot">Benchmark Target: <strong>≥ 75 (BARS ${targetGrade === "BOD-3" ? "4.0" : "3.6"})</strong></div>
        </div>

        <div class="exec-kpi-card">
          <div class="exec-kpi-top">
            <span class="exec-kpi-label">Sesi Simulasi Selesai</span>
            <span class="exec-kpi-icon emerald">${ic("checkCircle", 18)}</span>
          </div>
          <div class="exec-kpi-value">${userHist.length}</div>
          <div class="exec-kpi-foot">Seluruh skor &amp; feedback tersimpan cloud</div>
        </div>

        <div class="exec-kpi-card">
          <div class="exec-kpi-top">
            <span class="exec-kpi-label">Tema Kasus Dikuasai</span>
            <span class="exec-kpi-icon orange">${ic("layers", 18)}</span>
          </div>
          <div class="exec-kpi-value">${completedThemes.length}</div>
          <div class="exec-kpi-foot">Anti-repeat aktif — otomatis rotasi tema baru</div>
        </div>

        <div class="exec-kpi-card">
          <div class="exec-kpi-top">
            <span class="exec-kpi-label">Target Success Profile</span>
            <span class="exec-kpi-icon violet">${ic("target", 18)}</span>
          </div>
          <div class="exec-kpi-value">${escH(targetGrade)}</div>
          <div class="exec-kpi-foot">${(gradeInfo.successProfile || []).length} Kompetensi Inti IFG</div>
        </div>
      </section>

      ${
        latestVoDraft
          ? `<section class="vo-draft-resume-ribbon" id="voHomeDraftBanner" style="margin-bottom:14px;padding:12px 16px;border-radius:12px;border:1px solid #bfdbfe;background:linear-gradient(135deg,#eff6ff 0%,#f0f9ff 100%);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div style="min-width:0;">
                <div style="font-size:12px;font-weight:800;color:#1e40af;display:flex;align-items:center;gap:6px;">
                  <span>💾 DRAF VIRTUAL OFFICE TERSIMPAN OTOMATIS</span>
                  <span style="font-size:11px;font-weight:600;color:#0369a1;">(${escH(latestVoDraft.gradeId || targetGrade)})</span>
                </div>
                <div style="font-size:12.5px;color:#1e293b;margin-top:3px;">
                  <strong>${escH(latestVoDraft.scenarioTitle || "Sesi Simulasi")}</strong> • Tersimpan ${escH(new Date(latestVoDraft.savedAt).toLocaleString("id-ID"))}
                </div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" id="btnHomeResumeVoDraft">▶ Lanjutkan Simulasi</button>
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnHomeDiscardVoDraft">🗑 Hapus Draf</button>
              </div>
            </section>`
          : ""
      }

      <!-- Simulation Configurator & Quick Launch Ribbon -->
      ${
        window.SimetaAI && typeof window.SimetaAI.renderSimulationDisclaimerHtml === "function"
          ? `<div style="margin-bottom:14px;">${window.SimetaAI.renderSimulationDisclaimerHtml("compact")}</div>`
          : ""
      }
      <section class="exec-config-ribbon">
        <div class="exec-config-left">
          <span class="exec-config-label">${ic("sliders", 15)} Konfigurasi Sesi:</span>
          <select id="unitSelect" class="select-input" style="height:36px;font-size:12.5px;min-width:0;width:100%;max-width:260px;">
            ${renderUnitOptions(state.unitFilter, true, isBod5Only)}
          </select>
          <div class="exec-seg-mode" role="group" aria-label="Mode Waktu">
            <button type="button" class="exec-seg-btn ${state.examMode === "quick" ? "active" : ""}" data-mode-pick="quick">Latihan Cepat (~30 mnt)</button>
            <button type="button" class="exec-seg-btn ${state.examMode === "full" ? "active" : ""}" data-mode-pick="full">Simulasi Penuh (180 mnt)</button>
          </div>
        </div>
        <div class="exec-config-shortcuts">
          ${
            isBod5Only
              ? `
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnHomeBod5Cap">${ic("clipboard", 14)} Latih PPK (STAR)</button>
                <button type="button" class="btn btn-primary btn-sm" id="btnHomeBod5Full">${ic("play", 14)} Mulai 6 Tes BOD-5</button>
              `
              : `
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnHomeOpenOverview">${ic("book", 14)} Profil Perusahaan (4 Kasus)</button>
                <button type="button" class="btn btn-primary btn-sm" id="btnHomeAiGen">${ic("zap", 14)} Generate Kasus AI</button>
              `
          }
        </div>
      </section>

      <!-- 2-Column Executive Bento Workspace -->
      <section class="exec-bento-main">
        <!-- Left Column: Grade Assessment Suites -->
        <div class="exec-grades-stack">
          ${
            u.role === "admin" || u.allow_all_grades
              ? `
                ${renderGradeCard("BOD-3", "Grade 15–16", "Executive / GM", "amber")}
                ${renderGradeCard("BOD-4", "Grade 12–14", "Manager / AVP", "")}
                ${renderGradeCard("BOD-5", "Grade 8–11", "Officer / Lead", "emerald")}
              `
              : u.grade === "BOD-3"
              ? renderGradeCard("BOD-3", "Grade 15–16", "Executive / GM", "amber")
              : u.grade === "BOD-5"
              ? renderGradeCard("BOD-5", "Grade 8–11", "Officer / Lead", "emerald")
              : renderGradeCard("BOD-4", "Grade 12–14", "Manager / AVP", "")
          }
        </div>

        <!-- Right Column: Analytics, Recent Feedback & Prep Checklist -->
        <aside class="exec-side-widgets">
          <div class="exec-widget">
            <div class="exec-widget-head">
              <div class="exec-widget-title">${ic("chart", 16)} Peta Kompetensi BARS</div>
              <span class="pill" style="font-size:10.5px;background:var(--ent-surface-subtle);color:var(--ent-text-muted);border:1px solid var(--ent-border);">${latestDossierEntry ? "Sesi Terakhir" : "Target Benchmark"}</span>
            </div>
            ${radarSvg}
            <div style="text-align:center;font-size:11.5px;color:var(--ent-text-muted);margin-top:6px;">
              ${
                latestDossierEntry
                  ? `Berdasarkan simulasi: <strong>${escH(latestDossierEntry.scenarioTitle || "Simulasi")}</strong>`
                  : isBod5Only
                  ? "Selesaikan rangkaian asesmen BOD-5 untuk melihat peta kompetensi aktual Anda."
                  : "Selesaikan 1 simulasi Virtual Office untuk melihat profil BARS aktual Anda."
              }
            </div>
          </div>

          <div class="exec-widget">
            <div class="exec-widget-head">
              <div class="exec-widget-title">${ic("award", 16)} Arsip Skor Terakhir</div>
              <button type="button" class="btn btn-outline-dark btn-sm" id="btnWidgetAllHist" style="padding:4px 9px;font-size:11.5px;">Lihat Semua</button>
            </div>
            ${
              userHist.length === 0
                ? `<div style="font-size:12.5px;color:var(--ent-text-muted);padding:10px 0;">Belum ada riwayat tersimpan. Mulai simulasi pertama Anda untuk mendapatkan Executive Dossier.</div>`
                : `<div class="exec-recent-list">
                    ${userHist
                      .slice(0, 4)
                      .map(
                        (h, i) => `
                      <div class="exec-recent-item">
                        <div style="min-width:0;">
                          <div style="font-size:12.5px;font-weight:700;color:var(--ent-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escH(h.scenarioTitle || h.unit || "Simulasi")}</div>
                          <div style="font-size:11px;color:var(--ent-text-muted);">${escH(h.date)} • ${escH(h.grade)}</div>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                          <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#0077b6;">${h.score}</strong>
                          <button type="button" class="btn btn-outline-dark btn-sm" data-dash-fb="${i}" style="padding:4px 8px;font-size:11px;">Dossier</button>
                        </div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>`
            }
          </div>

          <div class="exec-widget">
            <div class="exec-widget-head">
              <div class="exec-widget-title">${ic("clipboard", 16)} Checklist Persiapan</div>
              <span style="font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700;color:#059669;">${checklistDoneCount}/4</span>
            </div>
            <div class="exec-checklist">
              ${
                isBod5Only
                  ? `
                <label class="exec-check-row ${checklist.playbook ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="playbook" ${checklist.playbook ? "checked" : ""} />
                  <span>Selesaikan Tes Kognitif &amp; Kepribadian SIMETA-5P</span>
                </label>
                <label class="exec-check-row ${checklist.amboja ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="amboja" ${checklist.amboja ? "checked" : ""} />
                  <span>Latih Tes SIMETA-MV &amp; Portofolio Karier (PPK)</span>
                </label>
                <label class="exec-check-row ${checklist.device ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="device" ${checklist.device ? "checked" : ""} />
                  <span>Uji Kamera, Mikrofon &amp; Koneksi untuk Presentasi Video</span>
                </label>
                <label class="exec-check-row ${checklist.firstSim ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="firstSim" ${checklist.firstSim ? "checked" : ""} />
                  <span>Selesaikan Studi Kasus Tertulis BOD-5</span>
                </label>
              `
                  : `
                <label class="exec-check-row ${checklist.amboja ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="amboja" ${checklist.amboja ? "checked" : ""} />
                  <span>Pelajari Profil Perusahaan (4 Kasus × 10 Hal)</span>
                </label>
                <label class="exec-check-row ${checklist.device ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="device" ${checklist.device ? "checked" : ""} />
                  <span>Uji Kamera, Mikrofon &amp; Koneksi Stabil</span>
                </label>
                <label class="exec-check-row ${checklist.firstSim ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="firstSim" ${checklist.firstSim ? "checked" : ""} />
                  <span>Selesaikan Min. 1 Simulasi Virtual Office</span>
                </label>
                <label class="exec-check-row ${checklist.playbook ? "done" : ""}">
                  <input type="checkbox" data-prep-chk="playbook" ${checklist.playbook ? "checked" : ""} />
                  <span>Selesaikan Pre-Assessment (SIMETA-5P &amp; PPK)</span>
                </label>
              `
              }
            </div>
          </div>
        </aside>
      </section>
    `;

    document.getElementById("unitSelect").addEventListener("change", (e) => {
      state.unitFilter = e.target.value;
    });

    document.querySelectorAll("[data-mode-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examMode = btn.getAttribute("data-mode-pick");
        document.querySelectorAll("[data-mode-pick]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.getElementById("btnHeroStartNext").addEventListener("click", () => {
      const g = u.grade === "BOD-3" ? "BOD-3" : u.grade === "BOD-5" ? "BOD-5" : "BOD-4";
      state.selectedGrade = g;
      state.fullFlow = false;
      state.flowResults = {};
      if (g === "BOD-5") launchMethod("BOD-5", "casestudy");
      else renderPotrai(g);
    });

    document.getElementById("btnHeroFullFlow").addEventListener("click", () => {
      startFullAssessment(targetGrade);
    });

    const btnResumeVo = document.getElementById("btnHomeResumeVoDraft");
    if (btnResumeVo && latestVoDraft) {
      btnResumeVo.addEventListener("click", () => {
        const g = latestVoDraft.gradeId || targetGrade;
        state.selectedGrade = g;
        state.fullFlow = false;
        state.flowResults = {};
        window.__simetaPreferredScenarioId = latestVoDraft.scenarioId || "";
        renderPotrai(g);
      });
    }
    const btnDiscardVo = document.getElementById("btnHomeDiscardVoDraft");
    if (btnDiscardVo && latestVoDraft) {
      btnDiscardVo.addEventListener("click", () => {
        try { localStorage.removeItem(latestVoDraft.storageKey); } catch (_) {}
        renderHome();
      });
    }

    document.getElementById("btnWidgetAllHist").addEventListener("click", () => {
      trackActivity("LEARNING", "Buka Riwayat Skor", "Melihat halaman Riwayat Skor & Feedback Simulasi.");
      renderHistory();
    });

    document.querySelectorAll("[data-dash-fb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const entry = userHist[Number(btn.getAttribute("data-dash-fb"))];
        if (entry && window.SimetaAI && typeof window.SimetaAI.openSavedFeedbackModal === "function") {
          window.SimetaAI.openSavedFeedbackModal(entry);
        }
      });
    });

    document.querySelectorAll("[data-prep-chk]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (window.SimetaUX) {
          window.SimetaUX.setChecklistItem(u.nip, cb.getAttribute("data-prep-chk"), cb.checked);
          renderHome();
        }
      });
    });

    const btnHomeBod5Cap = document.getElementById("btnHomeBod5Cap");
    if (btnHomeBod5Cap) {
      btnHomeBod5Cap.addEventListener("click", () => launchMethod("BOD-5", "cap"));
    }
    const btnHomeBod5Full = document.getElementById("btnHomeBod5Full");
    if (btnHomeBod5Full) {
      btnHomeBod5Full.addEventListener("click", () => startFullAssessment("BOD-5"));
    }

    const btnHomeOv = document.getElementById("btnHomeOpenOverview");
    if (btnHomeOv) {
      btnHomeOv.addEventListener("click", () => {
        trackActivity("LEARNING", "Buka Profil Perusahaan", "Membaca katalog Company Overview 4 perusahaan simulasi (AMBOJA, NUSAENERGA, VITALIS MEDIKA, SAMUDRA LOGISTIK).");
        if (window.SimetaUX) window.SimetaUX.setChecklistItem(u.nip, "amboja", true);
        if (window.SimetaOverview) window.SimetaOverview.openModal("overview", "GM of Earth Manufacturing", "amboja");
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

  function renderGradeCard(gradeId, gradeRange, roleTier, badgeColor) {
    const data = GRADES[gradeId];
    const methodsHtml = data.methods
      .map(
        (m, idx) => `
      <div class="exec-method-tile">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
            <span style="font-size:10.5px;font-weight:800;color:#0077b6;text-transform:uppercase;letter-spacing:0.5px;">Modul 0${idx + 1}</span>
            <span style="font-size:10.5px;color:var(--ent-text-muted);font-weight:600;">Standar IFG</span>
          </div>
          <div style="font-weight:800;font-size:13.5px;color:var(--ent-text);line-height:1.3;">${m.name}</div>
          <div style="font-size:12px;color:var(--ent-text-muted);margin-top:4px;line-height:1.45;">${m.desc}</div>
        </div>
        <button type="button" class="btn btn-outline-dark btn-sm" style="width:100%;" data-grade="${gradeId}" data-start-method="${m.id}">
          Mulai Latihan ${ic("arrowRight", 13)}
        </button>
      </div>
    `
      )
      .join("");

    const spHtml =
      Array.isArray(data.successProfile) && data.successProfile.length
        ? `
      <details style="margin-top:8px;background:var(--ent-surface-subtle);border:1px solid var(--ent-border);border-radius:11px;padding:9px 13px;">
        <summary style="font-size:12px;font-weight:700;color:var(--ent-text);cursor:pointer;display:flex;align-items:center;gap:6px;">
          ${ic("clipboard", 14)} Lihat Success Profile (${data.successProfile.length} Kompetensi Inti IFG)
        </summary>
        <div class="tag-row" style="margin-top:10px;">
          ${data.successProfile.map((c, i) => `<span class="tag" style="background:rgba(0,119,182,0.1);color:#00579e;border:1px solid rgba(0,119,182,0.18);">${i + 1}. ${c}</span>`).join("")}
        </div>
      </details>
    `
        : "";

    return `
      <div class="exec-grade-card">
        <div class="exec-grade-head">
          <div>
            <span class="grade-badge ${badgeColor}">${gradeRange} • ${roleTier}</span>
            <h3 style="font-size:19px;font-weight:800;color:var(--ent-text);margin-top:6px;letter-spacing:-0.02em;">${data.title}</h3>
            <div style="font-size:12.5px;color:var(--ent-text-muted);margin-top:2px;">${data.roleLabel}</div>
          </div>
          <button type="button" class="btn btn-primary" data-start-full="${gradeId}">
            ${ic("play", 14)} Mulai Alur Lengkap (${gradeId})
          </button>
        </div>
        ${spHtml}
        <div class="exec-method-grid">${methodsHtml}</div>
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
    if (window.SimetaUX) {
      window.SimetaUX.setShellMode("exam");
      window.SimetaUX.setBreadcrumb("SIMETA", `Pre-Assessment Lobby (${gradeId})`);
    }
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
        badge: "ALUR ASSESSMENT CENTER",
        title: "Mulai dari Pre-Assessment?",
        message:
          "Sesuai alur standar Assessment Center, peserta disarankan menyelesaikan Pre-Assessment (Personality Test & CAP) terlebih dahulu untuk menentukan fokus kasus simulasi.",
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
      potrai: "Simulasi SIMETA Virtual Office",
      casestudy: "Studi Kasus Tertulis (Case Study)",
      presentation: "Presentasi & Pitching Video",
      cap: "Portofolio Pencapaian Karier (PPK — STAR)",
      personality: "Tes Kepribadian 5-Dimensi (SIMETA-5P / OCEAN)",
      cognitive: "Tes Penalaran Kognitif (SIMETA-Kog)",
      psychometric: "Tes Penalaran Kognitif (SIMETA-Kog)",
      move: "Tes Motivasi & Nilai Kerja (SIMETA-MV)"
    };
    trackActivity("ASSESSMENT", "Mulai Instrumen Latihan", `Membuka ${methodLabels[methodId] || methodId} (${gradeId} • Unit: ${state.unitFilter}).`, { methodId, gradeId });
    if (window.SimetaUX) {
      window.SimetaUX.setShellMode("exam");
      window.SimetaUX.setBreadcrumb("Simulasi", `${methodLabels[methodId] || methodId} (${gradeId})`);
    }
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
      const preferredId = window.__simetaPreferredScenarioId || "";
      window.__simetaPreferredScenarioId = "";
      const preferredMatch = preferredId ? combinedPool.find((s) => String(s.id) === String(preferredId)) : null;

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
      if (preferredMatch) {
        pool = [preferredMatch, ...pool.filter((p) => String(p.id) !== String(preferredMatch.id))].slice(0, desiredCount);
      }

      // 3. Jika seluruh tema bawaan sudah pernah dikerjakan, otomatis sintetis tema BARU dengan AI!
      if (pool.length === 0 && window.SimetaAI && typeof window.SimetaAI.generateDynamicScenario === "function") {
        const excludeTitles = completedThemes.map((x) => x.title).filter(Boolean);
        const corpUniverses = ["amboja", "nusaenerga", "vitalis", "samudra"];
        const randCorp = corpUniverses[Math.floor(Math.random() * corpUniverses.length)];
        const genRes = await window.SimetaAI.generateDynamicScenario({
          gradeId,
          unit: state.unitFilter,
          universe: state.unitFilter === "Umum (Perusahaan Simulasi)" ? randCorp : "ifg",
          difficulty: "high-stakes",
          excludeTitles
        });
        if (genRes && genRes.ok && genRes.scenario) {
          pool = [genRes.scenario];
        }
      }

      if (isFull && window.SIMETA_FULL_INBASKET_SUITES && (gradeId === "BOD-3" || gradeId === "BOD-4")) {
        const fullPool = gradeId === "BOD-3" ? window.SIMETA_FULL_INBASKET_SUITES.bod3 : window.SIMETA_FULL_INBASKET_SUITES.bod4;
        if (Array.isArray(fullPool) && fullPool.length > 0) {
          const prefFull = preferredId ? fullPool.find((s) => String(s.id) === String(preferredId)) : null;
          const unseenFull = fullPool.filter((s) => !isThemeCompleted(s, completedThemes) && !skipSet.has(s.id));
          const ambojaFirst = unseenFull.find((s) => s.companyId === "amboja") || unseenFull[0] || fullPool[0];
          pool = [prefFull || ambojaFirst];
        }
      }

      if (pool.length === 0) {
        pool = shuffleArray(combinedPool).slice(0, desiredCount);
      }
    }

    if (isFull && !customScenario) {
      pool = pool.map((p) => (p.isFullInBasket ? { ...p, durationSec: p.durationSec || 10800 } : { ...p, durationSec: 3600 })); // 180 mnt
    }
    if (typeof window.renderPortraiVirtualOffice === "function") {
      if (window.SimetaUX) {
        window.SimetaUX.setShellMode("exam");
        window.SimetaUX.setBreadcrumb("SIMETA Virtual Office", `${gradeId}${pool[0] ? ` • ${pool[0].title.slice(0, 38)}` : ""}`);
      }
      if (pool[0]) {
        trackActivity(
          "ASSESSMENT",
          customScenario ? "Mulai Simulasi Virtual Office (AI)" : "Mulai Simulasi Virtual Office",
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
            const universes = ["amboja", "nusaenerga", "vitalis", "samudra", "ifg"];
            const pickUniv = universes[Math.floor(Math.random() * universes.length)];
            const genRes = await window.SimetaAI.generateDynamicScenario({
              gradeId,
              unit: state.unitFilter,
              universe: pickUniv,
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
    const unitFilteredCases = filterPoolByUnit(combinedCases, state.unitFilter);
    const desiredCases = isWrittenOnly ? 1 : 2;
    let pool = pickUnseenFromBank(
      "bod5_casestudy",
      unitFilteredCases.length >= desiredCases ? unitFilteredCases : combinedCases,
      desiredCases
    );
    if (pool.length === 0) pool = shuffleArray(combinedCases).slice(0, desiredCases);
    if (isFull) {
      pool = pool.map((c) => ({ ...c, prepSec: 5400, presentSec: 900 })); // 90 menit Case Study (Slide 34) + 15 mnt Presentasi
    }
    let idx = 0;
    let stage = "written"; // written | present | eval
    let csTab = "instruct"; // instruct | case | questions (Slide 35-36)
    let csQIdx = 0;
    let csShowBriefPeek = false;
    let csTimerStarted = false;
    let writtenAnswers = [];
    let scriptText = "";
    let recordedAudioUrl = null;
    let recordedVideoUrl = null;
    let activeStream = null;
    let mediaRecorder = null;
    let isRecording = false;
    let recMode = "video"; // video | audio

    function saveCurrentCsAnswer() {
      const singleBox = document.getElementById("csSingleAnswerBox");
      if (singleBox) {
        writtenAnswers[csQIdx] = singleBox.value;
      }
      document.querySelectorAll(".cs-written-q").forEach((el) => {
        writtenAnswers[Number(el.getAttribute("data-qi"))] = el.value;
      });
    }

    function draw() {
      const item = pool[idx];
      const prevTimerTxt = document.getElementById("csTimer")?.textContent || "";
      const totalQs = (item.writtenQuestions || []).length;
      const answeredCount = (item.writtenQuestions || []).filter((_, qi) => (writtenAnswers[qi] || "").trim().length >= 10).length;
      const perQMin = Math.max(3, Math.round((item.prepSec || 600) / Math.max(1, totalQs) / 60));

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • Business Case Analysis / Case Study</span>
              <h2 style="font-size:20px;color:var(--primary);">${item.title}</h2>
              <div style="font-size:13px;color:var(--text-muted);">
                Kasus ${idx + 1}/${pool.length} • Tahap: <strong>${stage === "written" ? (csTab === "instruct" ? "1. Instruksi Peserta" : csTab === "case" ? "2. Telaah Dokumen Case Study" : `3. Pertanyaan ${csQIdx + 1} dari ${totalQs}`) : stage === "present" ? "Presentasi Asinkron (Rekam Mandiri)" : "Evaluasi AI"}</strong>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;">
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
                ${stage === "written" ? `<span class="pill" style="background:#eff6ff;color:#1d4ed8;font-weight:700;">${answeredCount} of ${totalQs} Questions</span>` : ""}
                <span class="pill pill-green" style="font-size:11px;">● Connection: normal</span>
              </div>
              <div class="timer-pill" id="csTimer">${prevTimerTxt || `${String(Math.floor((item.prepSec || 600) / 60)).padStart(2, "0")}:00`}</div>
            </div>
          </div>

          ${
            stage === "written"
              ? `
            <!-- EnGauge-style 2-Tab + Question Workspace Switcher (Slides 35-36) -->
            <div class="potrai-tabs" style="margin-bottom:14px;">
              <button type="button" class="potrai-tab ${csTab === "instruct" ? "active" : ""}" data-cs-tab="instruct">📋 Instruksi</button>
              <button type="button" class="potrai-tab ${csTab === "case" ? "active" : ""}" data-cs-tab="case">📄 Case Study (Dokumen Kasus)</button>
              <button type="button" class="potrai-tab ${csTab === "questions" ? "active" : ""}" data-cs-tab="questions">✍️ Lembar Jawaban (${answeredCount}/${totalQs})</button>
            </div>

            ${
              csTab === "instruct"
                ? `
              <div class="feedback-box info" style="margin-top:0;">
                <strong>Instruksi Peserta — Business Case Analysis (Durasi ${isFull ? "90–110 menit" : `${Math.round((item.prepSec || 600) / 60)} menit`}):</strong>
                <ol style="margin-left:18px;margin-top:8px;font-size:13.5px;line-height:1.65;">
                  <li><strong>Pelajari Dokumen Kasus:</strong> Baca seluruh latar belakang masalah, data operasional, dan kendala pada tab <strong>Case Study</strong>.</li>
                  <li><strong>Tidak Perlu Menghafal:</strong> Dokumen Case Study <strong>tetap dapat dibuka kembali kapan saja</strong> selama Anda menjawab pertanyaan tanpa menghilangkan tulisan Anda.</li>
                  <li><strong>Susun Analisis Terstruktur:</strong> Jawab ke-${totalQs} pertanyaan secara tajam, berbasis data angka dari kasus, menyebutkan prioritas, risiko, PIC, dan timeline (estimasi ~${perQMin} menit/pertanyaan).</li>
                </ol>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnCsSwapCase">🔄 Ganti Kasus Lain (Pool ${combinedCases.length} Kasus)</button>
                <button type="button" class="btn btn-primary" id="btnCsToCase">Lanjut ke Case Study →</button>
              </div>
            `
                : csTab === "case"
                ? `
              <div class="memo-box" style="margin-top:0;">${item.brief}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-outline-dark" id="btnCsBackInstruct">← Kembali ke Instruksi</button>
                <button type="button" class="btn btn-emerald" id="btnCsToQuestions">Mulai Jawab Pertanyaan (${totalQs} Butir) →</button>
              </div>
            `
                : `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${item.writtenQuestions
                    .map(
                      (_, qi) => `
                    <button type="button" class="btn ${qi === csQIdx ? "btn-primary" : "btn-outline-dark"} btn-sm" data-cs-qjump="${qi}">
                      Soal ${qi + 1} ${(writtenAnswers[qi] || "").trim().length >= 10 ? "✓" : ""}
                    </button>
                  `
                    )
                    .join("")}
                </div>
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnCsToggleBrief">
                  ${csShowBriefPeek ? "▲ Sembunyikan Dokumen Kasus" : "📄 Lihat Dokumen Case Study"}
                </button>
              </div>

              ${csShowBriefPeek ? `<div class="memo-box" style="margin-bottom:14px;max-height:280px;overflow-y:auto;">${item.brief}</div>` : ""}

              <div style="padding:16px;border-radius:12px;border:1px solid var(--border);background:var(--ent-surface,#fff);">
                <div style="font-size:11.5px;font-weight:800;color:var(--primary-light);text-transform:uppercase;margin-bottom:6px;">
                  Situasi &amp; Pertanyaan ${csQIdx + 1} dari ${totalQs}
                </div>
                <label for="csSingleAnswerBox" style="display:block;font-size:14.5px;font-weight:700;color:var(--primary);margin-bottom:10px;line-height:1.55;">
                  ${item.writtenQuestions[csQIdx]}
                </label>
                <textarea class="textarea-box" id="csSingleAnswerBox" style="min-height:190px;" placeholder="Tuliskan analisis akar masalah berbasis data, opsi solusi, mitigasi risiko, PIC, dan timeline eksekusi Anda di sini...">${writtenAnswers[csQIdx] || ""}</textarea>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:6px;">
                  Tip: Gunakan angka &amp; fakta dari dokumen Case Study agar skor analisis maksimal.
                </div>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-outline-dark" id="btnCsPrevQ" ${csQIdx === 0 ? "disabled" : ""}>← Pertanyaan Sebelumnya</button>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${
                    csQIdx + 1 < totalQs
                      ? `<button type="button" class="btn btn-primary" id="btnCsNextQ">Selanjutnya (Soal ${csQIdx + 2}) →</button>`
                      : ""
                  }
                  <button type="button" class="btn ${csQIdx + 1 >= totalQs ? "btn-emerald" : "btn-outline-dark"}" id="btnToPresent">
                    ${isWrittenOnly ? "Selesaikan &amp; Evaluasi Case Study →" : "Lanjut ke Presentasi Asinkron →"}
                  </button>
                </div>
              </div>
            `
            }
          `
              : stage === "present"
              ? `
            <div class="memo-box">${item.brief}</div>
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
        if (!csTimerStarted && csTab !== "instruct") {
          csTimerStarted = true;
          startTimer(item.prepSec, "csTimer", () => {
            saveCurrentCsAnswer();
            stage = isWrittenOnly ? "eval" : "present";
            draw();
          });
        }

        document.querySelectorAll("[data-cs-tab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            saveCurrentCsAnswer();
            csTab = btn.getAttribute("data-cs-tab");
            draw();
          });
        });

        const btnSwapCase = document.getElementById("btnCsSwapCase");
        if (btnSwapCase && combinedCases.length > 1) {
          btnSwapCase.addEventListener("click", () => {
            const others = combinedCases.filter((c) => c.id !== item.id);
            const nextPick = pickUnseenFromBank("bod5_casestudy", others, 1)[0] || others[0];
            if (nextPick) {
              pool[idx] = isFull ? { ...nextPick, prepSec: 5400, presentSec: 900 } : { ...nextPick };
              writtenAnswers = [];
              csQIdx = 0;
              draw();
            }
          });
        }
        const btnToCase = document.getElementById("btnCsToCase");
        if (btnToCase) btnToCase.addEventListener("click", () => { csTab = "case"; draw(); });
        const btnBackInst = document.getElementById("btnCsBackInstruct");
        if (btnBackInst) btnBackInst.addEventListener("click", () => { csTab = "instruct"; draw(); });
        const btnToQs = document.getElementById("btnCsToQuestions");
        if (btnToQs) btnToQs.addEventListener("click", () => { csTab = "questions"; draw(); });

        document.querySelectorAll("[data-cs-qjump]").forEach((b) => {
          b.addEventListener("click", () => {
            saveCurrentCsAnswer();
            csQIdx = Number(b.getAttribute("data-cs-qjump"));
            draw();
          });
        });
        const btnToggleBrief = document.getElementById("btnCsToggleBrief");
        if (btnToggleBrief) {
          btnToggleBrief.addEventListener("click", () => {
            saveCurrentCsAnswer();
            csShowBriefPeek = !csShowBriefPeek;
            draw();
          });
        }
        const btnPrevQ = document.getElementById("btnCsPrevQ");
        if (btnPrevQ) {
          btnPrevQ.addEventListener("click", () => {
            saveCurrentCsAnswer();
            if (csQIdx > 0) { csQIdx--; draw(); }
          });
        }
        const btnNextQ = document.getElementById("btnCsNextQ");
        if (btnNextQ) {
          btnNextQ.addEventListener("click", () => {
            saveCurrentCsAnswer();
            if (csQIdx + 1 < totalQs) { csQIdx++; draw(); }
          });
        }

        const btnToPresent = document.getElementById("btnToPresent");
        if (btnToPresent) {
          btnToPresent.addEventListener("click", async () => {
            saveCurrentCsAnswer();
            if (writtenAnswers.join("").trim().length < 25) {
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
              const answeredQ = item.writtenQuestions.filter((_, qi) => (writtenAnswers[qi] || "").trim().length >= 10).length;
              const ok = await window.SimetaDialog.confirm({
                variant: answeredQ >= totalQs ? "emerald" : "accent",
                icon: answeredQ >= totalQs ? "check" : "flag",
                badge: "KONFIRMASI CASE STUDY",
                title: "Selesaikan Analisa Studi Kasus?",
                message: `Anda telah mengisi ${answeredQ} dari ${totalQs} pertanyaan analisa tertulis. Lanjutkan ke tahap evaluasi sekarang?`,
                callout:
                  answeredQ >= totalQs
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
        }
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
      markBod5BankSeen("bod5_casestudy", [item.id]);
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

  // ======================== CAP — CAREER ACHIEVEMENT PORTFOLIO (AUTHENTIC SIMETA FORMAT) ========================
  function renderCapStar(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const fullPool = (data.cap || []).map((base) => {
      const variants = data.capVariants && Array.isArray(data.capVariants[base.id]) ? data.capVariants[base.id] : [];
      if (!variants.length) return { ...base, baseId: base.id, variantId: base.id };
      const poolChoices = [{ id: base.id, prompt: base.prompt, bullets: base.bullets }, ...variants];
      const chosen = pickUnseenFromBank(`cap_${base.id}`, poolChoices, 1)[0] || poolChoices[0];
      return {
        ...base,
        baseId: base.id,
        variantId: chosen.id,
        prompt: chosen.prompt || base.prompt,
        bullets: Array.isArray(chosen.bullets) && chosen.bullets.length ? chosen.bullets : base.bullets
      };
    });
    // Versi Lengkap (full): seluruh soal resmi berurutan (BOD-3: 8, BOD-4: 8, BOD-5: 10)
    // Versi Singkat (quick): separuh soal representatif (BOD-3/4: 4 soal, BOD-5: 5 soal) dengan rotasi anti-repeat
    const quickTargetCount = Math.max(3, Math.ceil(fullPool.length / 2));
    const items = isFull
      ? fullPool
      : pickUnseenFromBank(`cap_quick_${gradeId}`, fullPool, quickTargetCount, (x) => x.baseId).sort((a, b) => (a.no || 0) - (b.no || 0));
    const capDurationSec = isFull ? (gradeId === "BOD-5" ? 3600 : 4500) : 1800;
    const initialCapTimerStr = `${String(Math.floor(capDurationSec / 60)).padStart(2, "0")}:00`;
    const startTimeStr = new Date().toLocaleString("id-ID");
    const draftKey = `simeta_cap_drafts_v2_${(state.currentUser && state.currentUser.nip) || "guest"}_${gradeId}_${isFull ? "full" : "quick"}`;

    let drafts = items.map(() => "");
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) || "null");
      if (Array.isArray(saved)) {
        items.forEach((_, i) => {
          if (typeof saved[i] === "string") drafts[i] = saved[i];
        });
      }
    } catch {}

    let idx = 0;
    let finishedAll = false;
    let evalCache = items.map(() => null); // { local, ai }
    let scores = items.map(() => null);
    let saveStateText = "✓ Tersimpan";
    let saveDebounce = null;

    function persistDrafts() {
      try {
        localStorage.setItem(draftKey, JSON.stringify(drafts));
      } catch {}
    }

    function buildFullPrompt(item) {
      const bulletsTxt = Array.isArray(item.bullets) && item.bullets.length ? "\n- " + item.bullets.join("\n- ") : "";
      return `${item.prompt}${bulletsTxt}`;
    }

    function analyzeCapLocally(item, text) {
      const cleanTxt = String(text || "").trim();
      const lowerTxt = cleanTxt.toLowerCase();
      const wordList = cleanTxt.split(/\s+/).filter(Boolean);
      const totalWords = wordList.length;
      const uniqueRatio = totalWords > 0 ? new Set(wordList.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))).size / totalWords : 0;
      const isSpammy = totalWords >= 12 && uniqueRatio < 0.42;

      const hasSituation = /(ketika|saat|pada tahun|di unit|di cabang|di kantor|menghadapi|terjadi|kendala|masalah|tantangan|kondisi|lonjakan|krisis|proyek|penurunan|selisih|backlog|wilayah kerja|situasi)/i.test(lowerTxt);
      const hasTask = /(peran|tanggung jawab|ditugaskan|sebagai|memimpin|menangani|tugas|kewajiban|diamanahkan|koordinator|pic|target saya|harus memastikan|branch manager|kepala|manajer|staf|officer)/i.test(lowerTxt);
      const hasFirstPerson = /\bsaya\b/i.test(lowerTxt);
      const hasActionVerb = /(melakukan|menyusun|membuat|mengajak|berdiskusi|membimbing|menganalisis|menerapkan|mengkoordinasi|mengevaluasi|memperbaiki|memberikan|merancang|memetakan|memutuskan|mengubah|memastikan|mengedukasi|mengembangkan|mengarahkan|memonitor|mengusulkan|memfasilitasi|mengikuti|membagikan|melibatkan|menyelaraskan|mengolah|mengatur|menetapkan)/i.test(lowerTxt);
      const hasAction = hasFirstPerson && hasActionVerb;
      const hasNumbers = /\d+/.test(cleanTxt);
      const hasResultWord = /(hasil|dampak|meningkat|turun|berhasil|tercapai|efisien|solusi|selesai|membaik|hemat|naik|berkurang|zero|tepat waktu|sla|produktif|puas|tuntas|manfaat|optimal|kepercayaan)/i.test(lowerTxt);
      const hasResult = hasResultWord && hasNumbers;

      const compSynonyms = {
        coaching: ["bimbing", "latih", "mentor", "umpan balik", "feedback", "kembang", "diskusi", "arahkan", "staf", "pegawai", "tim", "performa", "evaluasi", "sharing", "percaya diri", "coaching"],
        developing: ["kembang", "pelatihan", "bimbing", "potensi", "kelebihan", "kekurangan", "evaluasi", "dukung", "pegawai"],
        valuing: ["beda", "beragam", "keberagaman", "karakter", "pendapat", "perspektif", "inklusif", "inklusivitas", "hargai", "latar belakang", "budaya", "harmonis", "terbuka", "masukan", "generasi"],
        inclusive: ["beda", "beragam", "keberagaman", "inklusif", "inklusivitas", "partisipasi", "kontribusi", "latar belakang", "budaya", "cara pandang", "hargai", "adil", "terbuka", "interaksi"],
        differences: ["beda", "beragam", "karakter", "pendapat", "perspektif", "inklusif", "hargai", "latar belakang", "budaya", "harmonis", "generasi"],
        digital: ["digital", "aplikasi", "sistem", "otomasi", "otomatis", "dashboard", "excel", "data", "teknologi", "online", "software", "web", "template", "pelatihan", "sharing", "pengetahuan", "keahlian"],
        awareness: ["digital", "teknologi", "aplikasi", "sistem", "belajar", "pelatihan", "bisnis", "biaya", "efisiensi", "profit"],
        customer: ["pelanggan", "nasabah", "klien", "mitra", "layanan", "komplain", "keluhan", "puas", "solusi", "kebutuhan", "respon", "kepercayaan", "tindak", "pemahaman", "eksternal", "internal"],
        business: ["biaya", "efisien", "efisiensi", "untung", "profit", "margin", "anggaran", "sumber daya", "target", "pendapatan", "nilai", "bisnis", "hemat", "keuangan", "industri", "performa", "informasi"],
        analysis: ["analisis", "analisa", "data", "informasi", "olah", "akar", "penyebab", "evaluasi", "alternatif", "opsi", "risiko", "hitung", "banding", "temuan"],
        judgment: ["keputusan", "putus", "pertimbang", "alternatif", "risiko", "solusi", "tepat", "prioritas", "libatkan"],
        decision: ["keputusan", "putus", "rekomendasi", "risiko", "dampak", "pertimbang", "pilih", "langkah", "informasi", "keuangan", "libatkan"],
        managing: ["prioritas", "jadwal", "waktu", "timeline", "deadline", "sla", "target", "bagi", "tugas", "pantau", "monitoring", "sistematis", "sumber daya", "tahapan"],
        planning: ["rencana", "merencanakan", "prioritas", "peluang", "jadwal", "timeline", "tahapan", "pic", "koordinasi", "alokasi", "sumber daya", "target", "monitoring"],
        collaboration: ["kolaborasi", "kerja sama", "kerjasama", "koordinasi", "sinergi", "lintas", "tim", "bersama", "libatkan", "mitra", "dukung", "selaras", "hubungan"],
        fostering: ["kolaborasi", "kerja sama", "kerjasama", "rekan", "tim", "bantu", "dukung", "komunikasi", "bersama", "lintas"],
        partnerships: ["mitra", "kerja sama", "kerjasama", "kolaborasi", "sinergi", "lintas", "stakeholder", "win-win", "eksternal", "internal", "selaras", "hubungan", "dukung"],
        quality: ["teliti", "akurat", "akurasi", "standar", "sop", "cek", "verifikasi", "error", "kesalahan", "kualitas", "audit", "zero", "checklist"],
        standards: ["standar", "sop", "kepatuhan", "mutu", "kualitas", "teliti", "prosedur", "audit", "kontrol", "zero"],
        adaptability: ["adaptasi", "ubah", "perubahan", "mendadak", "fleksibel", "sesuai", "menyesuaikan", "baru", "cepat", "transisi"],
        improvement: ["perbaikan", "tingkat", "inovasi", "baru", "efektif", "cepat", "pangkas", "proses", "solusi", "efisien", "peluang", "manfaat"],
        change: ["perubahan", "transformasi", "transisi", "sosialisasi", "dukung", "adaptasi", "komunikasi", "resistensi", "respons", "pandangan", "manfaat"],
        inspiring: ["inspirasi", "motivasi", "semangat", "visi", "teladan", "dorong", "apresiasi", "tim", "percaya diri"],
        driving: ["target", "hasil", "kpi", "capai", "tuntas", "eksekusi", "komitmen", "prestasi", "peluang", "prioritas", "diharapkan"],
        innovation: ["inovasi", "inovatif", "ide", "pendekatan", "baru", "berbeda", "kreatif", "terobosan", "eksplorasi", "solusi", "perbaikan", "peluang", "manfaat"]
      };

      const stopWords = new Set(["yang", "dan", "atau", "dengan", "untuk", "dalam", "pada", "dari", "secara", "agar", "serta", "dapat", "oleh", "tetap", "lebih", "sangat", "kerja", "tugas", "hasil", "jelas", "nyata", "tepat", "baik", "cara", "anda"]);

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
        const needsMetric = /(terukur|angka|sla|biaya|efisiensi|metrik|zero-error|zero-defect)/i.test(indLower);
        const needsSelf = /(pribadi|'saya'|"saya")/i.test(indLower);
        let matched = hits >= 2;
        if (needsMetric) matched = hasNumbers && (hasResultWord || hits >= 1);
        if (needsSelf) matched = hasFirstPerson && hasActionVerb;

        return { text: ind, matched };
      });

      const matchedIndCount = indicatorResults.filter((r) => r.matched).length;
      const totalIndCount = Math.max(1, indicatorResults.length);

      const starScore =
        (hasSituation ? 10 : 3) +
        (hasTask ? 8 : 2) +
        (hasAction ? 14 : hasFirstPerson ? 8 : 2) +
        (hasResult ? 13 : hasResultWord || hasNumbers ? 7 : 2);

      const relScore = Math.round((matchedIndCount / totalIndCount) * 35);
      const elabScore = totalWords >= 80 ? 20 : totalWords >= 55 ? 16 : totalWords >= 35 ? 11 : 6;

      let score = starScore + relScore + elabScore;
      if (totalWords < 10) score = Math.min(score, 24);
      if (matchedIndCount === 0) score = Math.min(score, 48);
      if (isSpammy) score = Math.min(score, 32);
      score = Math.min(98, Math.max(20, score));

      const probingList = [];
      if (isSpammy) probingList.push("Terdeteksi banyak pengulangan kata. Tuliskan pengalaman kerja nyata dengan kalimat yang runtut dan variatif.");
      if (matchedIndCount === 0) probingList.push(`Isi cerita Anda belum relevan dengan kompetensi <strong>${item.competency}</strong>. Fokuskan cerita pada perilaku yang diminta pada poin-poin pertanyaan di sebelah kiri.`);
      if (!hasSituation) probingList.push("<strong>Situation (S):</strong> Jelaskan konteks masalah/tantangan nyata yang terjadi (kapan, di unit mana, apa kendalanya).");
      if (!hasTask) probingList.push("<strong>Task (T):</strong> Pertegas peran dan tanggung jawab spesifik Anda dalam situasi tersebut.");
      if (!hasFirstPerson) probingList.push("<strong>Action (A):</strong> Perjelas kontribusi pribadi Anda menggunakan kata <em>'Saya...'</em> (bukan hanya 'kami/tim').");
      else if (!hasActionVerb) probingList.push("<strong>Action (A):</strong> Sebutkan langkah konkret yang Anda lakukan sesuai poin pertanyaan.");
      if (!hasNumbers) probingList.push("<strong>Result (R — Metrik):</strong> Cantumkan angka dampak terukur (persentase perbaikan, rupiah, jumlah berkas, atau SLA hari).");
      else if (!hasResultWord) probingList.push("<strong>Result (R — Dampak):</strong> Tegaskan hasil akhir yang berubah setelah tindakan Anda (meningkat/menurun/berhasil).");

      const missedInds = indicatorResults.filter((r) => !r.matched).map((r) => r.text);
      if (missedInds.length > 0 && matchedIndCount > 0) {
        probingList.push(`Poin kompetensi yang belum tampak jelas di tulisan Anda: <em>${missedInds.join("; ")}</em>.`);
      }

      return {
        totalWords,
        hasSituation,
        hasTask,
        hasFirstPerson,
        hasAction,
        hasNumbers,
        hasResultWord,
        hasResult,
        indicatorResults,
        matchedIndCount,
        totalIndCount,
        starScore,
        relScore,
        elabScore,
        isSpammy,
        score,
        probingList
      };
    }

    function finalizeAllCapScores() {
      if (!state.flowResults.capTelemetry) state.flowResults.capTelemetry = [];
      items.forEach((it, i) => {
        const txt = String(drafts[i] || "").trim();
        if (!evalCache[i]) {
          const local = txt.length >= 15 ? analyzeCapLocally(it, txt) : null;
          if (local) {
            evalCache[i] = { local, ai: null };
            scores[i] = local.score;
          } else {
            scores[i] = 0;
          }
        }
        const ev = evalCache[i];
        const finalSc = ev ? (ev.ai && ev.ai.score100 ? Math.round((ev.local.score + Number(ev.ai.score100)) / 2) : ev.local.score) : 0;
        scores[i] = finalSc;
        state.flowResults.capTelemetry[i] = ev
          ? {
              competency: it.competency,
              question: it.question,
              answerExcerpt: txt ? (txt.length > 210 ? `${txt.slice(0, 207)}...` : txt) : "",
              words: ev.local.totalWords,
              hasSituation: ev.local.hasSituation,
              hasTask: ev.local.hasTask,
              hasFirstPerson: ev.local.hasFirstPerson,
              hasAction: ev.local.hasAction,
              hasNumbers: ev.local.hasNumbers,
              hasResultWord: ev.local.hasResultWord,
              matchedIndCount: ev.local.matchedIndCount,
              totalIndCount: ev.local.totalIndCount,
              isSpammy: ev.local.isSpammy,
              barsLevel: +(1 + (finalSc / 100) * 4).toFixed(1),
              probingList: ev.local.probingList || [],
              aiFeedback: ev.ai && (ev.ai.summary || ev.ai.feedback) ? String(ev.ai.summary || ev.ai.feedback).slice(0, 260) : "",
              score: finalSc
            }
          : { competency: it.competency, question: it.question, answerExcerpt: "", words: 0, barsLevel: 1.0, probingList: ["Pertanyaan belum dijawab — siapkan cerita STAR terukur untuk verifikasi di Virtual Office."], score: 0 };
      });
      const answeredScores = scores.filter((s) => typeof s === "number" && s > 0);
      const avgCap = answeredScores.length
        ? Math.round(scores.reduce((a, b) => a + (Number(b) || 0), 0) / items.length)
        : 0;
      state.flowResults.cap = avgCap;
      state.preAssessment.capDone = true;
      items.forEach((it) => {
        if (it.baseId && it.variantId) markBod5BankSeen(`cap_${it.baseId}`, [it.variantId]);
      });
      if (!isFull) {
        markBod5BankSeen(`cap_quick_${gradeId}`, items.map((it) => it.baseId || it.id));
      }
      if (state.preFlow) state.preFlow.capEnd = new Date().toLocaleString("id-ID");
      persistPreProgress(gradeId);
      try {
        localStorage.removeItem(draftKey);
      } catch {}
      trackActivity("ASSESSMENT", `Selesai CAP ${gradeId}`, `Menyelesaikan ${answeredScores.length}/${items.length} pertanyaan CAP (${gradeId}) dengan skor rata-rata ${avgCap}/100.`, { gradeId, score: avgCap });
      return avgCap;
    }

    startTimer(capDurationSec, "capTimer", () => {
      const hasAnyAnswer = drafts.some((d) => String(d || "").trim().length >= 15);
      if (!hasAnyAnswer) {
        if (window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
          window.SimetaDialog.alert({
            variant: "warning",
            icon: "clock",
            badge: "WAKTU SESI HABIS",
            title: "Belum Ada Jawaban Tersimpan",
            message: "Waktu sesi CAP berakhir sebelum ada jawaban yang diisikan. Sesi tidak dikunci dengan nilai 0 sehingga Anda dapat mengulang kembali dari awal.",
            confirmText: "Kembali ke Lobby"
          });
        }
        if (state.inPreLobby) {
          state.preFlow.step = "lobby";
          openPreAssessmentLobby(gradeId);
        } else {
          renderHome();
        }
        return;
      }
      finalizeAllCapScores();
      finishedAll = true;
      draw();
    });

    function draw() {
      if (finishedAll) {
        const endTimeStr = new Date().toLocaleString("id-ID");
        const avgCap = Number(state.flowResults.cap) || 0;
        const tel = state.flowResults.capTelemetry || [];
        const capDetailHtml =
          window.SimetaAI && typeof window.SimetaAI.renderCapDetailHtml === "function"
            ? window.SimetaAI.renderCapDetailHtml(avgCap, tel, gradeId)
            : "";
        const continuityHtml =
          window.SimetaAI && typeof window.SimetaAI.renderContinuitySynthesisHtml === "function"
            ? window.SimetaAI.renderContinuitySynthesisHtml({
                personality: state.flowResults.personality || null,
                cap: avgCap,
                capTelemetry: tel,
                gradeId
              })
            : "";
        root.innerHTML = `
          <div class="card">
            <div class="feedback-box info" style="margin-top:0;margin-bottom:16px;">
              <strong>✓ Evaluasi Career Achievement Portfolio (CAP) Tersimpan!</strong> Berikut rincian lengkap struktur <strong>STAR</strong>, skor per kompetensi, serta keterhubungannya dengan profil kepribadian (OCEAN) dan pembuktian di <strong>Virtual Office</strong>.
            </div>
            <div class="simeta-done-card" style="padding:20px 24px;margin-bottom:16px;">
              <h2 style="color:var(--primary);margin-bottom:6px;">Hasil Evaluasi CAP — ${gradeId}</h2>
              <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:10px;">
                Seluruh <strong>${items.length} Pertanyaan</strong> Career Achievement Portfolio (CAP) telah dievaluasi menggunakan standar <strong>STAR &amp; BARS (${gradeId})</strong>.
              </p>
              <div class="score-big" style="margin-bottom:10px;">${avgCap}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
              <div style="display:flex;justify-content:center;gap:36px;font-size:12.5px;color:var(--text);flex-wrap:wrap;">
                <div><strong>Mulai:</strong> ${startTimeStr}</div>
                <div><strong>Selesai:</strong> ${endTimeStr}</div>
              </div>
            </div>

            ${capDetailHtml}
            ${continuityHtml}

            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-dark" id="btnPrintCapDetail">🖨️ Cetak / Simpan PDF Hasil CAP</button>
              <button class="btn btn-accent" id="btnCapFinalNext" style="min-width:220px;">
                ${state.inPreLobby ? "Lanjut ke Lobi &amp; Masuk Virtual Office →" : "Next →"}
              </button>
            </div>
          </div>
        `;
        const bPrintCap = document.getElementById("btnPrintCapDetail");
        if (bPrintCap) bPrintCap.addEventListener("click", () => window.print());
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
      const curText = drafts[idx] || "";
      const curWords = curText.trim() ? curText.trim().split(/\s+/).length : 0;
      const filledCount = drafts.filter((d) => String(d || "").trim().length >= 30).length;
      const ringPct = Math.round(((idx + 1) / items.length) * 100);
      const ringR = 13;
      const ringCirc = 2 * Math.PI * ringR;
      const ringDash = ((ringPct / 100) * ringCirc).toFixed(1);
      const curEval = evalCache[idx];
      const bulletsHtml =
        Array.isArray(item.bullets) && item.bullets.length
          ? `<ul class="cap-real-bullets">${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
          : "";

      const prevCapTimer = document.getElementById("capTimer")?.textContent || initialCapTimerStr;
      root.innerHTML = `
        <div class="card cap-real-shell">
          <!-- Authentic Top Header matching [Askrindo] Pre Assessment -->
          <div class="cap-real-header">
            <div>
              <span class="grade-badge">${gradeId === "BOD-5" ? "[Askrindo] Virtual Assessment BOD-5" : `[Askrindo] Pre Assessment ${gradeId}`} • ${isFull ? `Versi Lengkap (${items.length} Soal)` : `Versi Singkat (${items.length}/${fullPool.length} Soal)`}</span>
              <h2 class="cap-real-title">Career Achievement Portfolio (CAP)</h2>
              <div class="cap-real-sub">Kompetensi Target: <strong>${item.competency}</strong> • ${data.title}</div>
            </div>
            <div class="cap-real-meta-right">
              <div class="cap-real-counter">
                <strong>${idx + 1} dari ${items.length} Pertanyaan</strong>
                <svg viewBox="0 0 34 34" width="30" height="30" aria-hidden="true">
                  <circle cx="17" cy="17" r="${ringR}" fill="none" stroke="#e2e8f0" stroke-width="3.4"/>
                  <circle cx="17" cy="17" r="${ringR}" fill="none" stroke="#c8372d" stroke-width="3.4" stroke-linecap="round"
                    stroke-dasharray="${ringDash} ${ringCirc.toFixed(1)}" transform="rotate(-90 17 17)"/>
                </svg>
              </div>
              ${window.NetMonitor ? window.NetMonitor.badgeHtml() : `<span class="pill ${navigator.onLine ? "pill-green" : "pill-red"}" style="border:1px solid currentColor;">Koneksi: ${navigator.onLine ? "normal" : "terputus"}</span>`}
            </div>
          </div>

          <!-- Authentic Amber Time Strip -->
          <div class="cap-real-alert-bar">
            <span>⚠ Sesi CAP berlangsung • <strong>${filledCount}/${items.length}</strong> pertanyaan terisi (Auto-Save aktif)</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:12px;">Sisa Waktu:</span>
              <div class="timer-pill" id="capTimer" style="padding:3px 10px;font-size:12.5px;">${prevCapTimer}</div>
            </div>
          </div>

          <!-- Numbered Question Stepper -->
          <div class="cap-real-stepper" role="tablist" aria-label="Navigasi Pertanyaan CAP">
            ${items
              .map((it, i) => {
                const isAct = i === idx;
                const isFilled = String(drafts[i] || "").trim().length >= 30;
                const evSc = evalCache[i] ? scores[i] : null;
                return `
                  <button type="button" class="cap-step-pill ${isAct ? "active" : ""} ${isFilled ? "filled" : ""}" data-cap-jump="${i}" title="Soal ${i + 1}: ${it.competency}">
                    <span class="num">${i + 1}</span>
                    <span class="lbl">${it.competency.split("&")[0].trim()}</span>
                    ${evSc ? `<span class="sc">${evSc}</span>` : isFilled ? `<span class="chk">✓</span>` : ""}
                  </button>
                `;
              })
              .join("")}
          </div>

          <!-- Exact Verbatim Tips Box from Real Assessment (Slide 21: 3 tahun terakhir) -->
          <div class="cap-real-tips">
            <em><strong>Tips:</strong> Gunakan contoh pengalaman kerja nyata yang relevan dalam <strong>3 tahun terakhir</strong>, serta ceritakan secara konkret apa yang terjadi, peran yang Anda jalankan, langkah pribadi (<strong>"Saya..."</strong>) yang Anda ambil, dan hasil terukur yang berhasil dicapai. Semakin spesifik dan lengkap jawaban Anda, semakin baik gambaran yang dapat diperoleh dari pengalaman kerja Anda!</em>
          </div>

          <!-- Authentic 2-Column Split Question & Answer Stage -->
          <div class="cap-real-split">
            <div class="cap-real-prompt-col">
              <div class="cap-comp-tag">SOAL ${idx + 1} • ${item.competency}</div>
              <p class="cap-real-prompt-text">${item.prompt}</p>
              ${bulletsHtml}
            </div>
            <div class="cap-real-answer-col">
              <textarea
                class="cap-real-textarea"
                id="capEssayInput"
                placeholder="Ceritakan pengalaman nyata Anda di sini (Situasi, Peran, Langkah Konkret 'Saya...', dan Hasil Terukur sesuai poin-poin di samping)..."
              >${escH(curText)}</textarea>
              <div class="cap-real-save-row">
                <span id="capWordCount" class="cap-word-counter">${curWords} kata</span>
                <span id="capSaveBadge" class="cap-saved-badge">${curText.trim() ? saveStateText : "Siap mengetik"}</span>
              </div>
            </div>
          </div>

          <!-- Authentic Bottom Navigation Row + AI STAR Coach -->
          <div class="cap-real-nav-bar">
            <button type="button" class="btn btn-outline-dark" id="btnCapPrev" ${idx === 0 ? "disabled" : ""}>
              ← Sebelumnya
            </button>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
              <button type="button" class="btn btn-outline-dark" id="btnEvalCap" style="border-color:#7c3aed;color:#6d28d9;">
                ✨ Evaluasi AI &amp; STAR Soal Ini
              </button>
              <button type="button" class="btn cap-btn-next-real" id="btnCapNextOrFinish">
                ${idx + 1 < items.length ? "Selanjutnya →" : "Selesaikan & Evaluasi Semua →"}
              </button>
            </div>
          </div>

          <!-- Inline AI STAR & Competency Evaluation Panel (when evaluated) -->
          ${curEval ? renderCapEvalPanel(item, curEval.local, curEval.ai) : ""}
        </div>
      `;

      const ta = document.getElementById("capEssayInput");
      const wcEl = document.getElementById("capWordCount");
      const svEl = document.getElementById("capSaveBadge");
      if (ta) {
        ta.addEventListener("input", () => {
          drafts[idx] = ta.value;
          const w = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
          if (wcEl) wcEl.textContent = `${w} kata`;
          if (svEl) {
            svEl.textContent = "Menyimpan...";
            svEl.classList.add("saving");
          }
          clearTimeout(saveDebounce);
          saveDebounce = setTimeout(() => {
            persistDrafts();
            saveStateText = "✓ Tersimpan";
            if (svEl) {
              svEl.textContent = "✓ Tersimpan";
              svEl.classList.remove("saving");
            }
          }, 320);
        });
      }

      document.querySelectorAll("[data-cap-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (ta) drafts[idx] = ta.value;
          persistDrafts();
          idx = Number(btn.getAttribute("data-cap-jump"));
          draw();
        });
      });

      const btnPrev = document.getElementById("btnCapPrev");
      if (btnPrev) {
        btnPrev.addEventListener("click", () => {
          if (ta) drafts[idx] = ta.value;
          persistDrafts();
          if (idx > 0) {
            idx--;
            draw();
          }
        });
      }

      const btnEval = document.getElementById("btnEvalCap");
      if (btnEval) {
        btnEval.addEventListener("click", async () => {
          if (ta) drafts[idx] = ta.value;
          persistDrafts();
          const textNow = String(drafts[idx] || "").trim();
          if (textNow.length < 40) {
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
          btnEval.disabled = true;
          btnEval.textContent = "🧠 AI Assessor Menganalisis STAR & BARS...";
          const local = analyzeCapLocally(item, textNow);
          let aiFb = null;
          if (window.SimetaAI && typeof window.SimetaAI.evaluateSingleExercise === "function") {
            aiFb = await window.SimetaAI.evaluateSingleExercise({
              type: "Career Achievement Portfolio (CAP — STAR)",
              prompt: buildFullPrompt(item),
              competency: item.competency,
              answerText: textNow,
              gradeId,
              indicators: item.indicators || []
            });
          }
          evalCache[idx] = { local, ai: aiFb };
          scores[idx] = aiFb && aiFb.score100 ? Math.round((local.score + Number(aiFb.score100)) / 2) : local.score;
          draw();
        });
      }

      const btnNext = document.getElementById("btnCapNextOrFinish");
      if (btnNext) {
        btnNext.addEventListener("click", async () => {
          if (ta) drafts[idx] = ta.value;
          persistDrafts();
          if (idx + 1 < items.length) {
            idx++;
            draw();
            return;
          }
          const emptyNums = items
            .map((_, i) => (String(drafts[i] || "").trim().length < 30 ? i + 1 : null))
            .filter(Boolean);
          if (emptyNums.length > 0) {
            const ok = await window.SimetaDialog.confirm({
              variant: "warning",
              icon: "warning",
              badge: "CEK KELENGKAPAN CAP",
              title: `${emptyNums.length} Pertanyaan Belum Terisi Lengkap`,
              message: `Pertanyaan nomor ${emptyNums.join(", ")} masih kosong atau terlalu singkat (< 30 karakter). Apakah Anda yakin ingin mengakhiri dan menilai seluruh sesi CAP sekarang?`,
              cancelText: "Kembali & Lengkapi",
              confirmText: "Ya, Selesaikan CAP"
            });
            if (!ok) {
              idx = emptyNums[0] - 1;
              draw();
              return;
            }
          }
          clearTimer();
          finalizeAllCapScores();
          finishedAll = true;
          draw();
        });
      }
    }

    function renderCapEvalPanel(item, local, aiCapFeedback) {
      const displayScore =
        aiCapFeedback && aiCapFeedback.score100
          ? Math.round((local.score + Number(aiCapFeedback.score100)) / 2)
          : local.score;

      return `
        <div class="cap-eval-drawer">
          <div class="feedback-box" style="margin-top:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <strong>Evaluasi Bukti Perilaku CAP — Analisis STAR &amp; Kompetensi (${item.competency})</strong>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
                  Jumlah kata: <strong>${local.totalWords}</strong> • Indikator terbukti: <strong>${local.matchedIndCount}/${local.totalIndCount}</strong> • Rincian: STAR ${local.starScore}/45 · Relevansi ${local.relScore}/35 · Elaborasi ${local.elabScore}/20
                </div>
              </div>
              <div class="score-big">${displayScore}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            </div>
            <div class="tag-row" style="margin-top:10px;">
              <span class="tag" style="background:${local.hasSituation ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${local.hasSituation ? "#065f46" : "#991b1b"};">${local.hasSituation ? "✓" : "✕"} S: Situasi</span>
              <span class="tag" style="background:${local.hasTask ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${local.hasTask ? "#065f46" : "#991b1b"};">${local.hasTask ? "✓" : "✕"} T: Peran/Tugas</span>
              <span class="tag" style="background:${local.hasAction ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${local.hasAction ? "#065f46" : "#991b1b"};">${local.hasAction ? "✓" : "✕"} A: Tindakan ("Saya")</span>
              <span class="tag" style="background:${local.hasResult ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${local.hasResult ? "#065f46" : "#991b1b"};">${local.hasResult ? "✓" : "✕"} R: Hasil + Angka</span>
            </div>
          </div>
          <div class="rubric-grid">
            ${local.indicatorResults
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
            local.probingList.length > 0
              ? `<div class="feedback-box warn" style="margin-top:14px;">
                   <strong>Catatan Probing Asesor SIMETA (Anda masih dapat menyempurnakan jawaban di atas):</strong>
                   <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
                     ${local.probingList.map((p) => `<li>${p}</li>`).join("")}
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
        </div>
      `;
    }

    draw();
  }

  // ======================== PRE-ASSESSMENT PERSONALITY TEST — DRAG & DROP OCEAN (SIMETA FORMAT) ========================
  function renderOceanPersonality(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const startTimeStr = new Date().toLocaleString("id-ID");

    // Mode Penuh = 24 halaman x 5 pernyataan = 120 soal (45 menit); Latihan = 3 halaman x 5 = 15 soal
    const targetPages = isFull ? 24 : 3;
    const dimsList = ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"];
    const extraBank = Array.isArray(window.SIMETA_PERSONALITY_BANK) ? window.SIMETA_PERSONALITY_BANK : [];
    const combinedPersonality = [...(data.personality || []), ...extraBank];
    const byDim = {};
    dimsList.forEach((d) => {
      const dimPool = combinedPersonality.filter((it) => it.dim === d);
      byDim[d] = pickUnseenFromBank(`dive_${gradeId}_${d}`, dimPool, targetPages);
    });
    const pages = [];
    for (let p = 0; p < targetPages; p++) {
      const group = dimsList.map((d) => byDim[d][p]).filter(Boolean);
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
      const sortedDims = Object.entries(dimScore).sort((a, b) => b[1] - a[1]);
      state.flowResults.personality = {
        overall: Math.round(total / 5),
        dimensions: dimScore,
        topDim: sortedDims[0] ? { name: sortedDims[0][0], score: sortedDims[0][1] } : null,
        lowestDim: sortedDims[sortedDims.length - 1] ? { name: sortedDims[sortedDims.length - 1][0], score: sortedDims[sortedDims.length - 1][1] } : null,
        itemsAnswered: pages.length * 5,
        mode: isFull ? "full" : "quick",
        completedAt: new Date().toLocaleString("id-ID")
      };
      state.preAssessment.personalityDone = true;
      state.preAssessment.focusArea = lowestDim;
      dimsList.forEach((d) => {
        if (Array.isArray(byDim[d]) && byDim[d].length) {
          markBod5BankSeen(`dive_${gradeId}_${d}`, byDim[d].map((x) => x.id));
        }
      });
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
            <div class="simeta-done-card" style="padding:32px 24px;">
              <h2 style="color:var(--primary);letter-spacing:0.5px;margin-bottom:10px;">SELAMAT DATANG</h2>
              <p style="font-size:14px;color:var(--text-muted);max-width:560px;margin:0 auto 20px;">
                Selamat datang di aktivitas <strong>Tes Kepribadian 5-Dimensi (SIMETA-5P)</strong>.
                Tes ini bertujuan untuk memahami kecenderungan perilaku dan kepribadian Anda berdasarkan 5 dimensi <strong>OCEAN</strong>
                (${isFull ? `<strong>120 pernyataan</strong> / 24 halaman, waktu <strong>45 menit</strong>` : `<strong>15 pernyataan</strong> / 3 halaman`}).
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
        const pRes = state.flowResults.personality || {};
        const oceanHtml =
          window.SimetaAI && typeof window.SimetaAI.renderPersonalityProfileHtml === "function"
            ? window.SimetaAI.renderPersonalityProfileHtml(pRes, gradeId)
            : "";
        root.innerHTML = `
          <div class="card">
            <div class="feedback-box info" style="margin-top:0;margin-bottom:16px;">
              <strong>✓ Hasil Personality Test (SIMETA-5P / OCEAN) Telah Direkam!</strong> Profil di bawah ini menggambarkan kecenderungan perilaku alami Anda dan menjadi acuan observasi asesor pada tahap <strong>CAP</strong> serta <strong>Simulasi Virtual Office</strong>.
            </div>
            <div class="simeta-done-card" style="padding:18px 22px;margin-bottom:16px;">
              <h2 style="color:var(--primary);margin-bottom:6px;">Hasil Diagnosa Kepribadian Kerja (${pRes.itemsAnswered || pages.length * 5} Pernyataan)</h2>
              <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:10px;">
                Fokus prioritas observasi untuk simulasi lanjutan: <strong style="color:var(--primary);">${state.preAssessment.focusArea}</strong>
              </p>
              <div style="display:flex;justify-content:center;gap:36px;font-size:12.5px;color:var(--text);flex-wrap:wrap;">
                <div><strong>Mulai:</strong> ${startTimeStr}</div>
                <div><strong>Selesai:</strong> ${endTimeStr}</div>
              </div>
            </div>

            ${oceanHtml}

            <div class="memo-box" style="border-left-color:#0077B6;background:#f0f9ff;margin-bottom:16px;">
              <h4 style="margin:0 0 6px;color:#002B49;">🔗 Keterhubungan ke Tahap Berikutnya (CAP &amp; Virtual Office)</h4>
              <p style="margin:0;font-size:13px;line-height:1.55;">
                Pada tahap berikutnya (<strong>CAP</strong> dan <strong>Virtual Office</strong>), asesor memverifikasi apakah kekuatan <strong>${(pRes.topDim && pRes.topDim.name) || "Kepribadian Utama"}</strong> benar-benar menghasilkan dampak kinerja nyata, serta bagaimana Anda mengelola area observasi <strong>${state.preAssessment.focusArea}</strong> saat menghadapi tekanan Email, Chat, Live Call, dan penyusunan Dokumen Kerja.
              </p>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-dark" id="btnPrintOceanResult">🖨️ Cetak / Simpan PDF Profil OCEAN</button>
              <button class="btn btn-accent" id="btnOceanFinalNext" style="min-width:220px;">
                ${state.inPreLobby ? "Lanjut ke Lobi &amp; Kerjakan CAP →" : "Next →"}
              </button>
            </div>
          </div>
        `;
        const bPrintOc = document.getElementById("btnPrintOceanResult");
        if (bPrintOc) bPrintOc.addEventListener("click", () => window.print());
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
              ${!isSample && isFull ? `<div class="timer-pill" id="oceanTimer">45:00</div>` : ""}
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
          if (isFull) startTimer(2700, "oceanTimer", computeOceanResults);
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

  // ======================== PSYCHOMETRIC / CORE COGNITIVE TEST (BOD-5 — 4 BAGIAN) ========================
  function renderPsychometric(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const isFull = state.examMode === "full";
    const sections = Array.isArray(data.cognitiveSections) && data.cognitiveSections.length > 0 ? data.cognitiveSections : null;

    if (sections) {
      const startedLabel = new Date().toLocaleString("id-ID");
      let step = "intro"; // intro | divider | quiz | done
      let secIdx = 0;
      let samplePicked = null;
      let preparedSections = sections.map((sec) => ({
        ...sec,
        items: pickUnseenFromBank(
          `core_${sec.id}`,
          sec.questions,
          isFull ? Math.min(5, sec.questions.length) : Math.min(4, sec.questions.length)
        ).map(shuffleQuizOptions),
        answers: {}
      }));
      let sectionResults = [];
      let endedLabel = "-";

      function finalizeSection() {
        clearTimer();
        const cur = preparedSections[secIdx];
        markBod5BankSeen(`core_${cur.id}`, cur.items.map((q) => q.id));
        let secCorrect = 0;
        const missed = [];
        cur.items.forEach((q) => {
          const picked = cur.answers[q.id];
          if (picked === q.answer) secCorrect++;
          else missed.push(`${cur.dimension}: ${q.question.slice(0, 52)}...`);
        });
        sectionResults.push({
          code: cur.code,
          dimension: cur.dimension,
          correct: secCorrect,
          total: cur.items.length,
          pct: Math.round((secCorrect / Math.max(1, cur.items.length)) * 100),
          missed
        });

        if (secIdx + 1 < preparedSections.length) {
          secIdx++;
          samplePicked = null;
          step = "divider";
          drawCore();
        } else {
          endedLabel = new Date().toLocaleString("id-ID");
          const totalCorrect = sectionResults.reduce((s, r) => s + r.correct, 0);
          const totalItems = sectionResults.reduce((s, r) => s + r.total, 0);
          const missedAspects = sectionResults.filter((r) => r.pct < 75).map((r) => `${r.dimension} (${r.correct}/${r.total})`);
          const finalPct = Math.round((totalCorrect / Math.max(1, totalItems)) * 100);
          state.flowResults.psychometric = finalPct;
          state.flowResults.psychometricTelemetry = {
            correctCount: totalCorrect,
            totalItems,
            missedAspects,
            sectionScores: sectionResults.map((r) => ({ code: r.code, dimension: r.dimension, correct: r.correct, total: r.total, pct: r.pct }))
          };
          if (state.preFlow) state.preFlow.coreEnd = endedLabel;
          persistPreProgress(gradeId);
          step = "done";
          drawCore();
        }
      }

      function drawCore() {
        if (step === "intro") {
          const totalQ = preparedSections.reduce((s, sec) => s + sec.items.length, 0);
          root.innerHTML = `
            <div class="card">
              <div class="assess-header">
                <div>
                  <span class="grade-badge emerald">${data.title} • CORE — Cognitive Ability (4 Bagian)</span>
                  <h2 style="font-size:21px;color:var(--primary);">Laman Awal &amp; Instruksi Pengerjaan — CORE</h2>
                  <div style="font-size:13px;color:var(--text-muted);">Tes Penalaran Kognitif terbagi menjadi <strong>4 bagian terpisah</strong> dengan batas waktu masing-masing (${totalQ} butir total).</div>
                </div>
                <span class="pill pill-green">● Connection: normal</span>
              </div>

              <div class="feedback-box info" style="margin-top:0;">
                <strong>Aturan Pengerjaan CORE (Sesuai Panduan Virtual Assessment BOD-5):</strong>
                <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.65;">
                  <li>Terdiri dari 4 bagian terwaktu: <strong>BAGIAN I (Kecepatan Daya Pikir)</strong>, <strong>BAGIAN II (Kemampuan Verbal)</strong>, <strong>BAGIAN III (Kemampuan Numerik)</strong>, dan <strong>BAGIAN IV (Kemampuan Abstrak)</strong>.</li>
                  <li>Di antara setiap bagian terdapat <strong>halaman jeda &amp; contoh soal latihan</strong> agar Anda dapat menarik napas sejenak sebelum timer bagian berikutnya berjalan.</li>
                  <li><strong>Timer mulai berjalan otomatis</strong> begitu halaman soal dibuka. Jika waktu habis, jawaban yang sudah dipilih otomatis tersimpan dan Anda <strong>tidak dapat kembali</strong> ke bagian sebelumnya.</li>
                  <li>Siapkan kertas coretan &amp; pulpen terutama untuk Bagian III (Numerik) dan Bagian IV (Abstrak).</li>
                </ul>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:14px 0;">
                ${preparedSections
                  .map(
                    (s) => `
                  <div style="padding:12px;border-radius:10px;border:1px solid var(--border);background:var(--ent-surface-subtle,#f8fafc);">
                    <div style="font-size:11px;font-weight:800;color:var(--primary-light);">${s.code}</div>
                    <div style="font-size:13.5px;font-weight:700;color:var(--primary);margin-top:2px;">${s.dimension}</div>
                    <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${s.items.length} soal • Waktu ${Math.round((isFull ? s.fullSec : s.quickSec) / 60)} menit</div>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div style="display:flex;justify-content:flex-end;margin-top:16px;">
                <button class="btn btn-emerald" id="btnCoreStartIntro">Lanjut ke Contoh Pengerjaan BAGIAN I →</button>
              </div>
            </div>
          `;
          document.getElementById("btnCoreStartIntro").addEventListener("click", () => {
            step = "divider";
            drawCore();
          });
          return;
        }

        if (step === "divider") {
          const cur = preparedSections[secIdx];
          const secMinutes = Math.round((isFull ? cur.fullSec : cur.quickSec) / 60);
          root.innerHTML = `
            <div class="card">
              <div class="assess-header">
                <div>
                  <span class="grade-badge amber">${cur.code} DARI 4 • JEDA &amp; CONTOH PENGERJAAN</span>
                  <h2 style="font-size:20px;color:var(--primary);">${cur.title}</h2>
                  <div style="font-size:13px;color:var(--text-muted);">${cur.items.length} Pertanyaan • Batas Waktu: <strong>${secMinutes} menit</strong> (Timer belum berjalan)</div>
                </div>
                <span class="pill" style="background:#f1f5f9;color:var(--primary);">Bagian ${secIdx + 1} / 4</span>
              </div>

              <div class="feedback-box info" style="margin-top:0;font-size:13px;">
                <strong>Instruksi ${cur.code}:</strong> ${cur.instruction}
              </div>

              <div class="memo-box" style="margin-top:14px;">
                <div style="font-size:11.5px;font-weight:800;color:#b45309;margin-bottom:6px;">📝 CONTOH PENGERJAAN (TIDAK DINILAI)</div>
                <p style="font-size:14.5px;font-weight:700;color:var(--primary);margin-bottom:10px;">${cur.sample.question}</p>
                <div class="option-list">
                  ${cur.sample.options
                    .map((opt, oi) => {
                      let cls = "option-item";
                      if (samplePicked !== null) {
                        if (oi === cur.sample.answer) cls += " correct";
                        else if (oi === samplePicked) cls += " wrong";
                      }
                      return `<div class="${cls}" data-core-sample="${oi}"><div class="option-key">${String.fromCharCode(65 + oi)}</div><div>${opt}</div></div>`;
                    })
                    .join("")}
                </div>
                ${
                  samplePicked !== null
                    ? `<div style="margin-top:10px;font-size:12.5px;color:#065f46;background:#ecfdf5;padding:8px 12px;border-radius:8px;border:1px solid #a7f3d0;">
                         <strong>${samplePicked === cur.sample.answer ? "✓ Tepat!" : "ℹ️ Pembahasan Contoh:"}</strong> ${cur.sample.explanation}
                       </div>`
                    : `<div style="margin-top:8px;font-size:12px;color:var(--text-muted);">Klik salah satu opsi di atas untuk mencoba contoh soal sebelum timer dimulai.</div>`
                }
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
                <span style="font-size:12px;color:var(--text-muted);">Setelah menekan Mulai, timer <strong>${secMinutes} menit</strong> langsung berjalan.</span>
                <button class="btn btn-primary" id="btnStartCoreSection">Mulai ${cur.code} (${cur.items.length} Soal) →</button>
              </div>
            </div>
          `;
          document.querySelectorAll("[data-core-sample]").forEach((el) => {
            el.addEventListener("click", () => {
              samplePicked = Number(el.getAttribute("data-core-sample"));
              drawCore();
            });
          });
          document.getElementById("btnStartCoreSection").addEventListener("click", () => {
            step = "quiz";
            const secDur = isFull ? cur.fullSec : cur.quickSec;
            drawCore();
            startTimer(secDur, "psyTimer", () => finalizeSection());
          });
          return;
        }

        if (step === "quiz") {
          const cur = preparedSections[secIdx];
          const answeredCount = cur.items.filter((q) => cur.answers[q.id] !== undefined).length;
          const allAnswered = answeredCount === cur.items.length;
          root.innerHTML = `
            <div class="card">
              <div class="assess-header">
                <div>
                  <span class="grade-badge emerald">${cur.code} / 4 • ${cur.dimension}</span>
                  <h2 style="font-size:19px;color:var(--primary);">${cur.title}</h2>
                  <div style="font-size:12.5px;color:var(--text-muted);">Pastikan seluruh soal pada bagian ini sudah terjawab sebelum melanjutkan.</div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
                    <span class="pill" style="background:#eff6ff;color:#1d4ed8;font-weight:700;">${answeredCount} of ${cur.items.length} Questions</span>
                    <span class="pill pill-green" style="font-size:11px;">● Connection: normal</span>
                  </div>
                  <div class="timer-pill" id="psyTimer">05:00</div>
                </div>
              </div>

              <div class="progress-bar-wrap" style="margin-bottom:16px;"><div class="progress-bar-fill" style="width:${Math.round((answeredCount / cur.items.length) * 100)}%"></div></div>

              ${cur.items
                .map(
                  (q, qi) => `
                <div style="margin-bottom:16px;padding:14px;border-radius:12px;border:1px solid ${cur.answers[q.id] !== undefined ? "#86efac" : "var(--border)"};background:var(--ent-surface,#fff);">
                  <div style="font-size:12px;font-weight:800;color:var(--primary-light);margin-bottom:4px;">Pertanyaan ${qi + 1} dari ${cur.items.length}</div>
                  <p style="font-size:14.5px;font-weight:600;color:var(--primary);margin-bottom:10px;line-height:1.55;">${q.question}</p>
                  <div class="option-list">
                    ${q.options
                      .map(
                        (opt, oi) => `
                      <div class="option-item ${cur.answers[q.id] === oi ? "selected" : ""}" data-cq="${q.id}" data-co="${oi}">
                        <div class="option-key">${String.fromCharCode(65 + oi)}</div>
                        <div>${opt}</div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              `
                )
                .join("")}

              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:16px;">
                <span style="font-size:12.5px;color:${allAnswered ? "#065f46" : "#b45309"};font-weight:600;">
                  ${allAnswered ? "✓ Seluruh soal pada bagian ini sudah terjawab." : `⚠ Masih ada ${cur.items.length - answeredCount} soal belum terjawab (wajib dijawab semua).`}
                </span>
                <button class="btn btn-emerald" id="btnFinishCoreSec" ${allAnswered ? "" : "disabled"}>
                  ${secIdx + 1 < preparedSections.length ? `Simpan ${cur.code} &amp; Lanjut ke BAGIAN ${secIdx + 2} →` : "Selesaikan Seluruh Tes CORE →"}
                </button>
              </div>
            </div>
          `;
          document.querySelectorAll("[data-cq]").forEach((el) => {
            el.addEventListener("click", () => {
              const qid = el.getAttribute("data-cq");
              const oi = Number(el.getAttribute("data-co"));
              cur.answers[qid] = oi;
              const prevTimerTxt = document.getElementById("psyTimer")?.textContent || "";
              drawCore();
              const tEl = document.getElementById("psyTimer");
              if (tEl && prevTimerTxt) tEl.textContent = prevTimerTxt;
            });
          });
          document.getElementById("btnFinishCoreSec").addEventListener("click", () => {
            if (!allAnswered) return;
            finalizeSection();
          });
          return;
        }

        // step === "done" — Authentic EnGauge Completion Screen
        const totalPct = state.flowResults.psychometric || 0;
        root.innerHTML = `
          <div class="card">
            <div class="assess-header">
              <div>
                <span class="grade-badge emerald">SELESAI • CORE — COGNITIVE ABILITY</span>
                <h2 style="font-size:21px;color:var(--primary);">Selesai! Jawaban CORE Anda Telah Tersimpan</h2>
                <div style="font-size:13px;color:var(--text-muted);">Ini adalah akhir dari pengerjaan aktivitas CORE (4 Bagian Penalaran Kognitif). Terima kasih atas kesediaan Anda.</div>
              </div>
              <div class="score-big">${totalPct}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            </div>

            <div class="tag-row" style="margin-bottom:14px;">
              <span class="tag">🕒 Mulai: <strong>${startedLabel}</strong></span>
              <span class="tag">✅ Selesai: <strong>${endedLabel}</strong></span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-bottom:16px;">
              ${sectionResults
                .map(
                  (r) => `
                <div style="padding:12px;border-radius:10px;border:1px solid var(--border);background:var(--ent-surface-subtle,#f8fafc);">
                  <div style="font-size:11px;font-weight:800;color:var(--primary-light);">${r.code}</div>
                  <div style="font-size:13.5px;font-weight:700;color:var(--primary);margin-top:2px;">${r.dimension}</div>
                  <div style="font-size:18px;font-weight:800;color:${r.pct >= 75 ? "#059669" : "#d97706"};margin-top:4px;">${r.pct}% <span style="font-size:12px;font-weight:600;color:var(--text-muted);">(${r.correct}/${r.total} benar)</span></div>
                </div>
              `
                )
                .join("")}
            </div>

            <div style="display:flex;justify-content:flex-end;">
              <button class="btn btn-emerald" id="btnCoreDoneNext">Lanjut ke Daftar Aktivitas →</button>
            </div>
          </div>
        `;
        document.getElementById("btnCoreDoneNext").addEventListener("click", () => {
          if (state.inPreLobby) {
            state.preFlow.step = "lobby";
            openPreAssessmentLobby(gradeId);
          } else if (state.fullFlow) nextInFlow();
          else renderReport();
        });
      }

      drawCore();
      return;
    }

    // Legacy fallback if grade has flat psychometric array
    const genPsy = window.DATA_GENERAL ? window.DATA_GENERAL.psychometric_general : [];
    const sourcePsy =
      state.unitFilter === "Umum (Perusahaan Simulasi)"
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
              <span class="grade-badge emerald">${data.title} • Cognitive Test (CORE)</span>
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
                } else if (i === selected) cls += " selected";
                return `<div class="${cls}" data-opt="${i}"><div class="option-key">${String.fromCharCode(65 + i)}</div><div>${opt}</div></div>`;
              })
              .join("")}
          </div>
          ${
            checked
              ? `<div class="feedback-box ${selected === q.answer ? "" : "warn"}"><strong>${selected === q.answer ? "✓ Tepat!" : "✕ Kurang Tepat."}</strong><p style="margin-top:6px;">${q.explanation}</p></div>
                 <div style="display:flex;justify-content:flex-end;margin-top:16px;"><button class="btn btn-primary" id="btnNextPsy">${idx + 1 < items.length ? "Butir Berikutnya" : "Lihat Hasil"}</button></div>`
              : `<div style="display:flex;justify-content:flex-end;margin-top:16px;"><button class="btn btn-primary" id="btnCheckPsy" ${selected === null ? "disabled" : ""}>Periksa</button></div>`
          }
        </div>
      `;
      if (!checked) {
        document.querySelectorAll("[data-opt]").forEach((el) => {
          el.addEventListener("click", () => { selected = Number(el.getAttribute("data-opt")); draw(); });
        });
        document.getElementById("btnCheckPsy").addEventListener("click", () => {
          checked = true;
          if (selected === q.answer) correctCount++;
          else missedAspects.push(q.aspect);
          draw();
        });
      } else {
        document.getElementById("btnNextPsy").addEventListener("click", () => {
          if (idx + 1 < items.length) { idx++; selected = null; checked = false; draw(); }
          else {
            clearTimer();
            state.flowResults.psychometric = Math.round((correctCount / items.length) * 100);
            state.flowResults.psychometricTelemetry = { correctCount, totalItems: items.length, missedAspects };
            if (state.preFlow) state.preFlow.coreEnd = new Date().toLocaleString("id-ID");
            persistPreProgress(gradeId);
            if (state.inPreLobby) { state.preFlow.step = "lobby"; openPreAssessmentLobby(gradeId); }
            else if (state.fullFlow) nextInFlow();
            else renderReport();
          }
        });
      }
    }
    draw();
  }

  // ======================== 4. MOTIVATION & VALUES TEST (MOVE — FORCED-CHOICE PAIRWISE) ========================
  function renderMoveTest(gradeId) {
    clearTimer();
    const data = GRADES[gradeId];
    const allPairs = Array.isArray(data.movePairs) && data.movePairs.length > 0 ? data.movePairs : null;

    if (allPairs) {
      const startedLabel = new Date().toLocaleString("id-ID");
      // Bagi bank pasangan menjadi blok seimbang 12 pasang lalu pilih paket yang belum pernah dikerjakan
      const setSize = 12;
      const moveSets = [];
      for (let s = 0; s < allPairs.length; s += setSize) {
        const chunk = allPairs.slice(s, s + setSize);
        if (chunk.length >= 6) moveSets.push({ id: `move_set_${Math.floor(s / setSize) + 1}`, items: chunk });
      }
      const chosenMoveSet = pickUnseenFromBank("bod5_move_sets", moveSets, 1)[0] || moveSets[0];
      const pairs = shuffleArray(chosenMoveSet.items).map((p) =>
        Math.random() < 0.5 ? { ...p, optionA: p.optionB, optionB: p.optionA } : p
      );
      const perPage = 4;
      const totalPages = Math.ceil(pairs.length / perPage);
      let step = "intro"; // intro | quiz | done
      let pageIdx = 0;
      let sampleChoice = null;
      const picks = {};
      let endedLabel = "-";
      let summaryObj = null;

      function finishMovePairs() {
        clearTimer();
        markBod5BankSeen("bod5_move_sets", [chosenMoveSet.id]);
        endedLabel = new Date().toLocaleString("id-ID");
        const pillarCounts = {
          "Intrapersonal Needs": 0,
          "Interpersonal Relations": 0,
          "Organizational Set-ups": 0
        };
        const pillarMax = {
          "Intrapersonal Needs": 0,
          "Interpersonal Relations": 0,
          "Organizational Set-ups": 0
        };
        const chosenSubs = [];
        pairs.forEach((p) => {
          pillarMax[p.optionA.pillar] = (pillarMax[p.optionA.pillar] || 0) + 1;
          pillarMax[p.optionB.pillar] = (pillarMax[p.optionB.pillar] || 0) + 1;
          const sel = picks[p.id] || "A";
          const pickedOpt = sel === "B" ? p.optionB : p.optionA;
          pillarCounts[pickedOpt.pillar] = (pillarCounts[pickedOpt.pillar] || 0) + 1;
          chosenSubs.push(pickedOpt.sub);
        });

        const driverScores = {};
        Object.keys(pillarCounts).forEach((k) => {
          driverScores[k] = Math.round((pillarCounts[k] / Math.max(1, pillarMax[k])) * 100);
        });
        const sorted = Object.entries(driverScores).sort((a, b) => b[1] - a[1]);
        const answeredCount = Object.keys(picks).length;
        const overall = Math.min(98, Math.max(60, Math.round(68 + (answeredCount / pairs.length) * 24)));

        summaryObj = { overall, driverScores, sorted, topSubs: chosenSubs.slice(0, 4) };
        state.flowResults.move = overall;
        state.flowResults.moveTelemetry = {
          overall,
          driverScores,
          topDriver: sorted[0] ? `${sorted[0][0]} (${sorted[0][1]}/100)` : "-",
          lowDriver: sorted[sorted.length - 1] ? `${sorted[sorted.length - 1][0]} (${sorted[sorted.length - 1][1]}/100)` : "-"
        };
        if (state.preFlow) state.preFlow.moveEnd = endedLabel;
        persistPreProgress(gradeId);
        step = "done";
        drawMove();
      }

      function drawMove() {
        if (step === "intro") {
          const sp = data.moveSamplePair || pairs[0];
          root.innerHTML = `
            <div class="card">
              <div class="assess-header">
                <div>
                  <span class="grade-badge emerald">${data.title} • MOVE — Motivation &amp; Values (20–30 Menit)</span>
                  <h2 style="font-size:21px;color:var(--primary);">Laman Awal &amp; Contoh Pengerjaan — MOVE</h2>
                  <div style="font-size:13px;color:var(--text-muted);">Mengukur 3 pilar motivasi kerja: <strong>Intrapersonal Needs</strong>, <strong>Interpersonal Relations</strong>, dan <strong>Organizational Set-ups</strong>.</div>
                </div>
                <span class="pill pill-green">● Connection: normal</span>
              </div>

              <div class="feedback-box info" style="margin-top:0;font-size:13px;line-height:1.6;">
                <strong>Instruksi Pengerjaan MOVE:</strong><br/>
                <em>"Pilihlah <strong>SATU</strong> dari antara <strong>DUA</strong> pernyataan yang paling Anda anggap <strong>PENTING</strong> dan <strong>SESUAI</strong> dengan diri Anda dalam sebuah pekerjaan ataupun lingkungan pekerjaan."</em><br/>
                Tidak ada jawaban benar atau salah. <strong>Seluruh soal pada halaman wajib dijawab</strong> sebelum Anda dapat melanjutkan ke halaman berikutnya.
              </div>

              <div class="memo-box" style="margin-top:14px;">
                <div style="font-size:11.5px;font-weight:800;color:#b45309;margin-bottom:8px;">📝 CONTOH PENGERJAAN (PILIH SALAH SATU PERNYATAAN)</div>
                <div class="move-pair-grid">
                  <label class="move-choice-card ${sampleChoice === "A" ? "selected" : ""}" data-mv-sample="A">
                    <input type="radio" name="mv_sample" ${sampleChoice === "A" ? "checked" : ""} />
                    <span>${sp.optionA.text}</span>
                  </label>
                  <label class="move-choice-card ${sampleChoice === "B" ? "selected" : ""}" data-mv-sample="B">
                    <input type="radio" name="mv_sample" ${sampleChoice === "B" ? "checked" : ""} />
                    <span>${sp.optionB.text}</span>
                  </label>
                </div>
              </div>

              <div style="display:flex;justify-content:flex-end;margin-top:16px;">
                <button class="btn btn-emerald" id="btnStartMoveNow">Mulai Tes MOVE (${pairs.length} Pasang Pernyataan) →</button>
              </div>
            </div>
          `;
          document.querySelectorAll("[data-mv-sample]").forEach((el) => {
            el.addEventListener("click", () => {
              sampleChoice = el.getAttribute("data-mv-sample");
              drawMove();
            });
          });
          document.getElementById("btnStartMoveNow").addEventListener("click", () => {
            step = "quiz";
            drawMove();
            startTimer(state.examMode === "full" ? 1800 : 1200, "moveTimer", () => finishMovePairs());
          });
          return;
        }

        if (step === "quiz") {
          const slice = pairs.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
          const totalAnswered = Object.keys(picks).length;
          const pageAnswered = slice.filter((p) => Boolean(picks[p.id])).length;
          const pageComplete = pageAnswered === slice.length;

          root.innerHTML = `
            <div class="card">
              <div class="assess-header">
                <div>
                  <span class="grade-badge emerald">${data.title} • MOVE — Halaman ${pageIdx + 1} / ${totalPages}</span>
                  <h2 style="font-size:19px;color:var(--primary);">Pilih 1 dari 2 Pernyataan yang Paling Penting bagi Anda</h2>
                  <div style="font-size:12.5px;color:var(--text-muted);">Seluruh soal pada halaman wajib dijawab sebelum melanjutkan ke halaman berikutnya.</div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
                    <span class="pill" style="background:#eff6ff;color:#1d4ed8;font-weight:700;">${totalAnswered} of ${pairs.length} Questions</span>
                    <span class="pill pill-green" style="font-size:11px;">● Connection: normal</span>
                  </div>
                  <div class="timer-pill" id="moveTimer">20:00</div>
                </div>
              </div>

              <div class="progress-bar-wrap" style="margin-bottom:16px;"><div class="progress-bar-fill" style="width:${Math.round((totalAnswered / pairs.length) * 100)}%"></div></div>

              ${slice
                .map((p, si) => {
                  const globalNo = pageIdx * perPage + si + 1;
                  const chosen = picks[p.id] || null;
                  return `
                  <div style="margin-bottom:14px;padding:13px 14px;border-radius:12px;border:1px solid ${chosen ? "#86efac" : "var(--border)"};background:var(--ent-surface,#fff);">
                    <div style="font-size:12px;font-weight:800;color:var(--primary-light);margin-bottom:8px;">Pasangan ${globalNo} dari ${pairs.length} — Pilih SATU yang paling sesuai:</div>
                    <div class="move-pair-grid">
                      <label class="move-choice-card ${chosen === "A" ? "selected" : ""}" data-mvp-id="${p.id}" data-mvp-val="A">
                        <input type="radio" name="mvp_${p.id}" ${chosen === "A" ? "checked" : ""} />
                        <span>${p.optionA.text}</span>
                      </label>
                      <label class="move-choice-card ${chosen === "B" ? "selected" : ""}" data-mvp-id="${p.id}" data-mvp-val="B">
                        <input type="radio" name="mvp_${p.id}" ${chosen === "B" ? "checked" : ""} />
                        <span>${p.optionB.text}</span>
                      </label>
                    </div>
                  </div>
                `;
                })
                .join("")}

              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
                <button class="btn btn-outline-dark" id="btnMovePrevPage" ${pageIdx === 0 ? "disabled" : ""}>← Sebelumnya</button>
                <span style="font-size:12px;color:${pageComplete ? "#065f46" : "#b45309"};font-weight:600;">
                  ${pageComplete ? "✓ Halaman ini lengkap" : `Pastikan soal sudah terjawab (${pageAnswered}/${slice.length})`}
                </span>
                <button class="btn btn-accent" id="btnMoveNextPage" ${pageComplete ? "" : "disabled"}>
                  ${pageIdx + 1 < totalPages ? "Halaman Berikutnya →" : "Selesaikan Tes MOVE →"}
                </button>
              </div>
            </div>
          `;

          document.querySelectorAll("[data-mvp-id]").forEach((el) => {
            el.addEventListener("click", () => {
              const pid = el.getAttribute("data-mvp-id");
              const val = el.getAttribute("data-mvp-val");
              picks[pid] = val;
              const prevT = document.getElementById("moveTimer")?.textContent || "";
              drawMove();
              const tEl = document.getElementById("moveTimer");
              if (tEl && prevT) tEl.textContent = prevT;
            });
          });
          document.getElementById("btnMovePrevPage").addEventListener("click", () => {
            if (pageIdx > 0) {
              const prevT = document.getElementById("moveTimer")?.textContent || "";
              pageIdx--;
              drawMove();
              const tEl = document.getElementById("moveTimer");
              if (tEl && prevT) tEl.textContent = prevT;
            }
          });
          document.getElementById("btnMoveNextPage").addEventListener("click", () => {
            if (!pageComplete) return;
            if (pageIdx + 1 < totalPages) {
              const prevT = document.getElementById("moveTimer")?.textContent || "";
              pageIdx++;
              drawMove();
              const tEl = document.getElementById("moveTimer");
              if (tEl && prevT) tEl.textContent = prevT;
            } else {
              finishMovePairs();
            }
          });
          return;
        }

        // step === "done"
        const pillars = (summaryObj && summaryObj.sorted) || [];
        root.innerHTML = `
          <div class="card">
            <div class="assess-header">
              <div>
                <span class="grade-badge emerald">SELESAI • MOVE — MOTIVATION &amp; VALUES</span>
                <h2 style="font-size:21px;color:var(--primary);">Selesai! Profil Motivasi Kerja Anda Tersimpan</h2>
                <div style="font-size:13px;color:var(--text-muted);">Ini adalah akhir dari pengerjaan aktivitas MOVE. Terima kasih atas waktu dan kesediaan Anda.</div>
              </div>
              <div class="score-big">${summaryObj ? summaryObj.overall : 85}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            </div>

            <div class="tag-row" style="margin-bottom:14px;">
              <span class="tag">🕒 Mulai: <strong>${startedLabel}</strong></span>
              <span class="tag">✅ Selesai: <strong>${endedLabel}</strong></span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:16px;">
              ${pillars
                .map(
                  ([name, pct], rank) => `
                <div style="padding:13px;border-radius:10px;border:1px solid ${rank === 0 ? "#86efac" : "var(--border)"};background:${rank === 0 ? "#f0fdf4" : "var(--ent-surface-subtle,#f8fafc)"};">
                  <div style="font-size:11px;font-weight:800;color:${rank === 0 ? "#047857" : "var(--text-muted)"};">${rank === 0 ? "⭐ PILAR MOTIVASI UTAMA" : `PILAR #${rank + 1}`}</div>
                  <div style="font-size:14px;font-weight:800;color:var(--primary);margin-top:3px;">${name}</div>
                  <div style="font-size:20px;font-weight:800;color:#0f172a;margin-top:4px;">${pct}%</div>
                </div>
              `
                )
                .join("")}
            </div>

            <div style="display:flex;justify-content:flex-end;">
              <button class="btn btn-emerald" id="btnMoveDoneNext">Lanjut ke Daftar Aktivitas →</button>
            </div>
          </div>
        `;
        document.getElementById("btnMoveDoneNext").addEventListener("click", () => {
          if (state.inPreLobby) {
            state.preFlow.step = "lobby";
            openPreAssessmentLobby(gradeId);
          } else {
            renderReport();
          }
        });
      }

      drawMove();
      return;
    }

    // Legacy fallback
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
              <span class="grade-badge emerald">${data.title} • Tes Motivasi &amp; Nilai Kerja (MOVE)</span>
              <h2 style="font-size:20px;color:var(--primary);">Profil Motivasi &amp; Nilai Kerja</h2>
              <div style="font-size:13px;color:var(--text-muted);">Pernyataan ${idx + 1} dari ${items.length}</div>
            </div>
            <span class="pill" style="background:#f1f5f9;color:var(--primary);">${idx + 1} / ${items.length}</span>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          <div class="memo-box" style="margin-top:16px;">
            <div style="font-size:12px;font-weight:700;color:var(--primary-light);text-transform:uppercase;margin-bottom:6px;">Dimensi Motivasi: ${it.driver}</div>
            <p style="font-size:16px;font-weight:700;color:var(--primary);line-height:1.6;">"${it.statement}"</p>
          </div>
          <div class="option-list" style="margin-top:14px;">
            ${scaleLabels.map((s) => `<div class="option-item ${curVal === s.v ? "selected" : ""}" data-move-val="${s.v}"><div class="option-key">${s.v}</div><div>${s.label}</div></div>`).join("")}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:18px;">
            <button class="btn btn-outline-dark" id="btnMovePrev" ${idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
            <button class="btn btn-accent" id="btnMoveNext" ${!curVal ? "disabled" : ""}>${idx + 1 < items.length ? "Pernyataan Berikutnya →" : "Selesaikan Tes MOVE →"}</button>
          </div>
        </div>
      `;
      document.querySelectorAll("[data-move-val]").forEach((el) => {
        el.addEventListener("click", () => { answers[it.id] = Number(el.getAttribute("data-move-val")); draw(); });
      });
      document.getElementById("btnMovePrev").addEventListener("click", () => { if (idx > 0) { idx--; draw(); } });
      document.getElementById("btnMoveNext").addEventListener("click", () => {
        if (!answers[it.id]) return;
        if (idx + 1 < items.length) { idx++; draw(); } else finishMove();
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
    const presBank = Array.isArray(data.presentationTopics) && data.presentationTopics.length ? data.presentationTopics : [];
    let activePresTopic = lastCs
      ? {
          id: "pres-casestudy",
          title: `Presentasi Rekomendasi Solusi — ${lastCs.title}`,
          prompt: "Sampaikan secara runtut hasil analisis akar masalah, prioritas keputusan, mitigasi risiko, PIC, dan timeline dari Case Study yang baru Anda selesaikan."
        }
      : pickUnseenFromBank("bod5_pres_topics", presBank, 1)[0] || {
          id: "pres-default",
          title: "Presentasi Mandiri: Profil Kontribusi, Analisis Masalah Kerja & Usulan Perbaikan Proses (BOD-5)",
          prompt: "Perkenalkan diri Anda, sampaikan analisis masalah kerja, rekomendasi perbaikan berbasis data, dan target KPI terukur."
        };
    let topicTitle = activePresTopic.title;

    let presStep = "prep"; // prep (Slides 38-40: 7 Aturan + Draft) | studio (Slides 41-43: Record + Retake + Upload)
    let draftNotes = "";
    let scriptText = "";
    let recordedVideoUrl = null;
    let recordedAudioUrl = null;
    let uploadedMediaUrl = null;
    let uploadStatusLabel = "";
    let isUploadingMedia = false;
    let uploadProgressPct = 0;
    let attemptCount = 0;
    const MAX_ATTEMPTS = 3; // 1 rekaman awal + maks. 2 kali Retake (Slide 42)
    let presTimerStarted = false;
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
        if (activePresTopic && activePresTopic.id && activePresTopic.id !== "pres-casestudy") {
          markBod5BankSeen("bod5_pres_topics", [activePresTopic.id]);
        }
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

      const prevPresTimer = document.getElementById("presTimer")?.textContent || "";
      const retakeRemaining = Math.max(0, MAX_ATTEMPTS - attemptCount);
      const totalDurationSec = state.examMode === "full" ? 900 : 600; // 15 mnt penuh / 10 mnt cepat (Slide 37)

      if (presStep === "prep") {
        root.innerHTML = `
          <div class="card">
            <div class="assess-header">
              <div>
                <span class="grade-badge emerald">${data.title} • 6. Self-Presentation (10–15 Menit)</span>
                <h2 style="font-size:20px;color:var(--primary);">Panduan Rekaman Video &amp; Persiapan Draft Presentasi</h2>
                <div style="font-size:13px;color:var(--text-muted);">Pelajari 7 panduan rekaman video di bawah ini dan susun poin <strong>Draft Presentasi</strong> Anda sebelum masuk ke studio rekaman.</div>
              </div>
              <span class="pill pill-green">● Connection: normal</span>
            </div>

            <div class="feedback-box info" style="margin-top:0;margin-bottom:14px;font-size:13px;">
              <strong>📹 7 Aturan Rekaman Video Self-Presentation (Sesuai Panduan BOD-5):</strong>
              <ol style="margin-left:18px;margin-top:6px;line-height:1.65;">
                <li>Duduk atau berdiri tegak menghadap langsung ke lensa kamera.</li>
                <li>Kenakan pakaian kerja yang rapi dan profesional.</li>
                <li>Pastikan pencahayaan cukup terang sehingga wajah terlihat jelas (tidak membelakangi cahaya).</li>
                <li>Atur posisi framing kamera dari <strong>dada ke atas</strong> dengan wajah di tengah layar.</li>
                <li>Letakkan laptop di permukaan stabil (tidak digenggam/bergoyang).</li>
                <li>Pastikan latar belakang rapi dan ruangan tenang dari kebisingan.</li>
                <li>Jaga kontak mata ke kamera, artikulasi jelas, dan tempo bicara natural (105–155 kata/menit).</li>
              </ol>
            </div>

            <div class="memo-box" style="margin-bottom:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                <div style="font-size:11.5px;font-weight:800;color:var(--primary-light);text-transform:uppercase;">PERTANYAAN / TOPIK SELF-PRESENTATION</div>
                ${
                  presBank.length > 1
                    ? `<button type="button" class="btn btn-outline-dark btn-sm" id="btnSwapPresTopic">🔄 Ganti Topik Lain (${presBank.length} Variasi)</button>`
                    : ""
                }
              </div>
              <div style="font-size:15px;font-weight:800;color:var(--primary);line-height:1.5;">${topicTitle}</div>
              <div style="font-size:12.5px;color:var(--text-muted);margin-top:6px;">
                ${activePresTopic.prompt || ""} Anda mendapat jatah maksimal <strong>3 kali percobaan (2× Retake)</strong>.
              </div>
            </div>

            <label for="presDraftBox" style="display:block;font-size:13px;font-weight:700;margin-bottom:6px;">📝 Draft Presentasi (Catatan Pribadi Opsional sebelum Merekam):</label>
            <textarea class="textarea-box" id="presDraftBox" style="min-height:120px;" placeholder="Tuliskan poin-poin penting yang ingin Anda sampaikan saat merekam video (catatan ini tetap bisa dilihat di studio rekaman)...">${draftNotes}</textarea>

            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button type="button" class="btn btn-emerald" id="btnEnterPresStudio">Masuk ke Studio Rekaman Video (${Math.round(totalDurationSec / 60)} Menit) →</button>
            </div>
          </div>
        `;
        const btnSwapPres = document.getElementById("btnSwapPresTopic");
        if (btnSwapPres && presBank.length > 1) {
          btnSwapPres.addEventListener("click", () => {
            draftNotes = (document.getElementById("presDraftBox")?.value || "").trim();
            const others = presBank.filter((t) => t.id !== activePresTopic.id);
            const nextT = pickUnseenFromBank("bod5_pres_topics", others, 1)[0] || others[0];
            if (nextT) {
              activePresTopic = nextT;
              topicTitle = nextT.title;
              draw();
            }
          });
        }
        document.getElementById("btnEnterPresStudio").addEventListener("click", () => {
          draftNotes = (document.getElementById("presDraftBox")?.value || "").trim();
          presStep = "studio";
          draw();
        });
        return;
      }

      root.innerHTML = `
        <div class="card" style="position:relative;">
          <div class="assess-header">
            <div>
              <span class="grade-badge emerald">${data.title} • 6. Self-Presentation Studio (AI Video Analyzer)</span>
              <h2 style="font-size:20px;color:var(--primary);">${topicTitle}</h2>
              <div style="font-size:13px;color:var(--text-muted);">
                Klik <strong>Record</strong> untuk mulai merekam (langsung berjalan). Setelah klik <strong>Finish</strong>, video otomatis diunggah; Anda dapat melakukan <strong>Retake</strong> hingga maksimal ${MAX_ATTEMPTS} kali percobaan.
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                <span class="pill ${retakeRemaining > 0 ? "pill-amber" : "pill-red"}" style="font-size:11.5px;">
                  ${attemptCount === 0 ? `Percobaan Tersedia: ${MAX_ATTEMPTS}×` : `Retake Remaining: ${retakeRemaining} kali`}
                </span>
                ${uploadedMediaUrl ? `<span class="pill pill-green" style="font-size:11.5px;">✓ Video Uploaded</span>` : ""}
              </div>
              <div class="timer-pill" id="presTimer" title="Video Durations">${prevPresTimer || `${String(Math.round(totalDurationSec / 60)).padStart(2, "0")}:00`}</div>
            </div>
          </div>

          ${
            draftNotes
              ? `<details style="margin-bottom:12px;border:1px solid var(--border);border-radius:10px;padding:9px 12px;background:var(--ent-surface-subtle,#f8fafc);">
                   <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--primary);">📝 Lihat Draft Presentasi Anda</summary>
                   <div style="margin-top:6px;font-size:12.5px;white-space:pre-wrap;color:var(--text-muted);line-height:1.5;">${draftNotes.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</div>
                 </details>`
              : ""
          }

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
            <button class="btn ${isRecording && recMode === "video" ? "btn-danger" : "btn-primary"}" id="btnPresVideo" ${(isRecording && recMode !== "video") || (!isRecording && retakeRemaining <= 0) || isUploadingMedia ? "disabled" : ""}>
              ${isRecording && recMode === "video" ? "⏹ Finish Recording" : attemptCount > 0 ? `🔄 Retake Video (Sisa ${retakeRemaining}×)` : "🎥 Record Video (Kamera + Suara)"}
            </button>
            <button class="btn ${isRecording && recMode === "audio" ? "btn-danger" : "btn-outline-dark"}" id="btnPresAudio" ${(isRecording && recMode !== "audio") || (!isRecording && retakeRemaining <= 0) || isUploadingMedia ? "disabled" : ""}>
              ${isRecording && recMode === "audio" ? "⏹ Finish Audio" : attemptCount > 0 ? `🔄 Retake Audio (Sisa ${retakeRemaining}×)` : "🎙️ Rekam Audio Saja"}
            </button>
            ${
              recordedVideoUrl || recordedAudioUrl
                ? `<a class="btn btn-outline-dark btn-sm" href="${recordedVideoUrl || recordedAudioUrl}" download="presentasi_${state.participantNip || "peserta"}.webm">⬇ Unduh Rekaman</a>`
                : ""
            }
          </div>

          ${
            isRecording && recMode === "video"
              ? `
                <div style="margin-bottom:12px;">
                  <video id="presLivePreview" autoplay muted playsinline style="width:100%;max-width:460px;border-radius:12px;border:2px solid #ef4444;background:#000;"></video>
                  <div id="presAiLiveBadge" style="font-size:12px;color:#0f172a;background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:8px;margin-top:6px;max-width:460px;font-weight:600;">
                    ● recording in progress... AI memantau kontak mata, ekspresi &amp; postur secara real-time
                  </div>
                </div>
              `
              : ""
          }
          ${recordedVideoUrl && !isRecording ? `<div style="margin-bottom:12px;"><div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:5px;">▶ Review Video (Percobaan ke-${attemptCount}):</div><video controls src="${recordedVideoUrl}" style="width:100%;max-width:460px;border-radius:12px;border:1px solid var(--border);"></video></div>` : ""}
          ${recordedAudioUrl && !isRecording ? `<div style="margin-bottom:12px;"><div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:5px;">▶ Review Audio (Percobaan ke-${attemptCount}):</div><audio controls src="${recordedAudioUrl}" style="width:100%;max-width:460px;"></audio></div>` : ""}
          ${uploadStatusLabel ? `<div style="font-size:12.5px;font-weight:700;color:var(--emerald-dark);margin-bottom:10px;">${uploadStatusLabel}</div>` : ""}

          ${
            isUploadingMedia
              ? `<div style="margin-bottom:14px;padding:14px 16px;border-radius:12px;border:1px solid #93c5fd;background:#eff6ff;">
                   <div style="font-size:13px;font-weight:800;color:#1e40af;margin-bottom:6px;">☁️ Unggah Rekaman — Current Progress: ${uploadProgressPct}%</div>
                   <div class="progress-bar-wrap" style="margin-bottom:6px;"><div class="progress-bar-fill" style="width:${uploadProgressPct}%;"></div></div>
                   <div style="font-size:12px;color:#334155;">Mohon tunggu dan <strong>jangan menutup atau berpindah halaman</strong> hingga proses unggah mencapai 100%.</div>
                 </div>`
              : ""
          }

          <label style="display:block;font-size:13px;font-weight:700;margin-bottom:6px;">Transkrip Otomatis / Poin Skrip Presentasi Anda:</label>
          <textarea class="textarea-box" id="presScript" style="min-height:140px;" placeholder="Ucapan Anda saat merekam akan tertulis otomatis di sini, atau Anda dapat menuliskan poin presentasi secara langsung...">${scriptText}</textarea>

          <div style="display:flex;justify-content:flex-end;margin-top:14px;">
            <button class="btn btn-emerald" id="btnSubmitPres" ${isRecording || isUploadingMedia ? "disabled" : ""}>Selanjutnya &amp; Evaluasi Self-Presentation →</button>
          </div>
        </div>
      `;

      if (!presTimerStarted) {
        presTimerStarted = true;
        startTimer(totalDurationSec, "presTimer", () => {
          if (isRecording && mediaRecorder && mediaRecorder.state !== "inactive") {
            mediaRecorder.stop();
            isRecording = false;
          }
          evaluated = true;
          draw();
        });
      }

      if (isRecording && recMode === "video" && activeStream) {
        const vEl = document.getElementById("presLivePreview");
        if (vEl) vEl.srcObject = activeStream;
      }

      async function togglePresRec(mode) {
        if (!isRecording) {
          if (attemptCount >= MAX_ATTEMPTS) return;
          try {
            const stream = await navigator.mediaDevices.getUserMedia(
              mode === "video" ? { video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: true } : { audio: true }
            );
            attemptCount++;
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
              isUploadingMedia = true;
              uploadProgressPct = 35;
              uploadStatusLabel = "⏳ Mengunggah rekaman ke Server...";
              draw();

              if (window.SupabaseService && state.currentUser) {
                uploadProgressPct = 70;
                const up = await window.SupabaseService.uploadMedia(blob, `pres_${state.currentUser.nip}_${gradeId}_${mode}.webm`);
                uploadProgressPct = 100;
                isUploadingMedia = false;
                if (up.ok && up.url) {
                  uploadedMediaUrl = up.url;
                  uploadStatusLabel =
                    up.storage === "cloud"
                      ? "✓ Rekaman Berhasil Diunggah (100%) ke Cloud Server."
                      : "✓ Rekaman Berhasil Diunggah (100%) ke Database Server.";
                } else {
                  uploadStatusLabel = "✓ Rekaman siap ditinjau (tersimpan lokal di browser).";
                }
                draw();
              } else {
                uploadProgressPct = 100;
                isUploadingMedia = false;
                uploadStatusLabel = "✓ Rekaman siap ditinjau (100%).";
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
      scores.push({ label: "Portofolio Pencapaian Karier (PPK — STAR)", score: res.cap });
    }
    if (typeof res.psychometric === "number") {
      scores.push({ label: "Tes Penalaran Kognitif (SIMETA-Kog)", score: res.psychometric });
    }
    if (res.personality) {
      scores.push({ label: "Tes Kepribadian (SIMETA-5P / OCEAN)", score: res.personality.overall });
    }
    if (typeof res.move === "number") {
      scores.push({ label: "Tes Motivasi & Nilai Kerja (SIMETA-MV)", score: res.move });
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
    const realShortcomings = [];
    const realConcreteImprovements = [];
    const workBreakdown = [];
    const realImprovements = [];
    const scenariosCompleted = [];
    let combinedTips = null;
    const potraiAudits = [];

    // 1. Analisis Aktual Simulasi PortrAI / Virtual Office
    if (Array.isArray(res.potraiTelemetry) && res.potraiTelemetry.length > 0) {
      res.potraiTelemetry.filter(Boolean).forEach((t) => {
        if (t.scenarioTitle) {
          scenariosCompleted.push({ id: t.scenarioId || "", title: t.scenarioTitle });
          markThemeCompleted({ id: t.scenarioId || "", title: t.scenarioTitle });
        }
        const pt = t.telemetry || {};
        workBreakdown.push({
          item: `Virtual Office — ${t.scenarioTitle || "Simulasi Kasus"}`,
          score: typeof t.score === "number" ? t.score : null,
          detail: `Email: ${pt.emailsSentCount ?? "-"}/${pt.totalEmails || 2} • Chat: ${pt.chatContactsReplied ?? "-"}/${pt.chatTotalContacts ?? "-"} (Trust ${pt.overallTrust ?? "-"}%) • Call: ${pt.callHandled ? `${pt.callTurns || 1} giliran` : "Belum"} • Docs: ${pt.formFilledCount ? `${pt.formFilledCount} sel formulir` : `${pt.docParts ?? "-"}/3 bagian`} • ${pt.totalWords ?? 0} kata`,
          status: t.compositeBars ? `BARS ${Number(t.compositeBars).toFixed(2)}/5.0` : "Selesai"
        });
        if (Array.isArray(t.channelAudit) && t.channelAudit.length) {
          potraiAudits.push(t);
        }
        (t.strengths || []).forEach((s) => realStrengths.push(`[Virtual Office] <strong>${s.area}:</strong> ${s.detail}`));
        if (Array.isArray(t.shortcomings) && t.shortcomings.length) {
          t.shortcomings.forEach((sc) => realShortcomings.push(`[Virtual Office] ${sc}`));
        } else {
          (t.improvements || []).forEach((im) => realShortcomings.push(`[Virtual Office] <strong>${im.area}:</strong> ${im.detail}`));
        }
        if (Array.isArray(t.concreteImprovements) && t.concreteImprovements.length) {
          t.concreteImprovements.forEach((ci) => realConcreteImprovements.push(ci));
        }
        if (Array.isArray(t.tipsAndTricks)) {
          combinedTips = t.tipsAndTricks;
        }
        (t.improvements || []).forEach((im) => realImprovements.push(`[Virtual Office] <strong>${im.area}:</strong> ${im.detail}`));
      });
    }

    // 2. Analisis Aktual Career Achievement Portfolio (CAP)
    if (Array.isArray(res.capTelemetry) && res.capTelemetry.length > 0) {
      const capItems = res.capTelemetry.filter(Boolean);
      const avgCapWords = Math.round(capItems.reduce((a, c) => a + (c.words || 0), 0) / capItems.length);
      const fpOk = capItems.filter((c) => c.hasFirstPerson).length;
      const numOk = capItems.filter((c) => c.hasNumbers).length;
      const resOk = capItems.filter((c) => c.hasResultWord).length;
      const noNumComps = capItems.filter((c) => !c.hasNumbers).map((c) => c.competency);
      const noFpComps = capItems.filter((c) => !c.hasFirstPerson).map((c) => c.competency);
      const noResComps = capItems.filter((c) => !c.hasResultWord).map((c) => c.competency);

      capItems.forEach((c, idx) => {
        workBreakdown.push({
          item: `CAP Soal ${idx + 1}: ${c.competency}`,
          score: typeof c.score === "number" ? c.score : 0,
          detail: `${c.words || 0} kata • Peran 'Saya': ${c.hasFirstPerson ? "✓" : "✗"} • Angka/Metrik: ${c.hasNumbers ? "✓" : "✗"} • Dampak Hasil: ${c.hasResultWord ? "✓" : "✗"}`,
          status: (c.score || 0) >= 80 ? "Kuat" : (c.score || 0) >= 70 ? "Memadai" : (c.score || 0) > 0 ? "Perlu Penguatan" : "Belum Terjawab"
        });
      });

      if (avgCapWords >= 60 && fpOk === capItems.length && numOk === capItems.length) {
        realStrengths.push(
          `[CAP] <strong>Bukti Perilaku STAR Sangat Lengkap:</strong> Rata-rata ${avgCapWords} kata/soal, seluruh jawaban (${fpOk}/${capItems.length}) menegaskan peran pribadi ("Saya") dan menyertakan metrik angka terukur (${numOk}/${capItems.length}).`
        );
      } else {
        if (avgCapWords >= 50) {
          realStrengths.push(`[CAP] <strong>Elaborasi Cerita Baik:</strong> Rata-rata panjang jawaban Anda ${avgCapWords} kata per pertanyaan${fpOk === capItems.length ? " dengan peran pribadi ('Saya') yang jelas." : "."}`);
        } else {
          const msg = `[CAP] <strong>Jawaban Terlalu Singkat (Rata-rata ${avgCapWords} kata):</strong> Perdalam alur Situasi → Peran → Langkah Nyata → Hasil (minimal 90–120 kata per soal) agar bukti BARS mudah diverifikasi asesor.`;
          realShortcomings.push(msg);
          realImprovements.push(msg);
        }
        if (fpOk < capItems.length) {
          const msg = `[CAP] <strong>Kepemilikan Tindakan ("Saya") Kurang Tegas (${fpOk}/${capItems.length}):</strong> Pada kompetensi <em>${noFpComps.join(", ")}</em>, masih dominan kata 'kami/tim' dibanding kontribusi keputusan pribadi ("Saya mengambil langkah...").`;
          realShortcomings.push(msg);
          realImprovements.push(msg);
        }
        if (numOk < capItems.length) {
          const msg = `[CAP] <strong>Angka Dampak Terukur Belum Ada (${numOk}/${capItems.length}):</strong> Kompetensi <em>${noNumComps.join(", ")}</em> belum mencantumkan metrik kuantitatif (%, Rp, target hari SLA, atau jumlah proyek).`;
          realShortcomings.push(msg);
          realImprovements.push(msg);
          realConcreteImprovements.push({
            area: `CAP — Kuantifikasi Hasil (${noNumComps.slice(0, 2).join(", ")})`,
            fix: "Tutup setiap cerita CAP dengan perbandingan Before → After dalam angka nyata (persentase penurunan/kenaikan, rupiah, atau durasi SLA).",
            example: "Contoh Level 5: \"Hasilnya, proses verifikasi klaim turun dari 12 hari menjadi 4 hari (percepatan 67%), rasio tunggakan berkurang Rp 1,4 Miliar, dan skor kepuasan mitra naik menjadi 94%.\""
          });
        }
        if (resOk < capItems.length) {
          const msg = `[CAP] <strong>Penegasan Hasil Akhir (Result) Belum Eksplisit:</strong> Kompetensi <em>${noResComps.join(", ")}</em> belum menuliskan kalimat dampak bisnis di akhir cerita.`;
          realShortcomings.push(msg);
          realImprovements.push(msg);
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
        Extraversion: "Perbanyak inisiatif komunikasi proaktif, tampilkan sikap tegas di 15 detik awal panggilan/forum, dan energi dalam menggerakkan tim.",
        Agreeableness: "Perkuat empati saat merespon keluhan, bangun kesepakatan win-win lintas divisi, dan hindari nada terlalu konfrontatif.",
        "Emotional Stability": "Jaga ketenangan saat menerima interupsi/tekanan krisis (terutama saat Call & Chat mendesak) agar keputusan tetap objektif."
      };
      dimEntries.forEach(([k, v]) => {
        workBreakdown.push({
          item: `SIMETA-5P (OCEAN) — ${k}`,
          score: Number(v) || 0,
          detail: v >= 78 ? "Modal kekuatan kepribadian kerja yang menonjol" : v >= 65 ? "Berada pada rentang adaptif/seimbang" : "Area fokus penguatan visibilitas perilaku",
          status: v >= 78 ? "Kuat" : v >= 65 ? "Seimbang" : "Area Fokus"
        });
      });
      if (topDim) {
        realStrengths.push(
          `[Personality OCEAN] <strong>Dimensi Paling Menonjol — ${topDim[0]} (${topDim[1]}/100):</strong> Menjadi modal perilaku utama Anda dalam menjalankan peran ${state.selectedGrade}.`
        );
      }
      if (lowDim && lowDim[1] < 80) {
        const msg = `[Personality OCEAN] <strong>Area Fokus — ${lowDim[0]} (${lowDim[1]}/100):</strong> ${dimAdvice[lowDim[0]] || "Selaraskan konsistensi perilaku dengan tuntutan kompetensi jabatan."}`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
        realConcreteImprovements.push({
          area: `Keseimbangan Gaya Kepemimpinan — ${lowDim[0]} (${lowDim[1]}/100)`,
          fix: dimAdvice[lowDim[0]] || "Latih perilaku yang tampak pada dimensi tersebut selama simulasi berlangsung.",
          example:
            lowDim[0] === "Extraversion"
              ? "Saat Call/rapat: Buka pembicaraan dengan keputusan inti lebih dulu sebelum membahas detail teknis, dan akhiri dengan penunjukan PIC serta konfirmasi verbal eksplisit."
              : "Tunjukkan dimensi ini dalam kalimat aksi Email, Chat, dan Live Call agar kekuatan internal Anda terbaca jelas oleh asesor."
        });
      }
    }

    // 4. Analisis Aktual Case Study (BOD-5)
    if (Array.isArray(res.casestudyTelemetry) && res.casestudyTelemetry.length > 0) {
      res.casestudyTelemetry.filter(Boolean).forEach((cs, idx) => {
        workBreakdown.push({
          item: `Case Study #${idx + 1}`,
          score: typeof cs.score === "number" ? cs.score : null,
          detail: `${cs.words || 0} kata • Konsep kunci terpenuhi: ${(cs.matchedKeywords || []).length}${(cs.hasVideo || cs.hasAudio) ? ` • Rekaman ${cs.hasVideo ? "Video" : "Audio"}` : ""}`,
          status: (cs.score || 0) >= 80 ? "Tajam" : "Perlu Pendalaman"
        });
        if (cs.writtenOnly) {
          if (cs.words >= 60 && cs.matchedKeywords.length >= 5) {
            realStrengths.push(
              `[Case Study] <strong>Analisis Tertulis Kuat (${cs.score}/100):</strong> ${cs.words} kata analisis mencakup ${cs.matchedKeywords.length} konsep kunci (${cs.matchedKeywords.slice(0, 5).join(", ")}).`
            );
          } else {
            const msg = `[Case Study] <strong>Kedalaman Analisis Tertulis (${cs.words} kata):</strong> Perdalam akar masalah berbasis data & solusi operasional; aspek yang belum tersentuh: ${(cs.missingKeywords || []).join(", ")}.`;
            realShortcomings.push(msg);
            realImprovements.push(msg);
            realConcreteImprovements.push({
              area: "Case Study — Struktur Analisa 4 Blok",
              fix: `Lengkapi bagian solusi dengan poin yang belum terbahas: ${(cs.missingKeywords || []).slice(0, 4).join(", ") || "akar masalah, mitigasi risiko, PIC, KPI"}.`,
              example: "Gunakan urutan: (1) Akar Masalah Berangka → (2) Opsi Keputusan & Trade-off → (3) Mitigasi Kepatuhan/Risiko → (4) PIC + SLA + KPI."
            });
          }
        } else {
          if (cs.hasVideo || cs.hasAudio) {
            realStrengths.push(
              `[Case Study] <strong>Presentasi Asinkron Tercatat:</strong> Anda merekam ${cs.hasVideo ? "Video + Suara" : "Audio"} dengan total ${cs.words} kata analisis & ${cs.matchedKeywords.length} konsep kunci.`
            );
          } else {
            const msg = `[Case Study] <strong>Rekaman Presentasi Belum Dilakukan:</strong> Anda hanya mengisi teks (${cs.words} kata) tanpa rekaman video/audio.`;
            realShortcomings.push(msg);
            realImprovements.push(msg);
          }
          if (cs.missingKeywords && cs.missingKeywords.length > 0 && cs.matchedKeywords.length < 5) {
            const msg = `[Case Study] <strong>Aspek Analisis yang Belum Disentuh:</strong> Pertimbangkan membahas poin berikut: ${cs.missingKeywords.join(", ")}.`;
            realShortcomings.push(msg);
            realImprovements.push(msg);
          }
        }
      });
    }

    // 5. Analisis Aktual Tes Penalaran Kognitif (SIMETA-Kog) — BOD-5
    if (typeof res.psychometric === "number") {
      const pt = res.psychometricTelemetry;
      workBreakdown.push({
        item: "Tes Penalaran Kognitif (SIMETA-Kog)",
        score: Math.round(res.psychometric),
        detail: pt ? `${pt.correctCount}/${pt.totalItems} jawaban benar${pt.missedAspects && pt.missedAspects.length ? ` • Keliru pada: ${[...new Set(pt.missedAspects)].join(", ")}` : ""}` : "Tes penalaran berwaktu",
        status: res.psychometric >= 80 ? "Tinggi" : res.psychometric >= 70 ? "Memadai" : "Perlu Latihan"
      });
      if (res.psychometric >= 80) {
        realStrengths.push(
          `[SIMETA-Kog] <strong>Ketepatan Kognitif Tinggi (${res.psychometric}/100${pt ? ` • ${pt.correctCount}/${pt.totalItems} benar` : ""}):</strong> Logika analitis, numerik efisiensi, dan ketelitian data sudah sangat siap.`
        );
      } else {
        const msg = `[SIMETA-Kog] <strong>Akurasi Kognitif Perlu Ditingkatkan (${res.psychometric}/100${pt ? ` • ${pt.correctCount}/${pt.totalItems} benar` : ""}):</strong>${pt && pt.missedAspects && pt.missedAspects.length ? ` Aspek yang masih keliru: <em>${[...new Set(pt.missedAspects)].join(", ")}</em>.` : " Latih ketelitian membaca angka, pola deret, dan manajemen waktu."}`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
        realConcreteImprovements.push({
          area: "Kecepatan & Ketelitian Penalaran Kognitif",
          fix: "Gunakan batas maksimal 60 detik per soal; lewati sementara soal hitungan panjang dan amankan seluruh soal logika verbal lebih dulu.",
          example: "Cek satuan angka (Juta vs Miliar, % YoY vs % QoQ) sebelum memilih opsi jawaban."
        });
      }
    }

    // 6. Analisis Aktual Tes Motivasi & Nilai Kerja (SIMETA-MV) — BOD-5
    if (res.moveTelemetry) {
      workBreakdown.push({
        item: "Tes Motivasi & Nilai Kerja (SIMETA-MV)",
        score: typeof res.move === "number" ? Math.round(res.move) : null,
        detail: `Pendorong utama: ${res.moveTelemetry.topDriver}${res.moveTelemetry.lowDriver ? ` • Area penguatan: ${res.moveTelemetry.lowDriver}` : ""}`,
        status: "Profil Terbentuk"
      });
      realStrengths.push(
        `[SIMETA-MV] <strong>Pendorong Motivasi Utama:</strong> ${res.moveTelemetry.topDriver} — selaraskan peran kerja harian dengan nilai ini agar energi kerja tetap optimal.`
      );
      if (res.moveTelemetry.lowDriver) {
        const msg = `[SIMETA-MV] <strong>Area Penguatan Nilai Kerja:</strong> ${res.moveTelemetry.lowDriver} — bangun kebiasaan positif pada dimensi ini untuk menunjang 10 Kompetensi IFG BOD-5.`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
      }
    }

    // 7. Analisis Aktual Self-Presentation + AI Video Analyzer — BOD-5
    if (res.presentationTelemetry) {
      const pr = res.presentationTelemetry;
      const ai = pr.aiMetrics || {};
      workBreakdown.push({
        item: "Self-Presentation (Paparan Eksekutif)",
        score: typeof pr.score === "number" ? Math.round(pr.score) : null,
        detail: `${pr.hasVideo ? "Video + Suara" : pr.hasAudio ? "Audio Saja" : "Skrip Teks Saja"} • ${pr.words || 0} kata • Durasi ${ai.durationSec || 0} dtk${ai.eyeContactPct !== null && ai.eyeContactPct !== undefined ? ` • Kontak mata ${ai.eyeContactPct}%` : ""}${ai.wpm ? ` • Tempo ${ai.wpm} WPM` : ""}`,
        status: pr.hasVideo || pr.hasAudio ? "Terekam" : "Tanpa Media"
      });
      if (pr.hasVideo || pr.hasAudio) {
        realStrengths.push(
          `[Self-Presentation] <strong>Rekaman Presentasi Mandiri (${pr.score}/100):</strong> Anda merekam ${pr.hasVideo ? "Video Kamera + Suara" : "Audio"} (${pr.words} kata, ${ai.durationSec || 0} dtk)${pr.hasStruct ? " dengan alur pembukaan–solusi–penutup yang runtut" : ""}.`
        );
      } else {
        const msg = `[Self-Presentation] <strong>Belum Merekam Kamera/Suara (${pr.words} kata skrip):</strong> Pada asesmen resmi BOD-5, artikulasi suara, kontak mata kamera, dan gestur presentasi dinilai langsung oleh asesor.`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
      }
      if (ai.eyeContactPct !== null && ai.eyeContactPct !== undefined) {
        if (ai.eyeContactPct >= 70) {
          realStrengths.push(`[AI Video Analyzer] <strong>Kontak Mata &amp; Framing Baik (${ai.eyeContactPct}%):</strong> Wajah Anda konsisten menghadap kamera dengan ekspresi dominan <em>${ai.dominantExpr}</em> (${ai.confidentPct}% tenang/positif) dan postur <em>${ai.stabilityLabel}</em>.`);
        } else {
          const msg = `[AI Video Analyzer] <strong>Kontak Mata &amp; Posisi Wajah Perlu Ditingkatkan (${ai.eyeContactPct}%):</strong> Pertahankan pandangan ke lensa kamera dan posisi wajah di tengah frame (ekspresi terdeteksi: ${ai.dominantExpr}, postur: ${ai.stabilityLabel}).`;
          realShortcomings.push(msg);
          realImprovements.push(msg);
        }
      }
      if (ai.wpm && (ai.wpm > 160 || ai.wpm < 95)) {
        const msg = `[AI Delivery Tempo] <strong>Kecepatan Bicara (${ai.wpmLabel}):</strong> Usahakan berbicara pada tempo ideal 105–155 kata/menit agar artikulasi tetap jernih dan meyakinkan.`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
      } else if (ai.wpm) {
        realStrengths.push(`[AI Delivery Tempo] <strong>Tempo Bicara Ideal (${ai.wpmLabel}):</strong> Ritme penyampaian Anda nyaman disimak dan mudah dipahami asesor.`);
      }
      if (!pr.hasNumbers) {
        const msg = `[Self-Presentation] <strong>Belum Mencantumkan Metrik/Target Angka:</strong> Paparan belum menyebut angka target KPI, persentase dampak, atau tenggat waktu implementasi.`;
        realShortcomings.push(msg);
        realImprovements.push(msg);
        realConcreteImprovements.push({
          area: "Self-Presentation — Penguatan Bukti Kuantitatif",
          fix: "Masukkan minimal 2 angka pencapaian masa lalu dan 1 target KPI terukur untuk posisi BOD-5.",
          example: "Contoh 15 detik penutup: \"Dalam 90 hari pertama, saya menargetkan percepatan proses verifikasi 30% serta menjaga rasio SLA ≥ 95%.\""
        });
      }
    }

    const aiHelper = window.SimetaAI || null;
    const channelAuditsHtml = potraiAudits
      .map((t) =>
        aiHelper && typeof aiHelper.renderChannelAuditHtml === "function"
          ? aiHelper.renderChannelAuditHtml(t.channelAudit, t.matchedKeywords || [], t.missingKeywords || [])
          : ""
      )
      .join("");
    const workBreakdownHtml =
      aiHelper && typeof aiHelper.renderWorkBreakdownHtml === "function"
        ? aiHelper.renderWorkBreakdownHtml(workBreakdown)
        : "";
    const gapAndImproveHtml =
      aiHelper && typeof aiHelper.renderGapAndImproveHtml === "function"
        ? aiHelper.renderGapAndImproveHtml({
            strengths: realStrengths.length
              ? realStrengths
              : ["Belum cukup bukti pengerjaan yang tuntas pada sesi ini. Selesaikan seluruh modul agar kekuatan perilaku Anda terpetakan."],
            shortcomings: realShortcomings,
            concreteImprovements: realConcreteImprovements,
            legacyImprovements: realImprovements
          })
        : "";
    const tipsHtml =
      aiHelper && typeof aiHelper.renderTipsAndTricksHtml === "function"
        ? aiHelper.renderTipsAndTricksHtml(state.selectedGrade, combinedTips)
        : "";

    const continuityReportHtml =
      aiHelper && typeof aiHelper.renderContinuitySynthesisHtml === "function"
        ? aiHelper.renderContinuitySynthesisHtml({
            personality: res.personality || null,
            cap: typeof res.cap === "number" ? res.cap : null,
            capTelemetry: res.capTelemetry || null,
            potraiTelemetry: res.potraiTelemetry || null,
            gradeId: state.selectedGrade
          })
        : "";
    const oceanDetailHtml =
      res.personality && aiHelper && typeof aiHelper.renderPersonalityProfileHtml === "function"
        ? aiHelper.renderPersonalityProfileHtml(res.personality, state.selectedGrade)
        : "";
    const capReportHtml =
      Array.isArray(res.capTelemetry) && res.capTelemetry.length && aiHelper && typeof aiHelper.renderCapDetailHtml === "function"
        ? aiHelper.renderCapDetailHtml(res.cap, res.capTelemetry, state.selectedGrade)
        : "";

    root.innerHTML = `
      <div class="card">
        <div class="assess-header">
          <div>
            <span class="grade-badge">${GRADES[state.selectedGrade].title}</span>
            <h2 style="font-size:22px;color:var(--primary);">Laporan Hasil Simulasi Asesmen Terpadu</h2>
            <div style="font-size:13px;color:var(--text-muted);">Fokus Unit: ${state.unitFilter} • Kesinambungan Lintas Instrumen Berbasis Bukti Aktual</div>
          </div>
          <div style="text-align:right;">
            <div class="score-big">${totalAvg}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
            <span class="pill ${status.cls}">${status.text}</span>
            <div id="supaSaveInfo" style="margin-top:6px;"></div>
          </div>
        </div>

        ${continuityReportHtml}

        <div class="grid-2" style="margin-bottom:14px;">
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
              <p>Jalankan <strong>Simulasi Lengkap (${state.selectedGrade})</strong> untuk melihat profil gabungan seluruh metode asesmen sesuai level jabatan Anda.</p>
            </div>
          `
          }
        </div>

        ${oceanDetailHtml}
        ${capReportHtml}
        ${workBreakdownHtml}
        ${channelAuditsHtml}
        ${gapAndImproveHtml}
        ${tipsHtml}

        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap;">
          <button class="btn btn-outline-dark" id="btnPrintReport">Cetak / Simpan PDF</button>
          <button class="btn btn-primary" id="btnBackHome">Kembali ke Beranda</button>
        </div>
      </div>
    `;

    document.getElementById("btnBackHome").addEventListener("click", renderHome);
    document.getElementById("btnPrintReport").addEventListener("click", () => window.print());

    // Simpan Hasil + Feedback Lengkap (Rincian Pekerjaan, Kekuatan, Kekurangan, Perbaikan Konkret, Tips, & Telemetri) ke Lokal & Supabase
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
          workBreakdown,
          strengths: realStrengths,
          shortcomings: realShortcomings,
          concreteImprovements: realConcreteImprovements,
          improvements: realImprovements,
          tipsAndTricks: combinedTips,
          scenariosCompleted,
          personality: res.personality || null,
          personalityOverall: res.personality ? res.personality.overall : null,
          capScore: typeof res.cap === "number" ? res.cap : null,
          capTelemetry: res.capTelemetry || null,
          oceanDimensions: (res.personality && res.personality.dimensions) || null,
          psychometricTelemetry: res.psychometricTelemetry || null,
          moveTelemetry: res.moveTelemetry || null,
          casestudyTelemetry: res.casestudyTelemetry || null,
          presentationTelemetry: res.presentationTelemetry || null,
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
    const cx = 195,
      cy = 148,
      r = 86;
    const angleStep = (Math.PI * 2) / n;

    const rings = [0.25, 0.5, 0.75, 1].map((scale) => {
      const pts = keys
        .map((_, i) => {
          const a = -Math.PI / 2 + i * angleStep;
          return `${cx + r * scale * Math.cos(a)},${cy + r * scale * Math.sin(a)}`;
        })
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="var(--ent-border-strong, #cbd5e1)" stroke-width="1"/>`;
    });

    const axes = keys.map((k, i) => {
      const a = -Math.PI / 2 + i * angleStep;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      const lx = cx + (r + 24) * Math.cos(a);
      const ly = cy + (r + 18) * Math.sin(a);
      const anchor = lx < cx - 15 ? "end" : lx > cx + 15 ? "start" : "middle";
      return `
        <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--ent-border-strong, #cbd5e1)" stroke-width="1"/>
        <text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" fill="var(--ent-text, #1e293b)" text-anchor="${anchor}">${k} (${dims[k]})</text>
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
      <svg viewBox="0 0 390 296" style="max-width:380px;width:100%;display:block;margin:0 auto;">
        ${rings.join("")}
        ${axes.join("")}
        <polygon points="${dataPts}" fill="rgba(0, 119, 182, 0.24)" stroke="#0077B6" stroke-width="2.5"/>
      </svg>
    `;
  }

  // ======================== HISTORY VIEW (SKOR, FEEDBACK LENGKAP & ANTI-REPEAT THEMES) ========================
  async function renderHistory() {
    if (!state.currentUser) return renderLogin();
    clearTimer();
    if (window.SimetaUX) {
      window.SimetaUX.setShellMode("app");
      window.SimetaUX.setBreadcrumb("SIMETA", "Riwayat Skor & Executive Dossier");
    }
    renderSidebarNav("history");
    const localList = getHistory().filter(
      (h) => state.currentUser.role === "admin" || !h.participantNip || h.participantNip === state.currentUser.nip
    );
    let list = [...localList];
    let sourceLabel = "Penyimpanan Lokal Browser";

    if (window.SupabaseService) {
      const nipFilter = state.currentUser.role === "admin" ? null : state.currentUser.nip;
      const res =
        typeof window.SupabaseService.fetchUserCompleteHistory === "function"
          ? await window.SupabaseService.fetchUserCompleteHistory(nipFilter, 80)
          : await window.SupabaseService.fetchResults(60, nipFilter);
      if (res.ok && Array.isArray(res.data)) {
        sourceLabel =
          state.currentUser.role === "admin"
            ? "Database Pusat + Arsip Pre-Assessment & Lokal (Semua Pegawai)"
            : `Database Pusat + Arsip Pre-Assessment & Virtual Office (NIP: ${state.currentUser.nip})`;
        const cloudList = res.data.map((row) => {
          const d = row && row.details && !Array.isArray(row.details) ? row.details : null;
          if (row.recordOrigin === "formal" || row.recordOrigin === "media_archive" || !row.recordOrigin) {
            if (d && d.scenarioTitle) markThemeCompleted({ id: d.scenarioId || "", title: d.scenarioTitle });
            if (d && Array.isArray(d.scenariosCompleted)) {
              d.scenariosCompleted.forEach((sc) => markThemeCompleted({ id: sc.id || "", title: sc.title || "" }));
            }
          }
          return row.participantName
            ? row
            : {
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
              String(c.date || "").slice(0, 10) === String(loc.date || "").slice(0, 10)
          );
          if (!dup) merged.push(loc);
        });
        list = merged;
      }
    }

    const isBod5Hist = isBod5OnlyUser();
    const completedThemes = isBod5Hist ? [] : getCompletedThemes();
    const escH = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    root.innerHTML = `
      <div class="card">
        <div class="assess-header">
          <div>
            <span class="grade-badge">${isBod5Hist ? "ARSIP HASIL &amp; FEEDBACK VIRTUAL ASSESSMENT BOD-5" : "ARSIP HASIL, FEEDBACK BARS/STAR &amp; ROTASI TEMA"}</span>
            <h2 style="font-size:21px;color:var(--primary);">Riwayat Skor &amp; Feedback Simulasi</h2>
            <div style="font-size:13px;color:var(--text-muted);">Sumber: <strong>${sourceLabel}</strong> • Setiap sesi menyimpan skor + feedback lengkap di server.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-emerald btn-sm" id="btnHistStartFresh">${isBod5Hist ? "⚡ Mulai Latihan BOD-5" : "⚡ Simulasi Tema Baru"}</button>
          </div>
        </div>

        ${
          !isBod5Hist
            ? `
        <!-- Panel Anti-Repeat Completed Themes (BOD-3 & BOD-4) -->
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
        `
            : ""
        }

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
      if (isBod5OnlyUser()) {
        startFullAssessment("BOD-5");
        return;
      }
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
  }

  // ======================== EXECUTIVE ADMIN COMMAND CENTER ========================
  async function renderAdminPanel(initialTab = "overview") {
    if (!state.currentUser || state.currentUser.role !== "admin") return renderHome();
    clearTimer();
    if (window.SimetaUX) window.SimetaUX.setShellMode("app");
    let adminTab = ["overview", "users", "results", "media", "logs", "ai"].includes(initialTab) ? initialTab : "overview";
    let users = [];
    let results = [];
    let mediaList = [];
    let rawActivityLogs = [];
    let preProgressLogs = [];
    let searchQ = "";
    let gradeFilter = "Semua";
    let resultStatusFilter = "Semua";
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
        typeof window.SupabaseService.fetchUserCompleteHistory === "function"
          ? window.SupabaseService.fetchUserCompleteHistory(null, 200)
          : window.SupabaseService.fetchResults(200, null),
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
      if (rRes && rRes.ok) {
        results = rRes.data.map((r) =>
          r.participant_nip
            ? r
            : {
                ...r,
                participant_nip: r.participantNip,
                participant_name: r.participantName
              }
        );
      }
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
        if (d.preAssessment && d.preAssessment.personalityDone) doneParts.push("SIMETA-5P");
        if (d.preAssessment && d.preAssessment.capDone) doneParts.push("PPK STAR");
        if (d.flowResults && typeof d.flowResults.psychometric === "number") doneParts.push("SIMETA-Kog");
        if (d.flowResults && typeof d.flowResults.move === "number") doneParts.push("SIMETA-MV");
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

      const isFinalDossierResult = (r) => {
        if (!r) return false;
        const st = String(r.status || "");
        if (/ARSIP|PROGRES|PARSIAL|PRE/i.test(st)) return false;
        if (r.recordOrigin === "formal") return true;
        const rd = r.details && !Array.isArray(r.details) ? r.details : null;
        return Boolean(rd && (rd.compositeBars != null || (Array.isArray(rd.competencies) && rd.competencies.length > 0)));
      };

      const filteredResults = results.filter((r) => {
        if (gradeFilter !== "Semua" && r.grade !== gradeFilter) return false;
        if (resultStatusFilter === "final") return isFinalDossierResult(r);
        if (resultStatusFilter === "partial") return !isFinalDossierResult(r);
        return true;
      });
      const finalResultsCount = filteredResults.filter(isFinalDossierResult).length;
      const partialResultsCount = filteredResults.length - finalResultsCount;
      const filteredAvgScore = filteredResults.length
        ? Math.round(filteredResults.reduce((s, r) => s + (Number(r.score) || 0), 0) / filteredResults.length)
        : 0;
      const filteredPassCount = filteredResults.filter((r) => (Number(r.score) || 0) >= 75).length;
      const filteredPassRate = filteredResults.length ? Math.round((filteredPassCount / filteredResults.length) * 100) : 0;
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
      const pendingUsers = users.filter((u) => !u.is_active);
      const pegawaiCount = users.filter((u) => u.role !== "admin").length;
      const avgCorpScore = results.length
        ? Math.round(results.reduce((s, r) => s + (Number(r.score) || 0), 0) / results.length)
        : 0;
      const passRate = results.length
        ? Math.round((results.filter((r) => (Number(r.score) || 0) >= 75).length / results.length) * 100)
        : 0;
      const aiCfg = window.SimetaAI && typeof window.SimetaAI.getConfig === "function" ? window.SimetaAI.getConfig() : { model: "gemini-3.1-pro-preview", provider: "gemini" };

      cachedAdminBadges = {
        pendingUsers: pendingUsers.length,
        totalUsers: users.length,
        totalResults: results.length,
        totalMedia: mediaList.length,
        totalLogs: allLogs.length
      };
      const tabTitles = {
        overview: "Executive Overview",
        users: "Data User Pegawai",
        results: "Rekap Hasil Asesmen",
        media: "Rekaman Video & Suara",
        logs: "History Log Aktivitas",
        ai: "Pengaturan AI Engine"
      };
      if (window.SimetaUX) {
        window.SimetaUX.setBreadcrumb("Panel Admin", tabTitles[adminTab] || "Command Center");
      }
      renderSidebarNav(`admin-${adminTab}`);

      const catMeta = {
        AUTH: { label: "Akun & Login", cls: "auth" },
        ASSESSMENT: { label: "Simulasi & Ujian", cls: "assessment" },
        LEARNING: { label: "Materi & Referensi", cls: "learning" },
        MEDIA: { label: "Rekaman Media", cls: "media" },
        ADMIN: { label: "Aksi Admin", cls: "admin" }
      };

      const trendSvg = window.SimetaUX ? window.SimetaUX.renderActivityTrendSvg(allLogs) : "";
      const gradeDistHtml = window.SimetaUX ? window.SimetaUX.renderGradeDistributionSvg(users, results) : "";

      root.innerHTML = `
        <div class="card" style="padding:24px 26px;">
          <div class="assess-header" style="margin-bottom:18px;">
            <div>
              <span class="grade-badge amber">ASKRINDO SDM COMMAND CENTER</span>
              <h2 style="font-size:22px;color:var(--ent-text);letter-spacing:-0.02em;margin-top:4px;">${tabTitles[adminTab] || "Panel Administrator"}</h2>
              <p style="font-size:12.5px;color:var(--ent-text-muted);margin-top:3px;">Pengelolaan user terpusat, analitik kesiapan korporat, audit history log aktivitas seluruh pegawai, review media, serta kontrol AI Engine Pro.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-dark btn-sm" id="btnAdminReloadTop">${ic("activity", 14)} Sinkronkan Data</button>
              <button type="button" class="btn btn-primary btn-sm" id="btnAdminJumpAi">${ic("brain", 14)} AI Engine (${escHtml(String(aiCfg.model || "Pro").replace(/-preview$/i, ""))})</button>
            </div>
          </div>

          <div class="potrai-tabs">
            <button class="potrai-tab ${adminTab === "overview" ? "active" : ""}" data-atab="overview" style="display:inline-flex;align-items:center;gap:6px;">${ic("dashboard", 15)} Executive Overview</button>
            <button class="potrai-tab ${adminTab === "users" ? "active" : ""}" data-atab="users" style="display:inline-flex;align-items:center;gap:6px;">${ic("users", 15)} User Pegawai (${users.length})${pendingUsers.length ? ` <span class="pill pill-red" style="padding:1px 7px;font-size:10.5px;">${pendingUsers.length}</span>` : ""}</button>
            <button class="potrai-tab ${adminTab === "results" ? "active" : ""}" data-atab="results" style="display:inline-flex;align-items:center;gap:6px;">${ic("award", 15)} Rekap Hasil (${results.length})</button>
            <button class="potrai-tab ${adminTab === "media" ? "active" : ""}" data-atab="media" style="display:inline-flex;align-items:center;gap:6px;">${ic("video", 15)} Rekaman Media (${mediaList.length})</button>
            <button class="potrai-tab ${adminTab === "logs" ? "active" : ""}" data-atab="logs" style="display:inline-flex;align-items:center;gap:6px;">${ic("activity", 15)} History Log (${allLogs.length})</button>
            <button class="potrai-tab ${adminTab === "ai" ? "active" : ""}" data-atab="ai" style="display:inline-flex;align-items:center;gap:6px;">${ic("brain", 15)} Pengaturan AI Engine</button>
          </div>

          ${statusMsg ? `<div class="feedback-box info" style="margin-top:0;margin-bottom:14px;">${statusMsg}</div>` : ""}

          ${
            adminTab === "overview"
              ? `
            <div class="exec-kpi-grid" style="margin-top:4px;">
              <div class="exec-kpi-card">
                <div class="exec-kpi-top">
                  <span class="exec-kpi-label">Total Akun Terdaftar</span>
                  <span class="exec-kpi-icon sapphire">${ic("users", 18)}</span>
                </div>
                <div class="exec-kpi-value">${users.length}</div>
                <div class="exec-kpi-foot">${pegawaiCount} Pegawai • ${pendingUsers.length > 0 ? `<strong style="color:#e11d48;">${pendingUsers.length} menunggu verifikasi</strong>` : `<span style="color:#059669;">Semua terverifikasi</span>`}</div>
              </div>

              <div class="exec-kpi-card">
                <div class="exec-kpi-top">
                  <span class="exec-kpi-label">Rata-rata Skor Korporat</span>
                  <span class="exec-kpi-icon emerald">${ic("award", 18)}</span>
                </div>
                <div class="exec-kpi-value">${avgCorpScore > 0 ? `${avgCorpScore}<span style="font-size:14px;color:var(--ent-text-muted);font-weight:600;">/100</span>` : "—"}</div>
                <div class="exec-kpi-foot">${results.length} sesi selesai • Pass rate ≥75: <strong>${passRate}%</strong></div>
              </div>

              <div class="exec-kpi-card">
                <div class="exec-kpi-top">
                  <span class="exec-kpi-label">Aktivitas Hari Ini</span>
                  <span class="exec-kpi-icon orange">${ic("activity", 18)}</span>
                </div>
                <div class="exec-kpi-value">${todayCount}</div>
                <div class="exec-kpi-foot">Total jejak audit: <strong>${allLogs.length}</strong> aktivitas</div>
              </div>

              <div class="exec-kpi-card">
                <div class="exec-kpi-top">
                  <span class="exec-kpi-label">SIMETA Neural AI Engine</span>
                  <span class="exec-kpi-icon violet">${ic("brain", 18)}</span>
                </div>
                <div class="exec-kpi-value" style="font-size:18px;margin-top:4px;">${escHtml(String(aiCfg.model || "Gemini Pro").replace(/-preview$/i, ""))}</div>
                <div class="exec-kpi-foot"><span style="color:#059669;font-weight:700;">● Cloudflare Proxy Terenkripsi</span></div>
              </div>
            </div>

            <div class="exec-charts-grid">
              <div class="exec-widget">
                <div class="exec-widget-head">
                  <div class="exec-widget-title">${ic("activity", 16)} Tren Aktivitas Portal (7 Hari Terakhir)</div>
                  <button type="button" class="btn btn-outline-dark btn-sm" data-atab-jump="logs" style="padding:4px 10px;font-size:11.5px;">Buka Log</button>
                </div>
                ${trendSvg}
              </div>

              <div class="exec-widget">
                <div class="exec-widget-head">
                  <div class="exec-widget-title">${ic("chart", 16)} Kesiapan &amp; Distribusi per Grade</div>
                  <button type="button" class="btn btn-outline-dark btn-sm" data-atab-jump="results" style="padding:4px 10px;font-size:11.5px;">Lihat Rekap</button>
                </div>
                ${gradeDistHtml}
              </div>
            </div>

            <div class="exec-charts-grid" style="margin-bottom:0;">
              <div class="exec-widget">
                <div class="exec-widget-head">
                  <div class="exec-widget-title">${ic("shield", 16)} Antrean Verifikasi Akun (${pendingUsers.length})</div>
                  <button type="button" class="btn btn-outline-dark btn-sm" data-atab-jump="users" style="padding:4px 10px;font-size:11.5px;">Kelola User</button>
                </div>
                ${
                  pendingUsers.length === 0
                    ? `<div style="font-size:12.5px;color:var(--ent-text-muted);padding:12px 0;">Tidak ada akun yang menunggu verifikasi saat ini. Semua akun pegawai aktif.</div>`
                    : `<div class="exec-recent-list">
                        ${pendingUsers
                          .slice(0, 5)
                          .map(
                            (pu) => `
                          <div class="exec-recent-item">
                            <div>
                              <div style="font-weight:800;font-size:13px;color:var(--ent-text);">${escHtml(pu.full_name)}</div>
                              <div style="font-size:11.5px;color:var(--ent-text-muted);">NIP: ${escHtml(pu.nip)} • ${escHtml(pu.grade)} • ${escHtml(pu.unit)}</div>
                            </div>
                            <button type="button" class="btn btn-emerald btn-sm" data-ov-verify="${pu.id}" data-nip="${escHtml(pu.nip)}">✓ Verifikasi</button>
                          </div>
                        `
                          )
                          .join("")}
                      </div>`
                }
              </div>

              <div class="exec-widget">
                <div class="exec-widget-head">
                  <div class="exec-widget-title">${ic("clock", 16)} Live Activity Stream Terbaru</div>
                  <button type="button" class="btn btn-outline-dark btn-sm" data-atab-jump="logs" style="padding:4px 10px;font-size:11.5px;">Semua Log →</button>
                </div>
                <div class="exec-recent-list">
                  ${allLogs
                    .slice(0, 6)
                    .map((l) => {
                      const cm = catMeta[l.category] || { label: l.category, cls: "system" };
                      return `
                        <div class="exec-recent-item">
                          <div style="min-width:0;">
                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                              <strong style="font-size:12.5px;color:var(--ent-text);">${escHtml(l.name)}</strong>
                              <span class="log-cat-pill ${cm.cls}" style="padding:1px 7px;font-size:10px;">${cm.label}</span>
                            </div>
                            <div style="font-size:11.5px;color:var(--ent-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(l.action)} — ${escHtml(l.detail)}</div>
                          </div>
                          <span style="font-size:11px;color:var(--ent-text-muted);white-space:nowrap;flex-shrink:0;">${escHtml(formatRelativeTime(l.created_at))}</span>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </div>
          `
              : adminTab === "users"
              ? `
            <div class="memo-box" style="border-left-color:var(--emerald);background:#f0fdf4;">
              <h4>Tambah Akun Pegawai / Admin Baru</h4>
              <form autocomplete="off" onsubmit="return false;">
                <div class="grid-3" style="gap:10px;margin-top:10px;">
                  <input type="text" id="newNip" name="simeta_new_nip" class="select-input" style="min-width:0;height:40px;" placeholder="NIP / Username *" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" />
                  <input type="text" id="newName" name="simeta_new_fullname" class="select-input" style="min-width:0;height:40px;" placeholder="Nama Lengkap *" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" />
                  <input type="password" id="newPw" name="simeta_new_pw" class="select-input" style="min-width:0;height:40px;" placeholder="Password awal *" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" />
                  <select id="newGrade" class="select-input" style="min-width:0;height:40px;">
                    <option value="BOD-3">BOD-3 (Grade 15–16)</option>
                    <option value="BOD-4" selected>BOD-4 (Grade 12–14)</option>
                    <option value="BOD-5">BOD-5 (Grade 8–11)</option>
                  </select>
                  <select id="newUnit" class="select-input" style="min-width:0;height:40px;">
                    ${renderUnitOptions("Underwriting", false)}
                  </select>
                  <select id="newRole" class="select-input" style="min-width:0;height:40px;">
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
                  <button type="button" class="btn btn-emerald btn-sm" id="btnAddUser">+ Tambah User</button>
                </div>
              </form>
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
            <div class="admin-log-kpis" style="margin-bottom:14px;">
              <div class="admin-log-kpi kpi-indigo">
                <div class="kpi-label">Total Hasil Tersaring</div>
                <div class="kpi-val">${filteredResults.length}</div>
                <div class="kpi-sub">Final Dossier: ${finalResultsCount} • Parsial/Pre: ${partialResultsCount}</div>
              </div>
              <div class="admin-log-kpi kpi-emerald">
                <div class="kpi-label">Rata-rata Skor Tersaring</div>
                <div class="kpi-val">${filteredAvgScore}/100</div>
                <div class="kpi-sub">Estimasi BARS ${(filteredAvgScore / 20).toFixed(2)} / 5.00</div>
              </div>
              <div class="admin-log-kpi kpi-cyan">
                <div class="kpi-label">Kesiapan Eksekutif (&ge;75)</div>
                <div class="kpi-val">${filteredPassRate}%</div>
                <div class="kpi-sub">${filteredPassCount} dari ${filteredResults.length} sesi</div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:10px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <select id="adminGradeFilter" class="select-input" style="min-width:150px;">
                  <option value="Semua" ${gradeFilter === "Semua" ? "selected" : ""}>Semua Grade</option>
                  <option value="BOD-3" ${gradeFilter === "BOD-3" ? "selected" : ""}>BOD-3</option>
                  <option value="BOD-4" ${gradeFilter === "BOD-4" ? "selected" : ""}>BOD-4</option>
                  <option value="BOD-5" ${gradeFilter === "BOD-5" ? "selected" : ""}>BOD-5</option>
                </select>
                <select id="adminResultOriginFilter" class="select-input" style="min-width:190px;">
                  <option value="Semua" ${resultStatusFilter === "Semua" ? "selected" : ""}>Semua Jenis (${results.filter((r) => gradeFilter === "Semua" || r.grade === gradeFilter).length})</option>
                  <option value="final" ${resultStatusFilter === "final" ? "selected" : ""}>Hanya Final Dossier</option>
                  <option value="partial" ${resultStatusFilter === "partial" ? "selected" : ""}>Hanya Parsial / Pre-Test</option>
                </select>
              </div>
              <button class="btn btn-primary btn-sm" id="btnExportCsv">📥 Export CSV Rekap Lengkap (BARS)</button>
            </div>
            <div style="overflow-x:auto;">
              <table class="data-table">
                <thead>
                  <tr><th>Waktu</th><th>NIP</th><th>Nama</th><th>Grade</th><th>Unit / Skenario</th><th>Skor &amp; BARS</th><th>Status</th><th>Dossier</th></tr>
                </thead>
                <tbody>
                  ${filteredResults
                    .map(
                      (r, rIdx) => {
                        const rd = r && r.details && !Array.isArray(r.details) ? r.details : null;
                        const isFinal = isFinalDossierResult(r);
                        const barsTxt = rd && rd.compositeBars ? ` • ${Number(rd.compositeBars).toFixed(2)}/5` : "";
                        return `
                    <tr>
                      <td style="white-space:nowrap;font-size:12px;">${new Date(r.created_at).toLocaleString("id-ID")}</td>
                      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${escHtml(r.participant_nip)}</td>
                      <td><strong>${escHtml(r.participant_name)}</strong></td>
                      <td><strong>${escHtml(r.grade)}</strong></td>
                      <td>${escHtml((rd && rd.scenarioTitle) || r.unit)}</td>
                      <td style="font-family:'JetBrains Mono',monospace;white-space:nowrap;"><strong>${r.score}/100</strong><span style="font-size:11px;color:#0369a1;">${barsTxt}</span></td>
                      <td>
                        <span class="pill ${isFinal ? "pill-green" : "pill-amber"}" style="font-size:11px;">${escHtml(r.status)}</span>
                      </td>
                      <td><button type="button" class="btn btn-outline-dark btn-sm" data-admin-dossier="${rIdx}">Lihat Dossier</button></td>
                    </tr>
                  `;
                      }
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
                <option value="LEARNING" ${logCatFilter === "LEARNING" ? "selected" : ""}>📚 Materi &amp; Referensi</option>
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

      document.querySelectorAll("[data-atab], [data-atab-jump]").forEach((b) => {
        b.addEventListener("click", () => {
          adminTab = b.getAttribute("data-atab") || b.getAttribute("data-atab-jump");
          statusMsg = "";
          draw();
        });
      });

      const btnAdminReloadTop = document.getElementById("btnAdminReloadTop");
      if (btnAdminReloadTop) {
        btnAdminReloadTop.addEventListener("click", async () => {
          btnAdminReloadTop.disabled = true;
          await loadData();
          if (window.SimetaUX) window.SimetaUX.showToast({ title: "Data Tersinkron", message: "Seluruh data user, hasil, dan log telah diperbarui.", variant: "success" });
        });
      }
      const btnAdminJumpAi = document.getElementById("btnAdminJumpAi");
      if (btnAdminJumpAi) {
        btnAdminJumpAi.addEventListener("click", () => {
          adminTab = "ai";
          draw();
        });
      }

      if (adminTab === "overview") {
        document.querySelectorAll("[data-ov-verify]").forEach((b) => {
          b.addEventListener("click", async () => {
            const id = b.getAttribute("data-ov-verify");
            const nip = b.getAttribute("data-nip");
            const res = await window.SupabaseService.updateUser(id, { is_active: true });
            if (res.ok) {
              trackActivity("ADMIN", "Admin: Verifikasi User", `Memverifikasi & mengaktifkan akun NIP ${nip} dari Overview.`);
              if (window.SimetaUX) window.SimetaUX.showToast({ title: "Akun Diverifikasi", message: `NIP ${nip} kini aktif.`, variant: "success" });
            }
            statusMsg = res.ok ? `✓ Akun ${nip} berhasil diverifikasi & diaktifkan.` : `✕ Gagal verifikasi: ${res.reason}`;
            await loadData();
          });
        });
      }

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
        document.querySelectorAll("[data-admin-dossier]").forEach((b) => {
          b.addEventListener("click", () => {
            const r = filteredResults[Number(b.getAttribute("data-admin-dossier"))];
            if (r && window.SimetaAI && typeof window.SimetaAI.openSavedFeedbackModal === "function") {
              window.SimetaAI.openSavedFeedbackModal({
                date: new Date(r.created_at).toLocaleString("id-ID"),
                participantName: r.participant_name,
                participantNip: r.participant_nip,
                grade: r.grade,
                unit: r.unit,
                score: r.score,
                status: r.status,
                details: r.details
              });
            }
          });
        });
        const rof = document.getElementById("adminResultOriginFilter");
        if (rof) {
          rof.addEventListener("change", (e) => {
            resultStatusFilter = e.target.value;
            draw();
          });
        }
        const btnExp = document.getElementById("btnExportCsv");
        if (btnExp) {
          btnExp.addEventListener("click", () => {
            trackActivity("ADMIN", "Admin: Export CSV Rekap", `Mengunduh CSV Rekap Hasil Asesmen (${filteredResults.length} baris).`);
            const csvCell = (val) => `"${String(val == null ? "" : val).replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
            const headers = [
              "Waktu",
              "NIP",
              "Nama",
              "Grade",
              "Unit",
              "Skenario",
              "Jenis Data",
              "Skor (0-100)",
              "BARS Komposit (1-5)",
              "Status Kesiapan",
              "Decision Quality",
              "Business Acumen",
              "Leading Execution",
              "Strategic Partnerships",
              "Coaching & Talent",
              "Executive Communication",
              "Ringkasan Penilaian"
            ];
            const findCompScore = (rd, keyMatch) => {
              if (!rd || !Array.isArray(rd.competencies)) return "";
              const found = rd.competencies.find((c) => String(c.id || c.name || c.shortName || "").toLowerCase().includes(keyMatch));
              return found && found.score != null ? Number(found.score).toFixed(2) : "";
            };
            const rows = filteredResults
              .map((r) => {
                const rd = r && r.details && !Array.isArray(r.details) ? r.details : null;
                const isFinal = isFinalDossierResult(r);
                const compBars = rd && rd.compositeBars != null ? Number(rd.compositeBars).toFixed(2) : (Number(r.score || 0) / 20).toFixed(2);
                return [
                  new Date(r.created_at).toLocaleString("id-ID"),
                  r.participant_nip,
                  r.participant_name,
                  r.grade,
                  r.unit,
                  (rd && rd.scenarioTitle) || "",
                  isFinal ? "Final Dossier" : "Parsial / Pre-Test",
                  r.score,
                  compBars,
                  r.status,
                  findCompScore(rd, "decision"),
                  findCompScore(rd, "business"),
                  findCompScore(rd, "execution"),
                  findCompScore(rd, "partner"),
                  findCompScore(rd, "coach"),
                  findCompScore(rd, "comm"),
                  (rd && (rd.executiveSummary || rd.summary)) || ""
                ]
                  .map(csvCell)
                  .join(",");
              })
              .join("\n");
            const blob = new Blob(["\uFEFF" + headers.map(csvCell).join(",") + "\n" + rows], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `rekap-simeta-bars-${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
            setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 1000);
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

  btnHome.addEventListener("click", () => {
    if (state.currentUser && state.currentUser.role === "admin") renderAdminPanel("overview");
    else renderHome();
  });
  const btnExamBackDash = document.getElementById("btnExamBackDash");
  if (btnExamBackDash) {
    btnExamBackDash.addEventListener("click", () => {
      if (state.currentUser && state.currentUser.role === "admin") renderAdminPanel("overview");
      else renderHome();
    });
  }
  btnResetHome.addEventListener("click", renderHome);
  btnHistory.addEventListener("click", () => {
    trackActivity("LEARNING", "Buka Riwayat Skor", "Melihat halaman Riwayat Skor & Feedback Simulasi.");
    renderHistory();
  });
  btnAdmin.addEventListener("click", () => renderAdminPanel("overview"));
  btnLogout.addEventListener("click", () => {
    if (state.currentUser) {
      trackActivity("AUTH", "Logout", "Keluar dari sesi portal SIMETA.");
    }
    localStorage.removeItem("askrindo_session_v1");
    if (window.SimetaAI && typeof window.SimetaAI.clearAdminAuthHash === "function") {
      window.SimetaAI.clearAdminAuthHash();
    }
    state.currentUser = null;
    if (window.SimetaUX) window.SimetaUX.showToast({ title: "Berhasil Keluar", message: "Sesi Anda telah diakhiri dengan aman.", variant: "info" });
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
    if (state.currentUser.role === "admin") renderAdminPanel("overview");
    else renderHome();
  } else {
    renderLogin();
  }
})();
