// ============================================================================
// SIMETA — Multi-Company 10-Page Company Overview Booklet (BOD-3 & BOD-4)
// ============================================================================
(function () {
  // ==========================================================================
  // 1. MULTI-COMPANY 10-PAGE COMPANY OVERVIEW BOOKLET (BOD-3 & BOD-4)
  // ==========================================================================
  function getCompanyList() {
    if (window.SIMETA_COMPANIES && typeof window.SIMETA_COMPANIES.list === "function") {
      return window.SIMETA_COMPANIES.list();
    }
    return [];
  }

  function getCompanyConfig(companyId) {
    if (window.SIMETA_COMPANIES && typeof window.SIMETA_COMPANIES.get === "function") {
      return window.SIMETA_COMPANIES.get(companyId || "amboja");
    }
    return {
      id: "amboja",
      name: "AMBOJA",
      shortLabel: "AMBOJA",
      sector: "Teknologi Pangan",
      defaultRoleBod3: "GM of Earth Manufacturing",
      theme: {
        primary: "#00796b",
        dark: "#004d40",
        secondary: "#4b6e4e",
        soft: "#e0f2f1",
        softBorder: "#b2dfdb",
        accent: "#F37021",
        dirBg: "#cbece6",
        vpBg: "#ebfaf7"
      }
    };
  }

  function getCompanyPages(companyId, roleLabel) {
    if (window.SIMETA_COMPANIES && typeof window.SIMETA_COMPANIES.getPages === "function") {
      return window.SIMETA_COMPANIES.getPages(companyId || "amboja", roleLabel);
    }
    return [
      {
        pageNum: 1,
        shortTitle: "Sampul — AMBOJA",
        html: `<div class="ov-page"><h3>Dokumen Profil Perusahaan sedang dimuat...</h3></div>`
      }
    ];
  }

  function renderCompanyOverviewWidget(container, options = {}) {
    if (!container) return;
    const companies = getCompanyList();
    let activeCompanyId = options.companyId || "amboja";
    let curPage = 0; // 0-indexed
    let viewAll = Boolean(options.defaultViewAll);

    function drawOverview() {
      const co = getCompanyConfig(activeCompanyId);
      const effectiveRole =
        options.companyId && activeCompanyId === options.companyId && options.roleLabel
          ? options.roleLabel
          : co.defaultRoleBod3;
      const pages = getCompanyPages(activeCompanyId, effectiveRole);
      if (curPage >= pages.length) curPage = 0;
      const p = pages[curPage];
      const th = co.theme || {};
      const themeStyle = [
        `--ov-primary:${th.primary || "#00796b"}`,
        `--ov-dark:${th.dark || "#004d40"}`,
        `--ov-secondary:${th.secondary || "#4b6e4e"}`,
        `--ov-soft:${th.soft || "#e0f2f1"}`,
        `--ov-soft-border:${th.softBorder || "#b2dfdb"}`,
        `--ov-accent:${th.accent || "#F37021"}`,
        `--ov-dir-bg:${th.dirBg || "#cbece6"}`,
        `--ov-vp-bg:${th.vpBg || "#ebfaf7"}`
      ].join(";");

      const switcherHtml =
        companies.length > 1
          ? `
          <div class="ov-company-switcher" role="tablist" aria-label="Pilih Perusahaan Studi Kasus">
            ${companies
              .map((c) => {
                const isSel = c.id === co.id;
                const logoFn = window.SIMETA_COMPANIES && window.SIMETA_COMPANIES.BRAND_LOGOS && window.SIMETA_COMPANIES.BRAND_LOGOS[c.id];
                const miniLogo = typeof logoFn === "function" ? logoFn(28, 24) : "";
                return `
                  <button
                    type="button"
                    class="ov-co-pill ${isSel ? "active" : ""}"
                    data-ov-company="${c.id}"
                    style="--co-c1:${c.theme.primary};--co-dark:${c.theme.dark};"
                    role="tab"
                    aria-selected="${isSel ? "true" : "false"}"
                  >
                    <span class="ov-co-pill-logo">${miniLogo}</span>
                    <span class="ov-co-pill-meta">
                      <span class="ov-co-pill-name">${c.name}</span>
                      <span class="ov-co-pill-sec">${c.sector}</span>
                    </span>
                  </button>
                `;
              })
              .join("")}
          </div>
        `
          : "";

      container.innerHTML = `
        <div class="ov-booklet-shell" style="${themeStyle}">
          ${switcherHtml}

          <div class="ov-booklet-toolbar">
            <div class="ov-booklet-title-wrap">
              <span class="ov-badge-case">DOKUMEN PRA-ASESMEN • ${co.sector.toUpperCase()}</span>
              <div>
                <h3 class="ov-toolbar-title">Latar Belakang Perusahaan — ${co.name}</h3>
                <p class="ov-toolbar-sub">Pelajari profil, struktur organisasi (posisi ANDA: <strong>${effectiveRole}</strong>), produk, dan proses bisnis sebelum memulai ujian.</p>
              </div>
            </div>
            <div class="ov-toolbar-actions">
              <button type="button" class="pb-btn pb-btn-secondary" id="ovBtnToggleMode">
                ${viewAll ? "📄 Tampilan Per Halaman (1–10)" : "📜 Tampilkan Semua 10 Halaman"}
              </button>
              ${
                options.onContinueToInstructions
                  ? `<button type="button" class="pb-btn pb-btn-primary" id="ovBtnGoInstruct">Lanjut ke Instruksi Umum →</button>`
                  : ""
              }
            </div>
          </div>

          <div class="ov-toc-carousel">
            <button type="button" class="ov-toc-arrow left" id="ovTocLeft" aria-label="Geser ke kiri" title="Geser kiri">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="ov-toc-strip" id="ovTocStrip">
              ${pages
                .map(
                  (pg, i) => `
                <button
                  type="button"
                  class="ov-toc-chip ${!viewAll && curPage === i ? "active" : ""}"
                  data-ov-page="${i}"
                >
                  <span class="num">${pg.pageNum}</span>
                  <span>${pg.shortTitle}</span>
                </button>
              `
                )
                .join("")}
            </div>
            <button type="button" class="ov-toc-arrow right" id="ovTocRight" aria-label="Geser ke kanan" title="Geser kanan">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
          <div class="ov-toc-progress-rail" aria-hidden="true">
            <div class="ov-toc-progress-bar" id="ovTocProgBar" style="width:${Math.round(((curPage + 1) / pages.length) * 100)}%;"></div>
          </div>

          ${
            viewAll
              ? `
                <div class="ov-all-pages-stack">
                  ${pages
                    .map(
                      (pg) => `
                    <div class="ov-page-wrapper" id="ovPageAnchor_${pg.pageNum}">
                      <div class="ov-page-indicator">${co.name} • Halaman ${pg.pageNum} dari ${pages.length} — ${pg.shortTitle}</div>
                      ${pg.html}
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
              : `
                <div class="ov-single-page-stage">
                  <div class="ov-page-wrapper">
                    <div class="ov-page-indicator">${co.name} • Halaman ${p.pageNum} dari ${pages.length} — ${p.shortTitle}</div>
                    ${p.html}
                  </div>
                  <div class="ov-page-nav-bar">
                    <button type="button" class="pb-btn pb-btn-secondary" id="ovPrevPage" ${curPage === 0 ? "disabled" : ""}>
                      ‹ Halaman Sebelumnya
                    </button>
                    <span class="ov-page-count">Halaman <strong>${p.pageNum}</strong> / ${pages.length}</span>
                    <button type="button" class="pb-btn pb-btn-primary" id="ovNextPage" ${curPage === pages.length - 1 ? "disabled" : ""}>
                      Halaman Berikutnya ›
                    </button>
                  </div>
                </div>
              `
          }
        </div>
      `;

      container.querySelectorAll("[data-ov-company]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextId = btn.getAttribute("data-ov-company");
          if (nextId && nextId !== activeCompanyId) {
            activeCompanyId = nextId;
            curPage = 0;
            drawOverview();
          }
        });
      });

      const btnMode = container.querySelector("#ovBtnToggleMode");
      if (btnMode) {
        btnMode.addEventListener("click", () => {
          viewAll = !viewAll;
          drawOverview();
        });
      }

      const btnGoInst = container.querySelector("#ovBtnGoInstruct");
      if (btnGoInst && typeof options.onContinueToInstructions === "function") {
        btnGoInst.addEventListener("click", options.onContinueToInstructions);
      }

      const tocStrip = container.querySelector("#ovTocStrip");
      const btnLeft = container.querySelector("#ovTocLeft");
      const btnRight = container.querySelector("#ovTocRight");
      const progBar = container.querySelector("#ovTocProgBar");
      if (tocStrip) {
        const syncTocArrows = () => {
          const maxScroll = Math.max(0, tocStrip.scrollWidth - tocStrip.clientWidth);
          if (btnLeft) btnLeft.classList.toggle("hidden", tocStrip.scrollLeft <= 4);
          if (btnRight) btnRight.classList.toggle("hidden", maxScroll <= 4 || tocStrip.scrollLeft >= maxScroll - 4);
          if (progBar && maxScroll > 4) {
            const scrollPct = Math.round(((tocStrip.scrollLeft + tocStrip.clientWidth) / tocStrip.scrollWidth) * 100);
            const pagePct = Math.round(((curPage + 1) / pages.length) * 100);
            progBar.style.width = `${Math.max(12, Math.min(100, viewAll ? scrollPct : pagePct))}%`;
          }
        };
        if (btnLeft) {
          btnLeft.addEventListener("click", () => tocStrip.scrollBy({ left: -260, behavior: "smooth" }));
        }
        if (btnRight) {
          btnRight.addEventListener("click", () => tocStrip.scrollBy({ left: 260, behavior: "smooth" }));
        }
        tocStrip.addEventListener(
          "wheel",
          (e) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              e.preventDefault();
              tocStrip.scrollBy({ left: e.deltaY * 1.4, behavior: "smooth" });
            }
          },
          { passive: false }
        );
        tocStrip.addEventListener("scroll", syncTocArrows, { passive: true });
        const activeChip = tocStrip.querySelector(".ov-toc-chip.active");
        if (activeChip && typeof activeChip.scrollIntoView === "function") {
          setTimeout(() => {
            activeChip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            syncTocArrows();
          }, 20);
        } else {
          setTimeout(syncTocArrows, 20);
        }
      }

      container.querySelectorAll("[data-ov-page]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const targetIdx = Number(chip.getAttribute("data-ov-page"));
          if (viewAll) {
            const anchor = container.querySelector(`#ovPageAnchor_${targetIdx + 1}`);
            if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            curPage = targetIdx;
            drawOverview();
          }
        });
      });

      const prevP = container.querySelector("#ovPrevPage");
      if (prevP) {
        prevP.addEventListener("click", () => {
          if (curPage > 0) {
            curPage--;
            drawOverview();
          }
        });
      }

      const nextP = container.querySelector("#ovNextPage");
      if (nextP) {
        nextP.addEventListener("click", () => {
          if (curPage < pages.length - 1) {
            curPage++;
            drawOverview();
          }
        });
      }
    }

    drawOverview();
  }

  // ==========================================================================
  // 2. FLOATING / MODAL DRAWER LAUNCHER (BOD-3 & BOD-4 ONLY!)
  // ==========================================================================
  function openCompanyOverviewModal(initialTab = "overview", roleLabel = "", companyId = "amboja") {
    try {
      const sess = JSON.parse(localStorage.getItem("askrindo_session_v1") || "null");
      if (sess && sess.role !== "admin" && !sess.allow_all_grades && sess.grade === "BOD-5") {
        if (window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
          window.SimetaDialog.alert({
            variant: "info",
            icon: "info",
            badge: "KHUSUS BOD-3 & BOD-4",
            title: "Profil Perusahaan Khusus BOD-3 / BOD-4",
            message: "Katalog profil perusahaan simulasi (AMBOJA, NUSAENERGA, VITALIS MEDIKA, SAMUDRA LOGISTIK) hanya digunakan pada asesmen level BOD-3 dan BOD-4. Untuk level BOD-5, silakan gunakan rangkaian 6 tes Virtual Assessment BOD-5."
          });
        }
        return;
      }
    } catch {}
    const existing = document.getElementById("simetaPlaybookOverlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "simetaPlaybookOverlay";
    overlay.className = "pb-modal-overlay";

    const totalCompanies = Math.max(1, getCompanyList().length);
    overlay.innerHTML = `
      <div class="pb-modal-dialog">
        <div class="pb-modal-top-tabs">
          <div class="pb-modal-tab-group">
            <button type="button" class="pb-modal-tab active">
              📖 Profil Perusahaan Simulasi (${totalCompanies} Perusahaan • 10 Hal)
            </button>
          </div>
          <button type="button" class="pb-modal-close" id="pbModalCloseBtn">✕ Tutup</button>
        </div>
        <div class="pb-modal-content" id="pbModalBody"></div>
      </div>
    `;

    const body = overlay.querySelector("#pbModalBody");
    renderCompanyOverviewWidget(body, {
      companyId: companyId || "amboja",
      roleLabel,
      defaultViewAll: false
    });

    const closeBtn = overlay.querySelector("#pbModalCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => overlay.remove());
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
  }

  window.PortraiPlaybook = {
    renderCompanyOverviewWidget,
    openModal: openCompanyOverviewModal
  };
  window.SimetaOverview = window.PortraiPlaybook;
})();
