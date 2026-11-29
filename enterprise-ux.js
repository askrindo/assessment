// ============================================================================
// SIMETA ENTERPRISE UX LAYER (enterprise-ux.js)
// ASKRINDO SATU Inspired Luxury SaaS Shell:
// - Global Command Palette (Ctrl+K / Cmd+K)
// - Theme Engine (Corporate Light / Executive Dark)
// - Toast Notification System
// - Executive SVG Data Visualizations (7-Day Trend Area Chart & Grade Bar Chart)
// - Interactive Preparation Checklist & Live System Clock
// ============================================================================
(function () {
  const THEME_KEY = "simeta_ui_theme_v1";
  const SIDEBAR_KEY = "simeta_sidebar_collapsed_v1";
  const CHECKLIST_KEY = "simeta_prep_checklist_v1";

  // 1. THEME ENGINE (Light Corporate / Executive Dark)
  function getTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {}
    return "light";
  }

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {}
    const btn = document.getElementById("btnThemeToggle");
    if (btn) {
      btn.setAttribute("aria-label", t === "dark" ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap");
      btn.title = t === "dark" ? "Mode Terang (Corporate Light)" : "Mode Gelap (Executive Dark)";
      btn.innerHTML =
        t === "dark"
          ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
          : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  function toggleTheme() {
    const next = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast({
      title: next === "dark" ? "Executive Dark Mode Aktif" : "Corporate Light Mode Aktif",
      message: "Tampilan tema berhasil diperbarui.",
      variant: "info"
    });
  }

  // 2. SIDEBAR COLLAPSE & MOBILE DRAWER
  function isSidebarCollapsed() {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setSidebarCollapsed(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", Boolean(collapsed));
    try {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0");
    } catch {}
  }

  function toggleSidebar() {
    if (window.innerWidth <= 1024) {
      document.body.classList.toggle("sidebar-mobile-open");
    } else {
      setSidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"));
    }
  }

  function closeMobileSidebar() {
    document.body.classList.remove("sidebar-mobile-open");
  }

  // 3. TOAST NOTIFICATION ENGINE
  function ensureToastContainer() {
    let el = document.getElementById("simetaToastStack");
    if (!el) {
      el = document.createElement("div");
      el.id = "simetaToastStack";
      el.className = "simeta-toast-stack";
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast({ title = "Informasi", message = "", variant = "info", duration = 3400 } = {}) {
    const stack = ensureToastContainer();
    const icons = {
      success: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
      warning: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>`,
      danger: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/></svg>`,
      info: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
    };
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const item = document.createElement("div");
    item.className = `simeta-toast toast-${variant}`;
    item.innerHTML = `
      <div class="simeta-toast-ic">${icons[variant] || icons.info}</div>
      <div class="simeta-toast-body">
        <div class="simeta-toast-title">${esc(title)}</div>
        ${message ? `<div class="simeta-toast-msg">${esc(message)}</div>` : ""}
      </div>
      <button type="button" class="simeta-toast-close" aria-label="Tutup">×</button>
    `;
    const dismiss = () => {
      item.classList.add("leaving");
      setTimeout(() => item.remove(), 220);
    };
    item.querySelector(".simeta-toast-close").addEventListener("click", dismiss);
    stack.appendChild(item);
    setTimeout(dismiss, duration);
  }

  // 4. GLOBAL COMMAND PALETTE (Ctrl+K / Cmd+K)
  let commandProvider = () => [];

  function registerCommands(fn) {
    if (typeof fn === "function") commandProvider = fn;
  }

  function openCommandPalette() {
    const existing = document.getElementById("simetaCmdPalette");
    if (existing) {
      existing.remove();
      return;
    }
    const items = commandProvider() || [];
    if (!items.length) return;

    const overlay = document.createElement("div");
    overlay.id = "simetaCmdPalette";
    overlay.className = "cmdk-overlay";

    let query = "";
    let activeIdx = 0;

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    function getFiltered() {
      const q = query.trim().toLowerCase();
      if (!q) return items;
      return items.filter((it) => `${it.title} ${it.subtitle || ""} ${it.group || ""} ${it.keywords || ""}`.toLowerCase().includes(q));
    }

    function renderList() {
      const listEl = overlay.querySelector("#cmdkList");
      if (!listEl) return;
      const filtered = getFiltered();
      if (activeIdx >= filtered.length) activeIdx = 0;

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="cmdk-empty">Tidak ditemukan perintah untuk "<strong>${esc(query)}</strong>".</div>`;
        return;
      }

      let lastGroup = "";
      listEl.innerHTML = filtered
        .map((it, idx) => {
          const groupHeader =
            it.group && it.group !== lastGroup
              ? ((lastGroup = it.group), `<div class="cmdk-group">${esc(it.group)}</div>`)
              : "";
          return `
            ${groupHeader}
            <button type="button" class="cmdk-item ${idx === activeIdx ? "active" : ""}" data-cmd-idx="${idx}">
              <span class="cmdk-item-ic">${it.icon || "•"}</span>
              <span class="cmdk-item-txt">
                <strong>${esc(it.title)}</strong>
                ${it.subtitle ? `<small>${esc(it.subtitle)}</small>` : ""}
              </span>
              ${it.badge ? `<span class="cmdk-item-badge">${esc(it.badge)}</span>` : ""}
            </button>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          activeIdx = Number(btn.getAttribute("data-cmd-idx"));
          listEl.querySelectorAll(".cmdk-item").forEach((el, i) => el.classList.toggle("active", i === activeIdx));
        });
        btn.addEventListener("click", () => {
          const chosen = filtered[Number(btn.getAttribute("data-cmd-idx"))];
          overlay.remove();
          if (chosen && typeof chosen.run === "function") chosen.run();
        });
      });
    }

    overlay.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="SIMETA Quick Command Palette">
        <div class="cmdk-search-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="cmdkInput" placeholder="Ketik modul, aksi cepat, atau navigasi (mis. Virtual Office, Profil Perusahaan, History Log)..." autocomplete="off" />
          <kbd class="cmdk-kbd">ESC</kbd>
        </div>
        <div class="cmdk-list" id="cmdkList"></div>
        <div class="cmdk-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigasi</span>
          <span><kbd>Enter</kbd> Jalankan</span>
          <span><kbd>Esc</kbd> Tutup</span>
        </div>
      </div>
    `;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
    const inp = overlay.querySelector("#cmdkInput");
    renderList();
    setTimeout(() => inp && inp.focus(), 10);

    inp.addEventListener("input", (e) => {
      query = e.target.value;
      activeIdx = 0;
      renderList();
    });

    inp.addEventListener("keydown", (e) => {
      const filtered = getFiltered();
      if (e.key === "Escape") {
        overlay.remove();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) activeIdx = (activeIdx + 1) % filtered.length;
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        renderList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filtered[activeIdx];
        overlay.remove();
        if (chosen && typeof chosen.run === "function") chosen.run();
      }
    });
  }

  // Global keyboard shortcut Ctrl+K / Cmd+K
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      if (document.body.classList.contains("view-login")) return;
      e.preventDefault();
      openCommandPalette();
    }
  });

  // 5. LIVE CLOCK & GREETING HELPER
  function getGreeting() {
    const h = new Date().getHours();
    if (h < 11) return "Selamat Pagi";
    if (h < 15) return "Selamat Siang";
    if (h < 18) return "Selamat Sore";
    return "Selamat Malam";
  }

  function updateClock() {
    const el = document.getElementById("topbarClock");
    if (!el) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString("id-ID", { weekday: "short", day: "2-digit", month: "short" });
    const timeStr = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    el.textContent = `${dateStr} • ${timeStr}`;
  }

  // 6. PREPARATION CHECKLIST PERSISTENCE (Per User)
  function getChecklist(nip) {
    const k = `${CHECKLIST_KEY}_${String(nip || "guest").toLowerCase()}`;
    try {
      const parsed = JSON.parse(localStorage.getItem(k) || "null");
      if (parsed && typeof parsed === "object") return parsed;
    } catch {}
    return { playbook: false, amboja: false, device: false, firstSim: false };
  }

  function setChecklistItem(nip, key, val) {
    const k = `${CHECKLIST_KEY}_${String(nip || "guest").toLowerCase()}`;
    const cur = getChecklist(nip);
    cur[key] = Boolean(val);
    try {
      localStorage.setItem(k, JSON.stringify(cur));
    } catch {}
    return cur;
  }

  // 7. EXECUTIVE SVG VISUALIZATIONS (Zero External Dependencies)
  function renderReadinessGaugeSvg(score = 0, label = "Kesiapan") {
    const s = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
    const r = 46;
    const circ = 2 * Math.PI * r;
    const dash = (s / 100) * circ;
    const color = s >= 80 ? "#10b981" : s >= 65 ? "#38bdf8" : s > 0 ? "#f59e0b" : "#94a3b8";
    return `
      <div class="exec-gauge-wrap">
        <svg viewBox="0 0 120 120" width="116" height="116" class="exec-gauge-svg">
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="9" />
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"
            stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 60 60)" />
          <text x="60" y="57" text-anchor="middle" fill="#ffffff" font-size="25" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${s > 0 ? s : "—"}</text>
          <text x="60" y="74" text-anchor="middle" fill="rgba(226,232,240,0.8)" font-size="10" font-weight="700">${label}</text>
        </svg>
      </div>
    `;
  }

  function renderActivityTrendSvg(allLogs = []) {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const nextD = new Date(d);
      nextD.setDate(nextD.getDate() + 1);
      const count = allLogs.filter((l) => {
        const t = l.tsMs || new Date(l.created_at).getTime() || 0;
        return t >= d.getTime() && t < nextD.getTime();
      }).length;
      days.push({
        label: d.toLocaleDateString("id-ID", { weekday: "short", day: "2-digit" }),
        count
      });
    }

    const maxV = Math.max(4, ...days.map((d) => d.count));
    const W = 460;
    const H = 175;
    const padL = 28;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const pts = days.map((d, i) => {
      const x = padL + (plotW * i) / (days.length - 1);
      const y = padT + plotH - (d.count / maxV) * plotH;
      return { x: +x.toFixed(1), y: +y.toFixed(1), ...d };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
    const areaPath = `${linePath} L${pts[pts.length - 1].x},${padT + plotH} L${pts[0].x},${padT + plotH} Z`;

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;overflow:visible;">
        <defs>
          <linearGradient id="simetaTrendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0077B6" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#0077B6" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${[0, 0.5, 1]
          .map((frac) => {
            const y = (padT + plotH - frac * plotH).toFixed(1);
            const val = Math.round(frac * maxV);
            return `
              <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="3,3" />
              <text x="${padL - 6}" y="${Number(y) + 3}" text-anchor="end" font-size="10" fill="currentColor" opacity="0.55">${val}</text>
            `;
          })
          .join("")}
        <path d="${areaPath}" fill="url(#simetaTrendGrad)" />
        <path d="${linePath}" fill="none" stroke="#0077B6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        ${pts
          .map(
            (p) => `
          <circle cx="${p.x}" cy="${p.y}" r="4.2" fill="#ffffff" stroke="#0077B6" stroke-width="2.4" />
          <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" opacity="0.8">${p.count}</text>
          <text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6">${p.label}</text>
        `
          )
          .join("")}
      </svg>
    `;
  }

  function renderGradeDistributionSvg(users = [], results = []) {
    const grades = [
      { id: "BOD-3", color: "#F37021", soft: "rgba(243,112,33,0.16)" },
      { id: "BOD-4", color: "#0077B6", soft: "rgba(0,119,182,0.16)" },
      { id: "BOD-5", color: "#10B981", soft: "rgba(16,185,129,0.16)" }
    ];
    const rows = grades.map((g) => {
      const uCount = users.filter((u) => u.role !== "admin" && u.grade === g.id).length;
      const rList = results.filter((r) => r.grade === g.id);
      const avg = rList.length ? Math.round(rList.reduce((a, b) => a + (Number(b.score) || 0), 0) / rList.length) : 0;
      return { ...g, uCount, rCount: rList.length, avg };
    });

    return `
      <div class="grade-dist-list">
        ${rows
          .map(
            (r) => `
          <div class="grade-dist-row">
            <div class="grade-dist-head">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="grade-dot" style="background:${r.color};"></span>
                <strong>${r.id}</strong>
                <span class="grade-dist-meta">${r.uCount} Pegawai • ${r.rCount} Sesi</span>
              </div>
              <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;">${r.avg > 0 ? `${r.avg}/100` : "Belum ada skor"}</strong>
            </div>
            <div class="grade-dist-track">
              <div class="grade-dist-fill" style="width:${Math.max(r.avg, r.uCount > 0 ? 6 : 0)}%;background:${r.color};"></div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // 8. BREADCRUMB & SHELL MODE HELPERS
  function setBreadcrumb(section, page) {
    const el = document.getElementById("topbarBreadcrumb");
    if (!el) return;
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    el.innerHTML = page
      ? `<span class="bc-root">${esc(section)}</span><span class="bc-sep">/</span><span class="bc-cur">${esc(page)}</span>`
      : `<span class="bc-cur">${esc(section)}</span>`;
  }

  function setShellMode(mode) {
    // mode: "login" | "app" | "exam"
    document.body.classList.toggle("view-login", mode === "login");
    document.body.classList.toggle("exam-focus-mode", mode === "exam");
    closeMobileSidebar();
  }

  function init() {
    applyTheme(getTheme());
    setSidebarCollapsed(isSidebarCollapsed());
    updateClock();
    setInterval(updateClock, 30000);

    const themeBtn = document.getElementById("btnThemeToggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const collapseBtn = document.getElementById("btnSidebarToggle");
    if (collapseBtn) collapseBtn.addEventListener("click", toggleSidebar);

    const mobileBtn = document.getElementById("btnMobileMenu");
    if (mobileBtn) mobileBtn.addEventListener("click", toggleSidebar);

    const backdrop = document.getElementById("sidebarBackdrop");
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

    const cmdBtn = document.getElementById("btnOpenCmdK");
    if (cmdBtn) cmdBtn.addEventListener("click", openCommandPalette);

    const sideCmdBtn = document.getElementById("btnSideCmdK");
    if (sideCmdBtn) sideCmdBtn.addEventListener("click", openCommandPalette);
  }

  window.SimetaUX = {
    init,
    getTheme,
    applyTheme,
    toggleTheme,
    toggleSidebar,
    closeMobileSidebar,
    showToast,
    registerCommands,
    openCommandPalette,
    getGreeting,
    getChecklist,
    setChecklistItem,
    renderReadinessGaugeSvg,
    renderActivityTrendSvg,
    renderGradeDistributionSvg,
    setBreadcrumb,
    setShellMode
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
