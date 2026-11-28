// ============================================================================
// SIMETA × PortrAI — Multi-Company 10-Page Simulation Catalog (BOD-3 & BOD-4)
// 4 Lengkap Perusahaan Fiktif (40 Halaman Editorial):
// 1. AMBOJA          — Teknologi Pangan Bumi & Ruang Angkasa (Tapunesia) [100% Faithful PDF]
// 2. NUSAENERGA      — Energi Bersih, Smart Grid & Baterai EV (Republik Maritim Nusakarya)
// 3. VITALIS MEDIKA  — Biofarma, Diagnostik AI & RS Pintar (Republik Sentralia)
// 4. SAMUDRA LOGISTIK— Pelabuhan Otomatis, Kargo Maritim & Rantai Pasok AI (Nusantara Raya)
// ============================================================================
(function () {
  // Editorial Vector Illustration Helper (Crisp Corporate SVG — Zero Emojis!)
  function prodSvg(kind, c1, c2, bg) {
    const icons = {
      // AMBOJA (9 Products)
      spaceCrop: `<circle cx="28" cy="28" r="17" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="3 2.5"/><path d="M28 38V23" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/><path d="M28 27c-6-1-9-5-8-10 5-1 9 2 8 10z" fill="${c1}" fill-opacity="0.28" stroke="${c1}" stroke-width="1.8"/><path d="M28 24c6-1 9-5 8-9-5-1-8 2-8 9z" fill="${c2}" fill-opacity="0.32" stroke="${c2}" stroke-width="1.8"/><circle cx="42" cy="14" r="3" fill="${c2}"/>`,
      efficientCrop: `<path d="M16 39h24" stroke="${c1}" stroke-width="2.2" stroke-linecap="round"/><path d="M28 39V17" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/><path d="M28 31c-7 0-11-4-11-9 6 0 11 3 11 9z" fill="${c2}" fill-opacity="0.28" stroke="${c2}" stroke-width="1.8"/><path d="M28 24c7 0 11-4 11-9-6 0-11 3-11 9z" fill="${c1}" fill-opacity="0.28" stroke="${c1}" stroke-width="1.8"/><path d="M23 43l5-4 5 4" fill="none" stroke="${c2}" stroke-width="1.8" stroke-linecap="round"/>`,
      culturedMeat: `<ellipse cx="28" cy="28" rx="16" ry="12" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><circle cx="22" cy="26" r="4" fill="${c2}" fill-opacity="0.35" stroke="${c2}" stroke-width="1.6"/><circle cx="34" cy="29" r="3.5" fill="${c1}" fill-opacity="0.32" stroke="${c1}" stroke-width="1.6"/><circle cx="29" cy="22" r="2.2" fill="${c2}"/><path d="M16 39l6-4m18 4l-6-4" stroke="${c1}" stroke-width="1.6" stroke-linecap="round"/>`,
      spaceMeal: `<rect x="13" y="16" width="30" height="24" rx="5" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="40" stroke="${c1}" stroke-width="1.8"/><line x1="28" y1="28" x2="43" y2="28" stroke="${c1}" stroke-width="1.8"/><circle cx="20.5" cy="28" r="4.2" fill="${c2}" fill-opacity="0.35" stroke="${c2}" stroke-width="1.6"/><circle cx="35.5" cy="22" r="2.5" fill="${c1}"/><rect x="32.5" y="32" width="6" height="4" rx="1.5" fill="${c2}"/>`,
      mealBar: `<rect x="12" y="20" width="32" height="16" rx="4" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/><line x1="22" y1="20" x2="22" y2="36" stroke="${c1}" stroke-width="1.6"/><line x1="34" y1="20" x2="34" y2="36" stroke="${c1}" stroke-width="1.6"/><path d="M18 14l4 4m16-4l-4 4" stroke="${c2}" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="28" r="2.5" fill="${c1}"/>`,
      waterDrop: `<path d="M28 11 C28 11 16 25 16 33 a12 12 0 0 0 24 0 C40 25 28 11 28 11Z" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="2.2"/><path d="M23 32a5 5 0 0 0 5 5" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round"/><circle cx="38" cy="17" r="2.5" fill="${c2}"/>`,
      fertilizer: `<path d="M19 38h18l-2-14H21z" fill="${c2}" fill-opacity="0.22" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><path d="M24 24c0-5 2-9 4-11 2 2 4 6 4 11" fill="none" stroke="${c2}" stroke-width="2"/><path d="M28 19c-4-3-8-2-9 1 3 2 6 2 9-1z" fill="${c1}"/><path d="M28 19c4-3 8-2 9 1-3 2-6 2-9-1z" fill="${c2}"/>`,
      smartPack: `<path d="M15 21l13-7 13 7v15l-13 7-13-7z" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><path d="M15 21l13 7 13-7M28 28v15" stroke="${c1}" stroke-width="1.8"/><path d="M24 24l4-4 4 4" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
      nanobot: `<circle cx="28" cy="28" r="6" fill="${c1}" fill-opacity="0.28" stroke="${c1}" stroke-width="2"/><circle cx="15" cy="18" r="3" fill="${c2}"/><circle cx="41" cy="18" r="3" fill="${c2}"/><circle cx="15" cy="38" r="3" fill="${c1}"/><circle cx="41" cy="38" r="3" fill="${c1}"/><path d="M18 20l6 4m14-4l-6 4m-14 12l6-4m14 4l-6-4" stroke="${c1}" stroke-width="1.8"/>`,

      // NUSAENERGA (9 Products)
      solarFloat: `<polygon points="14,32 24,18 42,18 32,32" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><line x1="21" y1="25" x2="35" y2="25" stroke="${c1}" stroke-width="1.5"/><line x1="28" y1="18" x2="22" y2="32" stroke="${c1}" stroke-width="1.5"/><path d="M12 38q4-3 8 0t8 0t8 0t8 0" fill="none" stroke="${c2}" stroke-width="2.2" stroke-linecap="round"/>`,
      offshoreWind: `<line x1="28" y1="24" x2="28" y2="41" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/><path d="M28 24l-2-12 5 9zM28 24l11 4-10 2zM28 24l-9 7 6-9z" fill="${c2}" fill-opacity="0.35" stroke="${c1}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="28" cy="24" r="2.6" fill="${c1}"/><path d="M14 42h28" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
      hydroWave: `<path d="M12 24q8-8 16 0t16 0" fill="none" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/><path d="M12 33q8-8 16 0t16 0" fill="none" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/><circle cx="28" cy="16" r="4" fill="${c1}" fill-opacity="0.25" stroke="${c1}" stroke-width="1.8"/>`,
      bess: `<rect x="13" y="18" width="26" height="20" rx="4" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2.2"/><rect x="39" y="24" width="4" height="8" rx="1.5" fill="${c1}"/><path d="M27 21l-5 8h5l-2 6 7-9h-5z" fill="${c2}"/>`,
      evPack: `<rect x="13" y="16" width="30" height="24" rx="5" fill="${c2}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/><rect x="17" y="21" width="6" height="14" rx="1.5" fill="${c1}" fill-opacity="0.65"/><rect x="25" y="21" width="6" height="14" rx="1.5" fill="${c1}" fill-opacity="0.85"/><rect x="33" y="21" width="6" height="14" rx="1.5" fill="${c2}"/>`,
      smartGrid: `<circle cx="28" cy="28" r="5" fill="${c2}"/><circle cx="15" cy="17" r="3.2" fill="${c1}"/><circle cx="41" cy="17" r="3.2" fill="${c1}"/><circle cx="15" cy="39" r="3.2" fill="${c1}"/><circle cx="41" cy="39" r="3.2" fill="${c1}"/><path d="M18 19l7 6m13-6l-7 6m-13 12l7-6m13 6l-7-6" stroke="${c1}" stroke-width="1.8"/><circle cx="28" cy="28" r="15" fill="none" stroke="${c2}" stroke-width="1.4" stroke-dasharray="3 3"/>`,
      greenH2: `<circle cx="22" cy="28" r="9" fill="${c1}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/><circle cx="36" cy="23" r="6" fill="${c2}" fill-opacity="0.28" stroke="${c2}" stroke-width="2"/><circle cx="36" cy="35" r="5" fill="${c1}" fill-opacity="0.25" stroke="${c1}" stroke-width="1.8"/><text x="22" y="31.5" text-anchor="middle" fill="${c1}" font-size="9.5" font-weight="800" font-family="Segoe UI,sans-serif">H2</text>`,
      carbonTrack: `<rect x="13" y="15" width="30" height="24" rx="4" fill="${c1}" fill-opacity="0.12" stroke="${c1}" stroke-width="2"/><polyline points="17,33 23,26 29,29 38,20" fill="none" stroke="${c2}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="20" r="2.8" fill="${c2}"/>`,
      recell: `<path d="M28 13a15 15 0 1 1-13 7.5" fill="none" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/><polyline points="13,15 15,21 21,19" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 21l-4 7h4l-2 6 6-8h-4z" fill="${c2}"/>`,

      // VITALIS MEDIKA (9 Products)
      mrna: `<path d="M17 14c0 9 22 9 22 18M39 14c0 9-22 9-22 18M17 32c0 6 11 8 22 10" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round"/><line x1="21" y1="19" x2="35" y2="19" stroke="${c2}" stroke-width="1.8"/><line x1="21" y1="27" x2="35" y2="27" stroke="${c2}" stroke-width="1.8"/><circle cx="17" cy="14" r="2.5" fill="${c2}"/><circle cx="39" cy="14" r="2.5" fill="${c1}"/>`,
      biomab: `<circle cx="28" cy="28" r="14" fill="${c1}" fill-opacity="0.12" stroke="${c1}" stroke-width="2"/><path d="M28 28v10M28 28l-8-8M28 28l8-8" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="${c1}"/><circle cx="36" cy="20" r="3" fill="${c1}"/>`,
      serum: `<path d="M24 13h8v7l6 15a4 4 0 0 1-3.7 5.5H21.7A4 4 0 0 1 18 35l6-15z" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><path d="M20 33h16" stroke="${c2}" stroke-width="2.4"/>`,
      mriScan: `<circle cx="28" cy="27" r="14" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2.4"/><circle cx="28" cy="27" r="7.5" fill="#ffffff" stroke="${c2}" stroke-width="2"/><rect x="16" y="39" width="24" height="4" rx="2" fill="${c1}"/>`,
      genopulse: `<rect x="13" y="15" width="30" height="26" rx="5" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><polyline points="16,28 22,28 25,20 29,35 33,25 36,28 40,28" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
      smartIcu: `<path d="M28 38s-12-7.5-12-16a7 7 0 0 1 12-4.8A7 7 0 0 1 40 22c0 8.5-12 16-12 16z" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/><path d="M28 22v8M24 26h8" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>`,
      cryoVault: `<rect x="14" y="16" width="28" height="24" rx="5" fill="${c1}" fill-opacity="0.15" stroke="${c1}" stroke-width="2"/><path d="M28 20v16M21 24l14 8M35 24l-14 8" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
      bioPack: `<rect x="16" y="14" width="24" height="28" rx="4" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><path d="M28 22v12M22 28h12" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>`,
      zeroPath: `<path d="M28 13l13 5v10c0 8-5.5 13-13 16-7.5-3-13-8-13-16V18z" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><path d="M22 28l4 4 8-8" fill="none" stroke="${c2}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,

      // SAMUDRA LOGISTIK (9 Products)
      autoCrane: `<path d="M14 40h28M20 40V16h20M20 22l12-6M36 16v11" stroke="${c1}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="27" width="12" height="8" rx="1.5" fill="${c2}" fill-opacity="0.35" stroke="${c2}" stroke-width="1.8"/>`,
      smartBerth: `<path d="M13 31l5-8h20l5 8-4 6H17z" fill="${c1}" fill-opacity="0.18" stroke="${c1}" stroke-width="2" stroke-linejoin="round"/><rect x="22" y="16" width="12" height="7" rx="1.5" fill="${c2}" fill-opacity="0.35" stroke="${c2}" stroke-width="1.8"/><path d="M12 41q4-2.5 8 0t8 0t8 0t8 0" fill="none" stroke="${c1}" stroke-width="2"/>`,
      roboYard: `<rect x="14" y="20" width="28" height="14" rx="4" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/><rect x="19" y="24" width="18" height="6" rx="1.5" fill="${c2}" fill-opacity="0.35" stroke="${c2}" stroke-width="1.6"/><circle cx="20" cy="38" r="3" fill="${c1}"/><circle cx="36" cy="38" r="3" fill="${c1}"/>`,
      greenFeeder: `<path d="M14 33l4-9h20l4 9-5 6H19z" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/><path d="M28 24c0-5 4-9 9-9 0 5-3 9-9 9z" fill="${c2}" fill-opacity="0.4" stroke="${c2}" stroke-width="1.8"/>`,
      reeferLink: `<rect x="13" y="18" width="30" height="20" rx="4" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><path d="M28 22v12M23 25l10 6M33 25l-10 6" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
      expressRoro: `<path d="M14 32h28l-4 7H18z" fill="${c1}" fill-opacity="0.2" stroke="${c1}" stroke-width="2"/><path d="M18 23h16l5 9H18z" fill="${c2}" fill-opacity="0.24" stroke="${c2}" stroke-width="1.8"/><line x1="12" y1="27" x2="17" y2="27" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
      portTwin: `<polygon points="28,13 42,20 42,35 28,42 14,35 14,20" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><path d="M14 20l14 7 14-7M28 27v15" stroke="${c2}" stroke-width="2"/>`,
      eCustoms: `<rect x="16" y="13" width="24" height="30" rx="4" fill="${c1}" fill-opacity="0.14" stroke="${c1}" stroke-width="2"/><path d="M22 23h12M22 29h8" stroke="${c1}" stroke-width="2" stroke-linecap="round"/><circle cx="35" cy="35" r="6" fill="${c2}"/><path d="M32.5 35l1.8 1.8 3.2-3.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`,
      shorePower: `<rect x="15" y="17" width="14" height="24" rx="3" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/><path d="M29 29h6a5 5 0 0 0 5-5v-3" fill="none" stroke="${c2}" stroke-width="2.2" stroke-linecap="round"/><path d="M22 22l-3 6h3l-1.5 5 5-7h-3z" fill="${c2}"/><circle cx="40" cy="19" r="3" fill="${c2}"/>`,

      // Shared B2B Nodes
      nodeProd: `<rect x="12" y="24" width="32" height="17" rx="3" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2"/><path d="M16 24V15h7v9M27 24l6-6v6l6-6v6" fill="none" stroke="${c2}" stroke-width="2" stroke-linejoin="round"/><rect x="17" y="30" width="5" height="5" rx="1" fill="${c1}"/><rect x="26" y="30" width="5" height="5" rx="1" fill="${c1}"/><rect x="35" y="30" width="5" height="5" rx="1" fill="${c2}"/>`,
      nodePartner: `<circle cx="20" cy="22" r="5" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="2"/><circle cx="36" cy="22" r="5" fill="${c2}" fill-opacity="0.25" stroke="${c2}" stroke-width="2"/><path d="M12 38c0-5 3.6-8 8-8s8 3 8 8M28 38c0-5 3.6-8 8-8s8 3 8 8" fill="none" stroke="${c1}" stroke-width="2" stroke-linecap="round"/><path d="M25 22h6" stroke="${c2}" stroke-width="2" stroke-dasharray="2 2"/>`
    };
    return `<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true"><rect width="56" height="56" rx="12" fill="${bg}"/>${icons[kind] || icons.spaceCrop}</svg>`;
  }

  // Corporate Emblem SVGs (100% Vector Brand Marks)
  const BRAND_LOGOS = {
    amboja: (w = 96, h = 80) => `<svg viewBox="0 0 120 100" width="${w}" height="${h}" aria-hidden="true">
      <path d="M60 10 L95 85 L74 85 L60 52 L46 85 L25 85 Z" fill="#18a999"/>
      <path d="M25 85 C40 55, 65 48, 86 65 L95 85 L74 85 C62 68, 45 68, 25 85 Z" fill="#b2dfdb"/>
      <path d="M55 40 C68 42, 82 55, 95 85 L74 85 C66 64, 58 55, 48 52 Z" fill="#6b8e23"/>
    </svg>`,
    nusaenerga: (w = 96, h = 80) => `<svg viewBox="0 0 120 100" width="${w}" height="${h}" aria-hidden="true">
      <circle cx="60" cy="50" r="38" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3.5"/>
      <path d="M66 16 L36 56 L58 56 L50 86 L84 44 L62 44 Z" fill="#f59e0b"/>
      <path d="M24 68 Q60 52 96 68" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    vitalis: (w = 96, h = 80) => `<svg viewBox="0 0 120 100" width="${w}" height="${h}" aria-hidden="true">
      <polygon points="60,10 96,30 96,70 60,90 24,70 24,30" fill="rgba(56,189,248,0.18)" stroke="#60a5fa" stroke-width="3.5"/>
      <rect x="52" y="28" width="16" height="44" rx="5" fill="#38bdf8"/>
      <rect x="38" y="42" width="44" height="16" rx="5" fill="#93c5fd"/>
      <circle cx="60" cy="50" r="5" fill="#1e3a8a"/>
    </svg>`,
    samudra: (w = 96, h = 80) => `<svg viewBox="0 0 120 100" width="${w}" height="${h}" aria-hidden="true">
      <path d="M20 56 L60 18 L100 56 L84 56 L60 33 L36 56 Z" fill="#38bdf8"/>
      <path d="M18 68 Q40 54 60 68 T102 68" fill="none" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 82 Q45 72 60 82 T94 82" fill="none" stroke="#93c5fd" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`
  };

  // Helper: Magazine Cover HTML (Page 1) with Real Generated Editorial Photography
  function buildCoverPage(cfg) {
    return {
      pageNum: 1,
      shortTitle: `Sampul — ${cfg.name}`,
      html: `
        <div class="ov-page ov-page-cover ov-page-cover-editorial">
          <div class="ov-cover-hero-bg" style="background-image:url('${cfg.heroImg}');"></div>
          <div class="ov-cover-hero-scrim"></div>
          <div class="ov-cover-inner">
            <div class="ov-cover-top-row">
              <span class="ov-cover-pill">SIMETA — Simulasi Assessment Terpadu</span>
              <span class="ov-cover-pill subtle">${cfg.sector}</span>
            </div>

            <div class="ov-cover-center">
              <div class="ov-amboja-logo">${BRAND_LOGOS[cfg.id](88, 74)}</div>
              <div class="ov-cover-brand">${cfg.spacedBrand}</div>
              <div class="ov-cover-sub">L A T A R &nbsp; B E L A K A N G &nbsp; P E R U S A H A A N</div>
              <div class="ov-cover-tagline">${cfg.tagline}</div>
            </div>

            <div class="ov-cover-stats-strip">
              <div class="ov-cover-stat"><small>Kantor Pusat</small><strong>${cfg.country}</strong></div>
              <div class="ov-cover-stat"><small>Tahun Berdiri</small><strong>${cfg.foundedYear}</strong></div>
              <div class="ov-cover-stat"><small>Total SDM</small><strong>${cfg.employees}</strong></div>
              <div class="ov-cover-stat"><small>Model Bisnis</small><strong>${cfg.businessModel}</strong></div>
            </div>

            <div class="ov-cover-visual">
              <div class="ov-cover-disclaimer">
                Seluruh karakter, nama organisasi serta kejadian yang digambarkan dalam simulasi ini adalah fiktif.
                Semua kemiripan terhadap individu, organisasi, atau kejadian nyata adalah suatu kebetulan belaka.
              </div>
            </div>
          </div>
        </div>
      `
    };
  }

  // Helper: Closing Cover HTML (Page 10)
  function buildClosingPage(cfg) {
    return {
      pageNum: 10,
      shortTitle: `Penutup — ${cfg.name}`,
      html: `
        <div class="ov-page ov-page-cover ov-page-cover-editorial" style="min-height:380px;">
          <div class="ov-cover-hero-bg" style="background-image:url('${cfg.heroImg}');opacity:0.32;"></div>
          <div class="ov-cover-hero-scrim"></div>
          <div class="ov-cover-inner" style="justify-content:space-between;min-height:340px;">
            <div class="ov-cover-top-row">
              <span class="ov-cover-pill">${cfg.name} • DOKUMEN RESMI SIMULASI</span>
              <span class="ov-cover-pill subtle">BOD-3 &amp; BOD-4</span>
            </div>
            <div class="ov-cover-center" style="margin:24px 0;">
              <div class="ov-amboja-logo">${BRAND_LOGOS[cfg.id](74, 62)}</div>
              <div class="ov-cover-brand" style="font-size:34px;letter-spacing:6px;">${cfg.name}</div>
              <div style="font-size:13.5px;opacity:0.9;margin-top:8px;">Dokumen Latar Belakang Perusahaan Simulasi (${cfg.sector})</div>
            </div>
            <div style="font-size:12px;opacity:0.88;text-align:center;padding-top:14px;border-top:1px solid rgba(255,255,255,0.22);">
              <em>Materi Studi Kasus Simulasi Internal • SIMETA Assessment Center</em>
            </div>
          </div>
        </div>
      `
    };
  }

  // Helper: Build Standard 10-Page Booklet from Structured Company Definition
  function buildCompanyPages(cfg, roleLabel) {
    const activeRole = roleLabel || cfg.defaultRoleBod3;
    const t = cfg.theme;

    // Page 2: Tentang, Visi, Misi, Nilai
    const page2 = {
      pageNum: 2,
      shortTitle: "Tentang, Visi, Misi & Nilai",
      html: `
        <div class="ov-page">
          <div class="ov-page-head">
            <div><h2 class="ov-h2">TENTANG<br/>PERUSAHAAN</h2></div>
            <div class="ov-mini-logo">${BRAND_LOGOS[cfg.id](56, 46)}</div>
          </div>

          <p class="ov-p">${cfg.aboutIntro}</p>
          <ul class="ov-bullet-list">
            ${cfg.productionLines.map((l) => `<li>${l}</li>`).join("")}
          </ul>
          <p class="ov-p">${cfg.aboutHistory}</p>

          <div class="ov-vmn-grid">
            <div class="ov-vmn-row">
              <div class="ov-vmn-label teal">VISI</div>
              <div class="ov-vmn-body">${cfg.vision}</div>
            </div>
            <div class="ov-vmn-row">
              <div class="ov-vmn-label olive">MISI</div>
              <div class="ov-vmn-body">
                ${cfg.missions.map((m) => `<p><strong>${m.title}:</strong> ${m.desc}</p>`).join("")}
              </div>
            </div>
            <div class="ov-vmn-row">
              <div class="ov-vmn-label teal">NILAI</div>
              <div class="ov-vmn-body">
                ${cfg.values.map((v) => `<p><strong>${v.name}</strong> — ${v.desc}</p>`).join("")}
              </div>
            </div>
          </div>

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 3: Rincian Kunci, Pemegang Saham, Proses Bisnis B2B (Crisp Vector Icons!)
    const page3 = {
      pageNum: 3,
      shortTitle: "Rincian Kunci & Proses Bisnis",
      html: `
        <div class="ov-page">
          <div style="display:flex;justify-content:flex-end;margin-bottom:16px;">
            <span class="ov-section-ribbon">RINCIAN KUNCI</span>
          </div>

          <table class="ov-kv-table">
            <tbody>
              <tr><td>Jumlah Karyawan Total</td><td>:</td><td><strong>${cfg.employees}</strong></td></tr>
              <tr><td>Badan Usaha</td><td>:</td><td><strong>${cfg.legalEntity}</strong></td></tr>
              <tr><td>Tahun Pendirian</td><td>:</td><td><strong>${cfg.foundedYear}</strong></td></tr>
              <tr><td>Industri Utama</td><td>:</td><td><strong>${cfg.sector}</strong></td></tr>
              <tr><td>Model Bisnis</td><td>:</td><td><strong>${cfg.businessModelFull}</strong></td></tr>
              <tr><td>Pemegang Saham</td><td>:</td><td>Lihat tabel komposisi di bawah</td></tr>
            </tbody>
          </table>

          <div class="ov-shareholder-card">
            <div class="ov-shareholder-head">
              Komposisi Pemegang Saham dalam Perusahaan<br/>pada tanggal 31 Desember 20XX-1
            </div>
            <table class="ov-shareholder-table">
              <tbody>
                ${cfg.shareholders
                  .map(
                    (s) => `
                  <tr>
                    <td>
                      <strong>${s.name}</strong>
                      ${s.note ? `<div class="sub"><em>${s.note}</em></div>` : ""}
                    </td>
                    <td class="pct">${s.pct}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div style="margin-top:24px;margin-bottom:12px;">
            <span class="ov-section-ribbon">PROSES BISNIS</span>
          </div>
          <p class="ov-p">${cfg.b2bIntro}</p>

          <div class="ov-b2b-flow">
            <div class="ov-b2b-node">
              <div class="ov-b2b-icon-svg">${prodSvg("nodeProd", t.primary, t.accent, t.soft)}</div>
              <h4>${cfg.b2bLeftTitle}</h4>
              <ul>${cfg.b2bLeftItems.map((x) => `<li>${x}</li>`).join("")}</ul>
            </div>
            <div class="ov-b2b-arrow">
              <span>${cfg.b2bFlowLabel}</span>
              <div class="arrow-line">➔</div>
            </div>
            <div class="ov-b2b-node">
              <div class="ov-b2b-icon-svg">${prodSvg("nodePartner", t.primary, t.accent, t.soft)}</div>
              <h4>${cfg.b2bRightTitle}</h4>
              <ul>${cfg.b2bRightItems.map((x) => `<li>${x}</li>`).join("")}</ul>
            </div>
          </div>

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 4: Milestone
    const page4 = {
      pageNum: 4,
      shortTitle: `Milestone (${cfg.foundedYear} s/d 20XX-1)`,
      html: `
        <div class="ov-page">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-size:12px;font-weight:700;color:var(--ov-primary);letter-spacing:0.8px;">JEJAK PERTUMBUHAN</div>
              <h2 class="ov-h2" style="margin:0;">MILESTONE ${cfg.name}</h2>
            </div>
            <span class="ov-section-ribbon">MILESTONE</span>
          </div>

          <div class="ov-milestone-chart">
            <svg viewBox="0 0 780 140" width="100%" height="130" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ovCurveGrad_${cfg.id}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${t.primary}" stop-opacity="0.28"/>
                  <stop offset="100%" stop-color="${t.primary}" stop-opacity="0.0"/>
                </linearGradient>
              </defs>
              <path d="M 20 120 Q 110 45, 220 55 T 430 62 T 620 35 L 750 18 L 750 130 L 20 130 Z" fill="url(#ovCurveGrad_${cfg.id})"/>
              <path d="M 20 120 Q 110 45, 220 55 T 430 62 T 620 35 L 750 18" fill="none" stroke="${t.primary}" stroke-width="5" stroke-linecap="round"/>
              <circle cx="45" cy="100" r="6" fill="${t.dark}"/>
              <circle cx="195" cy="54" r="6" fill="${t.dark}"/>
              <circle cx="330" cy="60" r="6" fill="${t.dark}"/>
              <circle cx="470" cy="58" r="6" fill="${t.dark}"/>
              <circle cx="615" cy="36" r="6" fill="${t.dark}"/>
              <circle cx="745" cy="19" r="7" fill="${t.accent}"/>
            </svg>
          </div>

          <div class="ov-milestone-grid">
            ${cfg.milestones
              .map(
                (ms) => `
              <div class="ov-ms-card ${ms.highlight ? "highlight" : ""}">
                <div class="ov-ms-year">${ms.year}</div>
                <ul>${ms.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 5: Struktur Organisasi Korporat
    const org = cfg.corporateOrg;
    const page5 = {
      pageNum: 5,
      shortTitle: "Struktur Organisasi Korporat",
      html: `
        <div class="ov-page">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <div class="ov-org-top-pill">
              <div class="role">PRESIDENT DIRECTOR</div>
              <div class="name">${org.presidentDirector}</div>
            </div>
            <h2 class="ov-h2" style="margin:0;text-align:right;">STRUKTUR<br/>ORGANISASI</h2>
          </div>

          <div class="ov-org-directors">
            ${org.directors
              .map(
                (dir) => `
              <div class="ov-org-dir-block">
                <div class="ov-org-box dir">
                  <div class="r">${dir.title}</div>
                  <div class="n">${dir.name}</div>
                </div>
                <div class="ov-org-desc">${dir.desc}</div>
                ${
                  dir.vps && dir.vps.length
                    ? `
                  <div class="${dir.vps.length === 3 ? "ov-org-subgrid-3" : "ov-org-subgrid-2"}">
                    ${dir.vps
                      .map(
                        (vp) => `
                      <div class="ov-org-box vp">
                        <div class="r">${vp.title}</div>
                        <div class="n">${vp.name}</div>
                        ${vp.note ? `<div class="ov-org-mini-note">${vp.note}</div>` : ""}
                        ${(vp.leaves || []).map((lf) => `<div class="ov-org-leaf">• <strong>${lf.role}:</strong> ${lf.name}</div>`).join("")}
                        ${(vp.avps || [])
                          .map(
                            (avp) => `
                          <div class="ov-org-avp">
                            <strong>${avp.title}</strong> — ${avp.name}
                            ${(avp.gms || [])
                              .map((gm) =>
                                gm.isYou
                                  ? `<div class="ov-org-leaf you">★ <strong>${gm.role}: ANDA (${activeRole})</strong></div>`
                                  : `<div class="ov-org-leaf">• ${gm.role}: ${gm.name}</div>`
                              )
                              .join("")}
                          </div>
                        `
                          )
                          .join("")}
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                `
                    : ""
                }
              </div>
            `
              )
              .join("")}
          </div>

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 6: Struktur Unit Kerja Anda
    const u = cfg.unitOrg;
    const page6 = {
      pageNum: 6,
      shortTitle: `Struktur Unit Kerja (${u.divisionShort})`,
      html: `
        <div class="ov-page">
          <h3 style="color:var(--ov-dark);font-size:16px;margin-bottom:12px;">STRUKTUR ORGANISASI DIVISI — ${u.divisionTitle}</h3>

          <div class="ov-unit-tree">
            <div class="ov-unit-top">
              <div class="ov-unit-pill-gray">
                <div class="r">${u.avpRole}</div>
                <div class="n">${u.avpName}</div>
              </div>
              <div class="ov-unit-desc">${u.avpDesc}</div>
            </div>

            <div class="ov-unit-branches">
              ${u.peers
                .map(
                  (pr) => `
                <div class="ov-unit-row">
                  <div class="ov-unit-pill-tan">
                    <div class="r">${pr.role}</div>
                    <div class="n">${pr.name}</div>
                  </div>
                  <div class="ov-unit-desc">${pr.desc}</div>
                </div>
              `
                )
                .join("")}

              <div class="ov-unit-row you-row">
                <div class="ov-unit-pill-you">
                  <div class="r">${u.youRole}</div>
                  <div class="n">ANDA</div>
                </div>
                <div class="ov-unit-desc"><strong>Peran Anda:</strong> ${u.youDesc}</div>
              </div>

              <div class="ov-unit-subbranches">
                ${u.directReports
                  .map(
                    (dr) => `
                  <div class="ov-sub-card">
                    <div class="ov-sub-head"><strong>${dr.role}</strong> — ${dr.name}</div>
                    ${dr.desc ? `<p class="ov-sub-p">${dr.desc}</p>` : ""}
                    <ul class="ov-leads-list">
                      ${dr.leads
                        .map((ld) => `<li><strong>${ld.role}:</strong> ${ld.name}${ld.desc ? ` <em>(${ld.desc})</em>` : ""}</li>`)
                        .join("")}
                    </ul>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 7: Katalog 9 Produk Utama (Vector Editorial Icons — Zero Emojis!)
    const page7 = {
      pageNum: 7,
      shortTitle: "Katalog Produk Utama",
      html: `
        <div class="ov-page">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span style="font-size:13px;font-weight:800;color:var(--ov-primary);letter-spacing:0.6px;">PORTOFOLIO INOVASI</span>
            <h2 class="ov-h2" style="margin:0;">PRODUK</h2>
          </div>

          ${cfg.productGroups
            .map(
              (grp) => `
            <div class="ov-prod-cat">${grp.category}</div>
            <div class="ov-prod-list">
              ${grp.items
                .map(
                  (it) => `
                <div class="ov-prod-item">
                  <div class="ov-prod-thumb ov-prod-thumb-svg">${prodSvg(it.icon, t.primary, t.accent, t.soft)}</div>
                  <div>
                    <h4>${it.name}</h4>
                    <p>${it.desc}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `
            )
            .join("")}

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 8: Lini Bisnis & Fasilitas Produksi (With Editorial Visual Banner!)
    const page8 = {
      pageNum: 8,
      shortTitle: "Lini Bisnis & Fasilitas Produksi",
      html: `
        <div class="ov-page">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 class="ov-h2" style="margin:0;">LINI BISNIS</h2>
            <span class="ov-section-ribbon" style="font-size:13px;padding:6px 14px;">FASILITAS &amp; OPERASI</span>
          </div>

          <div class="ov-facility-banner">
            <img src="${cfg.heroImg}" alt="Fasilitas Utama ${cfg.name}" loading="lazy" />
            <div class="ov-facility-banner-cap">
              <strong>Fasilitas Operasional Terpadu ${cfg.name}</strong>
              <span>${cfg.facilityCaption}</span>
            </div>
          </div>

          ${cfg.businessLinesPage8
            .map(
              (sec, si) => `
            <div class="ov-prod-cat" ${si > 0 ? 'style="margin-top:18px;"' : ""}>${sec.title}</div>
            <p class="ov-p">${sec.intro}</p>
            <ul class="ov-detail-list">
              ${sec.bullets.map((b) => `<li><strong>${b.label}:</strong> ${b.text}</li>`).join("")}
            </ul>
          `
            )
            .join("")}

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    // Page 9: Infrastruktur, Keberlanjutan & Distribusi
    const page9 = {
      pageNum: 9,
      shortTitle: cfg.page9ShortTitle,
      html: `
        <div class="ov-page">
          <ul class="ov-detail-list">
            ${cfg.page9TopBullets.map((b) => `<li><strong>${b.label}:</strong> ${b.text}</li>`).join("")}
          </ul>

          ${cfg.page9Sections
            .map(
              (sec) => `
            <div class="ov-prod-cat" style="margin-top:18px;">${sec.title}</div>
            <p class="ov-p">${sec.intro}</p>
            ${
              sec.bullets && sec.bullets.length
                ? `<ul class="ov-detail-list">${sec.bullets.map((b) => `<li><strong>${b.label}:</strong> ${b.text}</li>`).join("")}</ul>`
                : ""
            }
          `
            )
            .join("")}

          <div class="ov-page-foot">${cfg.name} — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
        </div>
      `
    };

    return [buildCoverPage(cfg), page2, page3, page4, page5, page6, page7, page8, page9, buildClosingPage(cfg)];
  }

  // ============================================================================
  // MASTER CATALOG — 4 COMPLETE 10-PAGE FICTIONAL COMPANIES
  // ============================================================================
  const COMPANIES = {
    // --------------------------------------------------------------------------
    // 1. AMBOJA — 100% Faithful to Uploaded 01._Profil_Perusahaan.pdf + Upgraded Visuals
    // --------------------------------------------------------------------------
    amboja: {
      id: "amboja",
      name: "AMBOJA",
      spacedBrand: "A M B O J A",
      shortLabel: "AMBOJA",
      sector: "Teknologi Pangan",
      country: "Tapunesia",
      foundedYear: "20XX-30",
      employees: "±2200 karyawan",
      legalEntity: "Swasta",
      businessModel: "B2B Global & Antariksa",
      businessModelFull: "Bisnis ke Bisnis (B2B)",
      tagline: "Pionir Teknologi Pangan Terintegrasi Hulu-Hilir di Bumi dan Stasiun Ruang Angkasa",
      heroImg: "assets/companies/amboja-hero.jpg",
      facilityCaption: "Pertanian Vertikal Hidroponik-Aeroponik & Laboratorium Kultur Sel AMBOJA — Tapunesia",
      defaultRoleBod3: "GM of Earth Manufacturing",
      defaultRoleBod4: "AVP of Earth Operation",
      theme: {
        primary: "#00796b",
        dark: "#004d40",
        secondary: "#4b6e4e",
        soft: "#e0f2f1",
        softBorder: "#b2dfdb",
        accent: "#F37021",
        dirBg: "#cbece6",
        vpBg: "#ebfaf7"
      },
      aboutIntro: `<strong style="color:var(--ov-primary);">AMBOJA</strong> yang didirikan tahun <strong>20XX-30</strong>, merupakan perusahaan teknologi pangan terintegrasi yang beroperasi dari hulu hingga hilir, baik di Bumi maupun di Stasiun Ruang Angkasa. AMBOJA memiliki lima lini utama dalam rantai produksinya:`,
      productionLines: [
        "Agrikultur di Bumi",
        "Pengolahan Makanan di Bumi",
        "Pengelolaan Limbah di Bumi",
        "Agrikultur di Ruang Angkasa",
        "Pengolahan Makanan di Ruang Angkasa"
      ],
      aboutHistory: `Amboja memiliki pendekatan yang canggih dan berkelanjutan, beroperasi penuh dalam industri teknologi pangan dari hulu hingga hilir. Kantor pusat Amboja terletak di <strong>Tapunesia</strong>, sebuah negara republik berdaulat sejak tahun 1975. Produk agrikultur Amboja mengakar pada warisan pertanian Tapunesia, sebuah hal yang menjadi kebanggaan Amboja.`,
      vision: `Menciptakan masa depan di mana teknologi canggih, praktik berkelanjutan, dan inovasi bersatu untuk merevolusi sistem pangan global. Amboja berkomitmen untuk memastikan bahwa setiap orang memiliki akses untuk mendapatkan makanan berkualitas tinggi yang bergizi, sambil tetap menjaga kelestarian lingkungan dan menjamin kesejahteraan generasi mendatang.`,
      missions: [
        { title: "Pionir Pertanian Berkelanjutan", desc: "Merevolusi pertanian melalui praktik berkelanjutan dan teknologi canggih." },
        { title: "Transformasi Pengolahan Makanan", desc: "Inovasi teknik pengolahan makanan yang menjaga integritas gizi dan mengurangi limbah." },
        { title: "Mendorong Inovasi dan Penelitian", desc: "Mendorong inovasi dan penelitian terus menerus untuk meningkatkan ketahanan tanaman dan optimasi sumber daya." }
      ],
      values: [
        { name: "Inovasi", desc: "Mendorong solusi terobosan melalui teknologi dan ilmu pengetahuan." },
        { name: "Keberlanjutan", desc: "Mengurangi dampak lingkungan dan mendukung sistem pangan yang bisa bertahan dalam jangka panjang." },
        { name: "Kualitas", desc: "Memastikan standar tertinggi dalam semua aspek operasi." },
        { name: "Kesejahteraan", desc: "Memberikan prioritas kepada produk yang berkontribusi pada kesehatan dan vitalitas secara menyeluruh." },
        { name: "Pertumbuhan", desc: "Memfasilitasi pembelajaran dan memberdayakan individu untuk membuat pilihan yang informatif serta mempromosikan keberlanjutan." }
      ],
      shareholders: [
        { name: "Amboja Holding", pct: "86%" },
        { name: "Ventura Nararla", note: "Ventura Nararla adalah perusahaan investor global yang didirikan oleh Eleanor Wood", pct: "6%" },
        { name: "SpaceY", note: "Perusahaan penerbangan ruang angkasa", pct: "5%" },
        { name: "Publik", pct: "3%" }
      ],
      b2bIntro: `Amboja utamanya berfokus pada <em>Business-to-Business</em> (B2B), memasok produk ke mitra dimana para konsumen dapat membeli produk yang tersedia.`,
      b2bLeftTitle: "Produksi",
      b2bLeftItems: [
        "Agrikultur Bumi",
        "Pengolahan Makanan Bumi",
        "Pengelolaan Limbah Bumi",
        "Agrikultur Ruang Angkasa",
        "Pengolahan Makanan Ruang Angkasa"
      ],
      b2bFlowLabel: "Pasokan B2B Hulu ke Hilir",
      b2bRightTitle: "Mitra Bisnis",
      b2bRightItems: [
        "Toko Bahan Pangan (Supermarket, Retail, OzMart, Tashop)",
        "Penyedia Wisata Ruang Angkasa (BlueOri, Stasiun Antariksa)"
      ],
      milestones: [
        {
          year: "20XX-30",
          points: [
            "<strong>AMBOJA didirikan</strong> sebagai Perusahaan Agrikultur, dengan memperkenalkan <em>Resource-Efficient Crop</em>.",
            "Pengembangan Produk: <em>Cultured Meat and Lab-Grown Salmon</em>."
          ]
        },
        {
          year: "20XX-20",
          points: [
            "AMBOJA membangun <strong>PT. AmE FP</strong> dengan produk: <em>Innovative and Futuristic Meal Replacement Bar</em>. Laba mencapai rekor tertinggi satu dekade.",
            "Resesi ekonomi Tapunesia akibat pandemi global (inflasi 120%). AMBOJA berhasil bertahan dengan strategi keberlanjutannya.",
            "Menjalin kemitraan dengan <strong>OzMart</strong> dan <strong>Tashop</strong> untuk ekspansi ke Eropa dan Amerika."
          ]
        },
        {
          year: "20XX-16",
          points: [
            "<strong>SpaceY</strong> menginvestasikan sahamnya (5%) dan bermitra dengan AMBOJA.",
            "<strong>Ventura Nararla</strong> berinvestasi (6%) di AMBOJA.",
            "<em>Konteks Pasar:</em> Industri pariwisata antariksa melesat setelah <strong>BlueOri</strong> menawarkan paket wisata bulan &amp; Stasiun Antariksa."
          ]
        },
        {
          year: "20XX-13",
          points: [
            "AMBOJA memasuki operasi agrikultur ruang angkasa dengan membangun <strong>PT. AmS AG</strong> (produk: <em>Space-Grown Fresh Fruits and Vegetables</em>).",
            "AMBOJA meresmikan penjualan sahamnya (IPO) di <strong>Bursa Efek Tapunesia</strong>."
          ]
        },
        {
          year: "20XX-10",
          points: [
            "AMBOJA memperkenalkan <strong>PT. AmE WM</strong> (Waste Management), menjadikan proses bisnis terintegrasi penuh dari hulu ke hilir.",
            "Ekspansi membangun <strong>PT. AmS FP</strong> dengan produk <em>Ready-to-Eat Space Meals</em> seiring tumbuhnya wisata ruang angkasa global."
          ]
        },
        {
          year: "20XX-1",
          highlight: true,
          points: [
            "Meningkatnya permintaan produk-produk AMBOJA di ruang angkasa diikuti dengan <strong>meningkatnya penjualan AMBOJA hingga 23% dalam 5 tahun terakhir</strong>."
          ]
        }
      ],
      corporateOrg: {
        presidentDirector: "Arya Prajida",
        directors: [
          {
            title: "Director of Finance",
            name: "Fian Darwi",
            desc: "Mengarahkan strategi keuangan perusahaan, termasuk pengelolaan anggaran, arus kas, pelaporan, dan kepatuhan untuk mendukung efisiensi dan pertumbuhan bisnis."
          },
          {
            title: "Director of Technology",
            name: "Hayna Rifa",
            desc: "Mengarahkan strategi dan implementasi teknologi untuk mendukung efisiensi operasional, inovasi, dan pertumbuhan bisnis secara berkelanjutan.",
            vps: [
              { title: "VP of Technology Strategy &amp; Innovation", name: "Baskara Triyana", leaves: [{ role: "GM of Process &amp; Technology Dev", name: "Pram Suryana" }] },
              { title: "VP of Operation Technology", name: "Vela Norr" },
              { title: "VP of Information Technology", name: "Talin Mahendra" }
            ]
          },
          {
            title: "Director of Support",
            name: "Riani Haris",
            desc: "Mengarahkan fungsi pendukung perusahaan, termasuk pengelolaan SDM dan kepatuhan hukum, untuk memastikan stabilitas operasional dan keberlanjutan bisnis.",
            vps: [
              {
                title: "VP of Human Resource",
                name: "Mia Avira",
                leaves: [
                  { role: "GM of HR Operations", name: "Mira Solen" },
                  { role: "GM of Recruitment &amp; Dev", name: "Risa Dewanti" }
                ]
              },
              {
                title: "VP of Legal &amp; Compliance",
                name: "Prita Una",
                leaves: [
                  { role: "GM of Legal Affairs", name: "Arga Wening" },
                  { role: "GM of Compliance &amp; Regulatory", name: "Nira Kess" }
                ]
              }
            ]
          },
          {
            title: "Director of Operation",
            name: "Rayden Myles",
            desc: "Memimpin dan mengawasi keseluruhan operasional termasuk membuat perencanaan dan pengembangan strategi.",
            vps: [
              {
                title: "VP of Solution",
                name: "Nova Xian",
                note: "Mengelola efektivitas &amp; efisiensi produksi dan pengembangan produk",
                avps: [
                  { title: "AVP of Research &amp; Development", name: "Leo Daria", gms: [{ role: "GM of Product Innovation", name: "Sena Wicaksana" }] },
                  { title: "AVP of Space Operation", name: "Micah Elara", gms: [{ role: "GM of Space Manufacturing", name: "Ken Raras" }] },
                  { title: "AVP of Earth Operation", name: "Ezra Kael", gms: [{ role: "GM of Earth Manufacturing", isYou: true }] }
                ]
              },
              {
                title: "VP of Commercial",
                name: "Damar Wisesa",
                note: "Mengelola dan memastikan pelaksanaan keseluruhan komersial perusahaan",
                avps: [
                  { title: "AVP of Business Development", name: "Vela Adrien", gms: [{ role: "GM of Business Development", name: "Joshua Graina" }] },
                  { title: "AVP of Marketing", name: "Rhea Lioré", gms: [{ role: "GM of Marketing", name: "Neo Lunama" }] },
                  { title: "AVP of Sales &amp; Partnership", name: "Juno Amaris", gms: [{ role: "GM of Customer Service", name: "Aria Meline" }] },
                  { title: "AVP of Corporate Affair", name: "Isla Astrid", gms: [{ role: "GM of Corporate Affair", name: "Conrad Novalo" }] }
                ]
              }
            ]
          }
        ]
      },
      unitOrg: {
        divisionTitle: "EARTH OPERATION",
        divisionShort: "Earth Operation",
        avpRole: "AVP of Earth Operation",
        avpName: "Ezra Kael",
        avpDesc: "Mengawasi dan memastikan efisiensi, efektivitas, produktivitas, dan profitabilitas kegiatan operasional, serta memonitor kinerja dan menjamin kelancaran koordinasi antar lini produksi dan fungsi terkait.",
        peers: [
          { role: "Manager of General Affairs", name: "Alfa Royce", desc: "Mengelola urusan umum operasional Bumi, mencakup fasilitas, keamanan, dan administrasi untuk mendukung lingkungan kerja yang efisien dan nyaman." },
          { role: "Manager of Procurement &amp; IT", name: "Orin Waraningrum", desc: "Mengelola infrastruktur IT untuk mendukung operasional Bumi, serta melakukan koordinasi dan pelaporan pada Director of Technology." },
          { role: "Manager of Health, Safety, and Environment", name: "Riven Odessa", desc: "Mengelola kebijakan dan implementasi K3L untuk memastikan kepatuhan, mitigasi risiko, dan terciptanya budaya kerja yang aman." }
        ],
        youRole: "GM of Earth Manufacturing",
        youDesc: "Mengelola produktivitas dan profitabilitas operasional agrikultur, pengelolaan makanan, dan pengolahan limbah hingga proses distribusi.",
        directReports: [
          {
            role: "Production Manager of Agriculture",
            name: "Leo Daria",
            desc: "Mengelola seluruh proses produksi pertanian, memastikan hasil yang optimal, efisien, dan sesuai standar kualitas serta keberlanjutan.",
            leads: [
              { role: "Agriculture Production Lead", name: "Kai Armand", desc: "Mengelola seluruh proses produksi produk agrikultur harian" },
              { role: "Agriculture Quality Assurance Lead", name: "Naya Celeste", desc: "Memastikan standar kualitas dan keamanan pangan terpenuhi" },
              { role: "Agriculture Maintenance &amp; Engineering Lead", name: "Idris Soleil", desc: "Mengelola mesin produksi berfungsi optimal serta pemeliharaan rutin" }
            ]
          },
          {
            role: "Production Manager of Food Processing",
            name: "Nero Atlas",
            leads: [
              { role: "Food Production Lead", name: "Keon Elias" },
              { role: "Food Production Quality Assurance Lead", name: "Wira Satmaka" },
              { role: "Food Production Maintenance &amp; Engineering Lead", name: "Kaela Rue" }
            ]
          },
          {
            role: "Production Manager of Waste Management",
            name: "Mella Alexa",
            leads: [
              { role: "Waste Management Production Lead", name: "Litha Elwina" },
              { role: "Waste Management Quality Assurance Lead", name: "Alina Sage" },
              { role: "Waste Management Maintenance &amp; Engineering Lead", name: "Rara Melati" }
            ]
          },
          {
            role: "Manager of Logistic and Distribution",
            name: "Ianita Andiya",
            desc: "Mengelola perencanaan, pelaksanaan, dan pengawasan logistik serta distribusi untuk memastikan kelancaran pengiriman produk.",
            leads: [
              { role: "Warehouse Lead", name: "Nira Maelis", desc: "Mengelola operasional gudang; memastikan ketersediaan dan penataan barang" },
              { role: "Distribution Lead", name: "Ronan Vail", desc: "Mengelola proses distribusi produk secara tepat waktu dan efisien serta pemeliharaan armada" }
            ]
          }
        ]
      },
      productGroups: [
        {
          category: "AGRIKULTUR",
          items: [
            { icon: "spaceCrop", name: "Space-Grown Fresh Fruits and Vegetables", desc: "Gandum, paprika, brokoli, apel, jeruk, dan jambu, yang ditanam di fasilitas agrikultur dalam Stasiun Ruang Angkasa. Memiliki cita rasa, kualitas, dan nilai gizi optimal." },
            { icon: "efficientCrop", name: "Resource-Efficient Crop", desc: "Melalui metode budidaya yang unik, seluruh bagian tanaman kentang dan jagung, termasuk akar, tunas dan daunnya dapat dikonsumsi." },
            { icon: "culturedMeat", name: "Cultured Meat and Lab-Grown Salmon", desc: "Daging dan salmon buatan yang lezat, berkelanjutan, dan <em>cruelty-free</em> dibudidayakan melalui teknik pertanian berbasis sel yang inovatif." }
          ]
        },
        {
          category: "PENGOLAHAN MAKANAN",
          items: [
            { icon: "spaceMeal", name: "Ready-to-Eat Space Meals", desc: "Dirancang untuk astronaut dan wisatawan ruang angkasa: makanan siap saji, bergizi tinggi, cita rasa yang lezat, tanpa membutuhkan persiapan tambahan." },
            { icon: "mealBar", name: "Nutrition Meal-Replacement Bar", desc: "Produk makanan pengganti yang menggabungkan teknologi mutakhir dengan formulasi gizi canggih. Memenuhi kebutuhan nutrisi penting tanpa mengorbankan kualitas atau rasa." },
            { icon: "waterDrop", name: "Edible Water Drops", desc: "Air mineral dalam bentuk tetesan yang langsung bisa ditelan. Satu tetesan setara dengan 1 liter air, memberikan kenyamanan dan efisiensi dalam memenuhi kebutuhan hidrasi sehari-hari." }
          ]
        },
        {
          category: "PENGELOLAAN LIMBAH",
          items: [
            { icon: "fertilizer", name: "Innovative Fertilizer", desc: "Pupuk berkualitas tinggi dihasilkan melalui pengolahan limbah organik Amboja. Digunakan secara luas dalam pertanian Amboja dan juga tersedia untuk komersial." },
            { icon: "smartPack", name: "Smart Packaging", desc: "Kemasan yang terbuat dari bahan limbah organik, dapat secara alami terurai seiring dengan waktu tanpa meninggalkan residu berbahaya." },
            { icon: "nanobot", name: "Nanotechnology Waste Converters", desc: "Nanobot memecah bahan limbah pada tingkat molekuler, mengubah limbah menjadi sumber daya yang dapat digunakan kembali atau bahkan menjadi energi baru." }
          ]
        }
      ],
      businessLinesPage8: [
        {
          title: "AGRIKULTUR",
          intro: "Lini bisnis ini fokus pada budi daya dan pertumbuhan bahan baku pertanian yang diproses oleh perusahaan mulai dari pengelolaan tanah, penanaman benih, budi daya, hingga panen. Berikut fasilitas yang dimiliki pada lini bisnis ini:",
          bullets: [
            { label: "Pertanian vertikal di Bumi", text: "Metode budi daya tanaman dalam lapisan atau struktur yang ditumpuk secara vertikal, menggunakan hidroponik atau aeroponik untuk mengoptimalkan ruang dan efisiensi sumber daya. Dengan memanfaatkan teknologi yang memungkinkan benih lebih tahan lama, resisten terhadap hama, dan cepat pertumbuhannya, Amboja memproduksi hasil pertanian yang lebih sehat, inovatif, dan terjaga kualitasnya." },
            { label: "Laboratorium penelitian peternakan &amp; perikanan di Bumi", text: "Fasilitas yang digunakan untuk mengembangkan bahan baku dengan waktu dan kualitas yang terkendali. Beberapa hasilnya berupa makanan buatan inovatif dari pertanian berbasis sel, yakni bahan makanan daging dan salmon melalui teknik kultur sel." },
            { label: "Lingkungan ekstraterestrial terkendali di Stasiun Ruang Angkasa", text: "Perusahaan mendirikan ekosistem pertanian mandiri dengan memanfaatkan hidroponik, aeroponik, dan teknik pertanian vertikal. Amboja memaksimalkan hasil panen dengan memanfaatkan AI dan robotika dalam seluruh operasinya, serta menggunakan algoritma optimasi nutrisi sambil meminimalkan konsumsi sumber daya dan limbah." }
          ]
        },
        {
          title: "PENGOLAHAN MAKANAN",
          intro: "Dengan penekanan pada pengawetan makanan, perusahaan menggunakan teknologi mutakhir seperti pengeringan beku (<em>freeze-drying</em>), pengemasan vakum, dan teknik gastronomi molekuler. Metode-metode ini memastikan bahwa kandungan gizi dan profil rasa dari tanaman yang tumbuh di Bumi dan Ruang Angkasa tetap terjaga. Terdapat tiga fasilitas utama:",
          bullets: [
            { label: "Pabrik di Bumi dan di Stasiun Ruang Angkasa", text: "Untuk memproses makanan dari bahan mentah, tempat ini menggunakan sejumlah mesin yang efisien memproduksi makanan dalam jumlah besar, sekaligus memastikan keamanan, kualitas, dan konsistensi proses produksi." }
          ]
        }
      ],
      page9ShortTitle: "Gudang, Limbah & Proses Distribusi",
      page9TopBullets: [
        { label: "Laboratorium Penelitian di Bumi", text: "Pengolahan makanan dapat mengurangi kandungan gizi dalam sayuran dan daging. Dengan melakukan penelitian di laboratorium ini, Amboja menciptakan produk makanan dengan nutrisi yang lebih terjaga keseimbangannya dan dengan sensasi cara makan yang tetap terasa enak namun praktis." },
        { label: "Gudang Penyimpanan di Bumi", text: "Fasilitas ini dirancang untuk mengoptimalkan penyimpanan dan pengambilan barang hasil pengolahan yang telah selesai diproduksi. Sebagian besar sistem operasi gudang telah menggunakan sistem otomatis, robotika, dan manajemen inventaris yang dikendalikan oleh AI untuk meningkatkan efisiensi, akurasi, dan pemanfaatan ruang." }
      ],
      page9Sections: [
        {
          title: "PENGELOLAAN LIMBAH DI BUMI",
          intro: "Perusahaan mengakui pentingnya pengelolaan limbah yang berkelanjutan dalam industri pangan. Pengelolaan limbah Amboja menggunakan teknologi daur ulang dan <em>upcycling</em> untuk mengatasi hal ini. Amboja mengolah limbah organik menjadi pupuk dan kemasan yang dapat terurai. Sementara limbah non-organik diproses ulang oleh pihak eksternal melalui kemitraan dengan organisasi ramah lingkungan."
        },
        {
          title: "PROSES DISTRIBUSI",
          intro: "Amboja mendistribusikan produknya ke wilayah Eropa dan sebagian Amerika kepada berbagai mitra bisnis seperti <em>supermarket</em>, toko kelontong, hingga perusahaan retail. Proses distribusi di Amboja dibagi menjadi dua kategori yakni <strong>dalam wilayah Tapunesia</strong> dan <strong>antar wilayah</strong>:",
          bullets: [
            { label: "Distribusi Dalam Wilayah (Drone AI)", text: "Menggunakan teknologi <em>drone</em> yang beroperasi secara otomatis dengan bantuan kecerdasan buatan." },
            { label: "Distribusi Antar Wilayah di Bumi (Kemitraan ShipO)", text: "Mengandalkan kemitraan strategis dengan <strong>ShipO</strong> untuk mencapai berbagai lokasi di Bumi secara efektif dan relatif cepat." },
            { label: "Distribusi Ruang Angkasa (Kemitraan SpaceY)", text: "Membentuk rantai pasokan dengan berbagai stasiun ruang angkasa untuk mengangkut produk agrikultur ruang angkasa ke Bumi serta mendistribusikan produk makanan siap saji kepada wisatawan ruang angkasa, penjelajah, ilmuwan, dan astronot." }
          ]
        }
      ],
      generatorContext: `Gunakan semesta perusahaan fiktif AMBOJA (Tapunesia, 20XX, teknologi pangan terintegrasi Bumi & Ruang Angkasa, atasan Ezra Kael, bawahan Leo Daria / Nero Atlas / Mella Alexa / Ianita Andiya, peers Alfa Royce / Orin Waraningrum / Riven Odessa, VP Commercial Damar Wisesa, mitra SpaceY / ShipO / OzMart / Tashop / BlueOri, produk Resource-Efficient Crop / Cultured Meat / Ready-to-Eat Space Meals / Edible Water Drops / Smart Packaging).`,
      ragChunks: [] // Already seeded in ai-engine.js core RAG_CORPUS
    },

    // --------------------------------------------------------------------------
    // 2. NUSAENERGA — Energi Bersih, Smart Grid & Baterai EV
    // --------------------------------------------------------------------------
    nusaenerga: {
      id: "nusaenerga",
      name: "NUSAENERGA",
      spacedBrand: "N U S A E N E R G A",
      shortLabel: "NUSAENERGA",
      sector: "Energi Bersih & Smart Grid",
      country: "Republik Maritim Nusakarya",
      foundedYear: "20XX-24",
      employees: "±3400 karyawan",
      legalEntity: "Swasta Terbuka (Tbk)",
      businessModel: "B2B Utilitas & Kawasan Industri",
      businessModelFull: "Bisnis ke Bisnis (B2B) & Utilitas",
      tagline: "Arsitek Transisi Energi Kepulauan: Surya Terapung, Baterai Solid-State & Jaringan Cerdas AI",
      heroImg: "assets/companies/nusaenerga-hero.jpg",
      facilityCaption: "Pembangkit Surya Terapung, Turbin Bayu Lepas Pantai & Fasilitas BESS Pesisir — Nusakarya",
      defaultRoleBod3: "GM of Grid & Storage Operations",
      defaultRoleBod4: "AVP of Grid & Storage Operation",
      theme: {
        primary: "#0369a1",
        dark: "#0c2d48",
        secondary: "#d97706",
        soft: "#e0f2fe",
        softBorder: "#bae6fd",
        accent: "#f59e0b",
        dirBg: "#cfeafe",
        vpBg: "#f0f9ff"
      },
      aboutIntro: `<strong style="color:var(--ov-primary);">NUSAENERGA</strong> yang didirikan tahun <strong>20XX-24</strong>, adalah perusahaan teknologi energi bersih terintegrasi dari pembangkitan hingga penyimpanan daya skala utilitas untuk kawasan kepulauan dan industri. NUSAENERGA mengoperasikan lima lini bisnis utama:`,
      productionLines: [
        "Pembangkitan Surya Terapung & Bayu Lepas Pantai",
        "Manufaktur Baterai EV & Sistem Penyimpanan Energi (BESS)",
        "Smart Grid & Manajemen Beban Berbasis AI",
        "Produksi Hidrogen Hijau Industri",
        "Daur Ulang & Pemulihan Material Sel Baterai"
      ],
      aboutHistory: `Berkantor pusat di <strong>Republik Maritim Nusakarya</strong> (negara kepulauan berdaulat sejak tahun 1968), NUSAENERGA memelopori jaringan kelistrikan lintas pulau bebas karbon. Dengan memanfaatkan potensi radiasi surya tropis dan angin monsun lepas pantai, NUSAENERGA memasok lebih dari 42% kebutuhan listrik hijau bagi kawasan manufaktur dan pelabuhan nasional Nusakarya.`,
      vision: `Mewujudkan kemandirian energi bersih kepulauan melalui sinergi pembangkitan terbarukan, penyimpanan baterai mutakhir, dan jaringan listrik cerdas yang andal, terjangkau, serta nol emisi bagi generasi masa depan.`,
      missions: [
        { title: "Akselerasi Pembangkitan Hijau", desc: "Menghadirkan pembangkit surya terapung dan bayu lepas pantai berkapasitas tinggi dengan keandalan kelas utilitas." },
        { title: "Revolusi Penyimpanan & Smart Grid", desc: "Mengintegrasikan BESS dan algoritma AI-Dispatch untuk menstabilkan pasokan listrik 24/7 tanpa pemadaman." },
        { title: "Ekonomi Sirkular Baterai", desc: "Memulihkan hingga 94% mineral litium dan nikel dari baterai purna pakai untuk menekan jejak tambang baru." }
      ],
      values: [
        { name: "Keandalan (Zero-Outage)", desc: "Menjaga ketersediaan daya 99,98% bagi kawasan industri dan layanan publik kritis." },
        { name: "Keselamatan K3L", desc: "Menempatkan keselamatan tegangan tinggi dan mitigasi termal baterai di atas seluruh target komersial." },
        { name: "Inovasi Hijau", desc: "Terus menyempurnakan densitas energi baterai dan efisiensi prediksi cuaca AI." },
        { name: "Integritas Tata Kelola", desc: "Transparan dalam sertifikasi kredit karbon, kepatuhan regulator energi, dan pengadaan mitra." },
        { name: "Kolaborasi Ekosistem", desc: "Tumbuh bersama otoritas kelistrikan, kawasan industri, dan produsen kendaraan listrik regional." }
      ],
      shareholders: [
        { name: "Nusakarya Energi Holding", pct: "72%" },
        { name: "Nordic Green Capital", note: "Dana investasi transisi energi global yang didirikan oleh Astrid Lindholm", pct: "12%" },
        { name: "VoltMotion Automotive", note: "Produsen kendaraan listrik & armada komersial regional", pct: "10%" },
        { name: "Publik", pct: "6%" }
      ],
      b2bIntro: `NUSAENERGA beroperasi dengan model <em>Business-to-Business</em> (B2B) dan Kontrak Jual Beli Tenaga Listrik jangka panjang (<em>Power Purchase Agreement</em> / PPA) kepada kawasan industri, utilitas pelabuhan, dan pabrikan EV.`,
      b2bLeftTitle: "Operasi Pembangkit & Storage",
      b2bLeftItems: [
        "SolarFloat & Offshore Wind Farm",
        "Giga-Factory Baterai & BESS",
        "Pusat Kendali AI Smart Grid",
        "Pabrik Hidrogen Hijau (GreenH2)",
        "Fasilitas Pemulihan Sel ReCell"
      ],
      b2bFlowLabel: "Distribusi Daya PPA & Suplai Baterai B2B",
      b2bRightTitle: "Mitra Strategis B2B",
      b2bRightItems: [
        "Kawasan Industri Teknologi Tinggi (KaryaTek Park, MetroIndustrial)",
        "Pabrikan Kendaraan Listrik & Maritim (VoltMotion, TransMaritim Grid)"
      ],
      milestones: [
        {
          year: "20XX-24",
          points: [
            "<strong>NUSAENERGA didirikan</strong> di Nusakarya dengan proyek perintis pembangkit surya pesisir 120 MW.",
            "Mulai mengembangkan teknologi pelampung panel tahan korosi air laut <em>SolarFloat</em>."
          ]
        },
        {
          year: "20XX-18",
          points: [
            "Merampungkan proyek <strong>SolarFloat Archipelago Array 450 MW</strong> — terbesar di kawasan maritim tropis.",
            "Bertahan melewati krisis lonjakan harga komoditas nikel +85% melalui kontrak lindung nilai dan efisiensi desain sel."
          ]
        },
        {
          year: "20XX-14",
          points: [
            "<strong>Nordic Green Capital</strong> (12%) dan <strong>VoltMotion Automotive</strong> (10%) masuk sebagai investor strategis.",
            "Membangun pabrik <strong>PT. NusaCell Storage</strong> untuk memproduksi paket baterai EV & BESS skala utilitas."
          ]
        },
        {
          year: "20XX-10",
          points: [
            "Resmi melantai (IPO) di <strong>Bursa Efek Nusakarya</strong> untuk mendanai ekspansi turbin bayu lepas pantai.",
            "Meluncurkan platform <em>AI-Load Balancer Smart Grid</em> yang menurunkan rugi daya transmisi sebesar 19%."
          ]
        },
        {
          year: "20XX-6",
          points: [
            "Membuka fasilitas <strong>PT. NusaReCell</strong> (daur ulang baterai) dan unit <strong>GreenH2</strong> bagi industri baja hijau.",
            "Meraih sertifikasi ISO 50001 dan peringkat ESG Tertinggi kawasan."
          ]
        },
        {
          year: "20XX-1",
          highlight: true,
          points: [
            "Kapasitas pembangkitan & penyimpanan terpasang NUSAENERGA melonjak <strong>+31% dalam 4 tahun terakhir</strong> mencapai 3,2 GW dengan tingkat ketersediaan grid 99,96%."
          ]
        }
      ],
      corporateOrg: {
        presidentDirector: "Bramantyo Adi",
        directors: [
          {
            title: "Director of Finance",
            name: "Selina Prameswari",
            desc: "Mengelola pembiayaan hijau (Green Bond), struktur tarif PPA, arus kas proyek infrastruktur, serta kepatuhan pelaporan keuangan."
          },
          {
            title: "Director of Technology &amp; Grid AI",
            name: "Arifin Kusuma",
            desc: "Memimpin arsitektur SCADA, keamanan siber jaringan kelistrikan, serta riset kimia baterai solid-state generasi baru.",
            vps: [
              { title: "VP of Battery R&amp;D", name: "Dr. Reza Pradipta", leaves: [{ role: "GM of Cell Chemistry", name: "Lia Kartika" }] },
              { title: "VP of Grid Automation &amp; SCADA", name: "Hadi Nugroho" },
              { title: "VP of Cybersecurity &amp; IT", name: "Dimas Santoso" }
            ]
          },
          {
            title: "Director of Support",
            name: "Nadia Larasati",
            desc: "Mengarahkan manajemen talenta teknik, kepatuhan regulasi ketenagalistrikan nasional, serta tata kelola lingkungan.",
            vps: [
              {
                title: "VP of Human Capital",
                name: "Siti Rahmawati",
                leaves: [
                  { role: "GM of Technical Academy", name: "Ferry Gunawan" },
                  { role: "GM of People Operations", name: "Ayu Lestari" }
                ]
              },
              {
                title: "VP of Legal &amp; Energy Regulatory",
                name: "Andika Permana",
                leaves: [
                  { role: "GM of PPA &amp; Corporate Legal", name: "Maya Salsabila" },
                  { role: "GM of ESG &amp; Carbon Compliance", name: "Ilham Wibowo" }
                ]
              }
            ]
          },
          {
            title: "Director of Operation",
            name: "Darmawan Putra",
            desc: "Bertanggung jawab penuh atas keandalan operasi pembangkit, manufaktur baterai, dispatch jaringan, dan proyek komersial.",
            vps: [
              {
                title: "VP of Grid &amp; Clean Power",
                name: "Kiran Mahardika",
                note: "Mengelola pembangkit terbarukan, BESS, dan distribusi smart grid",
                avps: [
                  { title: "AVP of Offshore Engineering", name: "Yoga Pratama", gms: [{ role: "GM of Offshore Construction", name: "Bintang Kusuma" }] },
                  { title: "AVP of Green Hydrogen", name: "Surya Mahendra", gms: [{ role: "GM of Electrolyzer Plant", name: "Dina Wijaya" }] },
                  { title: "AVP of Grid &amp; Storage Operation", name: "Rendra Maheswara", gms: [{ role: "GM of Grid &amp; Storage Operations", isYou: true }] }
                ]
              },
              {
                title: "VP of Commercial &amp; PPA",
                name: "Taufik Hidayat",
                note: "Mengelola kontrak PPA kawasan industri, kemitraan VoltMotion, dan perdagangan kredit karbon",
                avps: [
                  { title: "AVP of Industrial Accounts", name: "Niken Sari", gms: [{ role: "GM of KaryaTek Key Account", name: "Galih Prabowo" }] },
                  { title: "AVP of EV &amp; Carbon Market", name: "Kevin Wijaya", gms: [{ role: "GM of Carbon Trading", name: "Tessa Andini" }] }
                ]
              }
            ]
          }
        ]
      },
      unitOrg: {
        divisionTitle: "GRID &amp; STORAGE OPERATION",
        divisionShort: "Grid & Storage Ops",
        avpRole: "AVP of Grid &amp; Storage Operation",
        avpName: "Rendra Maheswara",
        avpDesc: "Mengawasi keandalan pembangkit terbarukan, kapasitas baterai BESS, kestabilan frekuensi jaringan, serta kepatuhan SLA pasokan daya ke kawasan industri.",
        peers: [
          { role: "Manager of Asset &amp; General Affairs", name: "Damar Pratama", desc: "Mengelola fasilitas gardu induk, keamanan kawasan pembangkit pesisir, serta perizinan lahan & dermaga." },
          { role: "Manager of Procurement &amp; SCADA IT", name: "Sinta Wulandari", desc: "Mengelola pengadaan sel baterai, inverter, serta integrasi telemetri SCADA dan sistem prediktif AI." },
          { role: "Manager of HSE &amp; Grid Safety", name: "Hendra Gunawan", desc: "Mengawasi protokol keselamatan tegangan tinggi, deteksi thermal runaway baterai BESS, dan standar K3L pesisir." }
        ],
        youRole: "GM of Grid &amp; Storage Operations",
        youDesc: "Memimpin operasi harian pembangkit surya/bayu, pabrik & terminal BESS, pusat kendali dispatch Smart Grid, serta pemulihan baterai sirkular.",
        directReports: [
          {
            role: "Manager of Renewable Generation",
            name: "Bagas Nugroho",
            desc: "Mengelola operasi harian panel surya terapung & turbin bayu lepas pantai agar mencapai target output MWh.",
            leads: [
              { role: "SolarFloat Operations Lead", name: "Aldi Firmansyah", desc: "Mengawasi array panel terapung & sistem tambat laut" },
              { role: "Offshore Wind Maintenance Lead", name: "Rian Hidayat", desc: "Menangani pemeliharaan turbin lepas pantai & kapal kru" },
              { role: "Generation QA &amp; Telemetry Lead", name: "Intan Permata", desc: "Memantau akurasi sensor cuaca & efisiensi inverter" }
            ]
          },
          {
            role: "Manager of BESS &amp; Battery Operations",
            name: "Laras Anggraini",
            leads: [
              { role: "Battery Assembly &amp; Testing Lead", name: "Gilang Ramadhan" },
              { role: "BESS Thermal Quality Lead", name: "Citra Dewi" },
              { role: "Power Electronics Lead", name: "Farhan Malik" }
            ]
          },
          {
            role: "Manager of Smart Grid Dispatch",
            name: "Raka Saputra",
            leads: [
              { role: "AI-Load Control Center Lead", name: "Naufal Hakim" },
              { role: "Substation Protection Lead", name: "Wulan Sari" }
            ]
          },
          {
            role: "Manager of Battery Recycling &amp; Logistics",
            name: "Putri Ayuningtyas",
            desc: "Mengatur pengiriman modul baterai EV/BESS ke klien serta alur pengembalian sel purna pakai ke pabrik ReCell.",
            leads: [
              { role: "Hazardous Cargo &amp; Warehouse Lead", name: "Bima Pratama", desc: "Mengelola gudang sel baterai standar keselamatan tinggi" },
              { role: "ReCell Recovery Operations Lead", name: "Salsa Nurhaliza", desc: "Mengawasi ekstraksi litium & nikel sirkular" }
            ]
          }
        ]
      },
      productGroups: [
        {
          category: "PEMBANGKIT ENERGI TERBARUKAN",
          items: [
            { icon: "solarFloat", name: "SolarFloat Archipelago Array", desc: "Sistem panel surya terapung modular tahan gelombang dan salinitas tinggi yang dirancang khusus untuk perairan pesisir kepulauan." },
            { icon: "offshoreWind", name: "Offshore Monsoon Turbine X7", desc: "Turbin bayu lepas pantai 12 MW dengan bilah komposit adaptif yang mampu memanen energi optimal bahkan saat kecepatan angin rendah." },
            { icon: "hydroWave", name: "HydroWave Micro-Plant", desc: "Unit pembangkit arus pasang surut skala pulau terluar yang memberikan daya beban dasar (baseload) stabil 24 jam." }
          ]
        },
        {
          category: "PENYIMPANAN ENERGI &amp; SMART GRID",
          items: [
            { icon: "bess", name: "NusaCell Solid-State BESS", desc: "Kontainer penyimpanan daya skala utilitas (4 MWh/unit) dengan pendingin cair cerdas dan proteksi anti-thermal runaway." },
            { icon: "evPack", name: "VoltCore EV Battery Pack", desc: "Paket baterai densitas tinggi dengan pengisian ultra-cepat 15 menit yang dipasok khusus bagi armada kendaraan listrik VoltMotion." },
            { icon: "smartGrid", name: "AI-Load Balancer Smart Grid", desc: "Perangkat lunak kendali jaringan berbasis AI yang menyeimbangkan fluktuasi daya surya-angin dengan permintaan pabrik dalam milidetik." }
          ]
        },
        {
          category: "DEKARBONISASI &amp; SIRKULAR",
          items: [
            { icon: "greenH2", name: "GreenH2 Industrial Electrolyzer", desc: "Sistem produksi hidrogen hijau memanfaatkan kelebihan listrik surya siang hari untuk memasok bahan bakar bersih industri berat." },
            { icon: "carbonTrack", name: "CarbonTrack Telemetry Suite", desc: "Platform audit emisi real-time terverifikasi blockchain untuk penerbitan Sertifikat Energi Terbarukan (REC) bagi mitra korporat." },
            { icon: "recell", name: "ReCell Lithium Recovery", desc: "Proses hidrometalurgi tertutup yang memulihkan hingga 94% litium, kobalt, dan nikel dari baterai industri purna pakai." }
          ]
        }
      ],
      businessLinesPage8: [
        {
          title: "PEMBANGKITAN TERBARUKAN &amp; PENYIMPANAN BESS",
          intro: "NUSAENERGA mengelola seluruh rantai pasok energi bersih dari titik pembangkitan laut hingga terminal penyimpanan energi pesisir yang terhubung langsung ke jaringan tegangan tinggi:",
          bullets: [
            { label: "Klaster Surya Terapung &amp; Turbin Lepas Pantai", text: "Berlokasi di 6 teluk strategis Nusakarya dengan total kapasitas 2,4 GW, dilengkapi drone inspeksi termal otomatis untuk mendeteksi anomali panel dan korosi tambat sebelum terjadi gangguan." },
            { label: "Terminal BESS Pesisir &amp; Giga-Factory NusaCell", text: "Menampung cadangan daya hingga 1.800 MWh untuk menyangga lonjakan beban puncak sore hari di kawasan industri KaryaTek serta memproduksi 140.000 paket baterai EV per tahun." },
            { label: "Pusat Kendali AI Smart Grid 24/7", text: "Menggabungkan data satelit cuaca, telemetri SCADA, dan pola konsumsi pabrik secara real-time guna menjaga frekuensi listrik di kisaran presisi 50,0 ± 0,05 Hz." }
          ]
        },
        {
          title: "HIDROGEN HIJAU &amp; EKONOMI SIRKULAR",
          intro: "Untuk mencegah terbuangnya kelebihan daya (<em>curtailment</em>) saat cuaca sangat cerah, NUSAENERGA mengonversi surplus energi menjadi produk industri bernilai tinggi:",
          bullets: [
            { label: "Fasilitas Elektroliser GreenH2 &amp; Pabrik ReCell", text: "Terintegrasi di zona pelabuhan energi sehingga hidrogen hijau dapat langsung dipipakan ke pabrik baja mitra, sementara baterai purna pakai VoltMotion diproses ulang menjadi bahan baku katoda baru." }
          ]
        }
      ],
      page9ShortTitle: "K3L, SCADA &amp; Distribusi Grid",
      page9TopBullets: [
        { label: "Laboratorium Uji Termal &amp; Keandalan Sel", text: "Setiap batch NusaCell dan VoltCore wajib melewati 48 jam uji siklus panas ekstrem, getaran maritim, dan simulasi hubung singkat sebelum mendapat izin kirim dari tim QA Citra Dewi." },
        { label: "Gudang Baterai Standar Hazmat Kelas-9", text: "Dilengkapi ruang penyimpanan bertekanan negatif, pemadam gas inert otomatis, dan sistem pemantauan suhu per rak berbasis sensor IoT untuk mencegah risiko kebakaran litium." }
      ],
      page9Sections: [
        {
          title: "TATA KELOLA K3L &amp; KEAMANAN SIBER GRID",
          intro: "Sebagai objek vital ketenagalistrikan nasional, seluruh gardu induk dan klaster BESS NUSAENERGA tunduk pada standar keamanan ganda: proteksi fisik tegangan tinggi (diawasi Hendra Gunawan — HSE) serta isolasi jaringan SCADA terenkripsi (diawasi Sinta Wulandari &amp; VP Cybersecurity Dimas Santoso) untuk mencegah serangan siber maupun kesalahan switching jarak jauh."
        },
        {
          title: "POLA DISTRIBUSI DAYA &amp; LOGISTIK BATERAI",
          intro: "Penyaluran energi dan produk perangkat keras NUSAENERGA terbagi atas tiga kanal utama:",
          bullets: [
            { label: "Transmisi Kabel Bawah Laut HVDC (Antar Pulau)", text: "Menyalurkan daya dari klaster surya terapung &amp; turbin lepas pantai langsung ke gardu induk kawasan industri KaryaTek dengan susut jaringan di bawah 2,8%." },
            { label: "Jaringan Mikro Cerdas (Island Microgrid)", text: "Menjamin kelistrikan pelabuhan dan wilayah pesisir melalui koordinasi otomatis antara BESS pesisir dan AI-Load Balancer." },
            { label: "Logistik Modul Baterai EV (Kemitraan TransMaritim)", text: "Mengirimkan paket VoltCore ke pabrik perakitan VoltMotion dan menarik kembali baterai bekas pakai dengan kendaraan khusus bersertifikasi bahan berbahaya." }
          ]
        }
      ],
      generatorContext: `Gunakan semesta perusahaan fiktif NUSAENERGA (Republik Maritim Nusakarya, 20XX, energi bersih surya terapung, turbin bayu lepas pantai, BESS & baterai EV, atasan Rendra Maheswara, peers Damar Pratama / Sinta Wulandari / Hendra Gunawan, bawahan Bagas Nugroho / Laras Anggraini / Raka Saputra / Putri Ayuningtyas, VP Commercial Taufik Hidayat, mitra KaryaTek Park / VoltMotion Automotive / Nordic Green Capital / TransMaritim Grid, produk SolarFloat / Offshore Monsoon Turbine X7 / NusaCell Solid-State BESS / VoltCore EV Battery Pack / AI-Load Balancer Smart Grid / GreenH2 / ReCell).`,
      ragChunks: [
        {
          source: "NUSAENERGA Booklet — Hal. 2–4 (Profil, Pemegang Saham & Milestone)",
          tags: ["nusaenerga", "nusakarya", "energi", "surya", "bess", "baterai", "3400", "nordic green", "voltmotion", "karyatek", "31%", "20xx-24", "ppa"],
          text: "NUSAENERGA berdiri tahun 20XX-24 di Republik Maritim Nusakarya (±3.400 karyawan, Swasta Tbk, B2B/PPA). 5 lini: Surya Terapung & Bayu Lepas Pantai, Baterai EV & BESS, Smart Grid AI, GreenH2, Daur Ulang ReCell. Pemegang saham: Nusakarya Energi Holding 72%, Nordic Green Capital (Astrid Lindholm) 12%, VoltMotion Automotive 10%, Publik 6%. Kapasitas tumbuh +31% (4 tahun) mencapai 3,2 GW dengan ketersediaan grid 99,96%."
        },
        {
          source: "NUSAENERGA Booklet — Hal. 5–6 (Struktur Korporat & Grid/Storage Ops)",
          tags: ["nusaenerga", "bramantyo", "darmawan", "kiran", "rendra maheswara", "taufik hidayat", "damar pratama", "sinta wulandari", "hendra gunawan", "bagas nugroho", "laras anggraini", "raka saputra", "putri ayuningtyas", "citra dewi", "grid", "scada"],
          text: "Struktur NUSAENERGA: President Director Bramantyo Adi; Director of Operation Darmawan Putra → VP Grid & Clean Power Kiran Mahardika → AVP Grid & Storage Operation Rendra Maheswara → GM of Grid & Storage Operations (ANDA). Peers: Damar Pratama (Asset/GA), Sinta Wulandari (Procurement & SCADA IT), Hendra Gunawan (HSE & Grid Safety). Bawahan langsung ANDA: Bagas Nugroho (Renewable Generation), Laras Anggraini (BESS & Battery Ops — QA Citra Dewi), Raka Saputra (Smart Grid Dispatch), Putri Ayuningtyas (Battery Recycling & Logistics). VP Commercial: Taufik Hidayat."
        },
        {
          source: "NUSAENERGA Booklet — Hal. 7–9 (Produk, Uji Termal 48 Jam & Transmisi HVDC)",
          tags: ["solarfloat", "offshore monsoon", "nusacell", "voltcore", "smart grid", "greenh2", "carbontrack", "recell", "hvdc", "thermal runaway", "48 jam", "94%", "hazmat"],
          text: "Produk NUSAENERGA: SolarFloat Archipelago Array, Offshore Monsoon Turbine X7 (12 MW), HydroWave Micro-Plant, NusaCell Solid-State BESS (4 MWh/unit), VoltCore EV Battery Pack, AI-Load Balancer Smart Grid, GreenH2 Electrolyzer, CarbonTrack Telemetry, ReCell Lithium Recovery (94% recovery). Setiap batch baterai wajib uji siklus panas & hubung singkat 48 jam. Kepatuhan K3L tegangan tinggi & thermal runaway adalah prioritas mutlak di atas target komersial."
        }
      ]
    },

    // --------------------------------------------------------------------------
    // 3. VITALIS MEDIKA — Biofarma, Diagnostik AI & Jaringan Rumah Sakit Pintar
    // --------------------------------------------------------------------------
    vitalis: {
      id: "vitalis",
      name: "VITALIS MEDIKA",
      spacedBrand: "V I T A L I S  M E D I K A",
      shortLabel: "VITALIS MEDIKA",
      sector: "Biofarma & Diagnostik AI",
      country: "Republik Sentralia",
      foundedYear: "20XX-28",
      employees: "±4100 karyawan",
      legalEntity: "Swasta Terbuka (Tbk)",
      businessModel: "B2B Kesehatan & Biofarma",
      businessModelFull: "Bisnis ke Bisnis (B2B) Kesehatan",
      tagline: "Ekosistem Biofarma Presisi, Pencitraan Diagnostik AI & Jaringan Rantai Dingin Medis Terpadu",
      heroImg: "assets/companies/vitalis-hero.jpg",
      facilityCaption: "Pusat Biomanufaktur Steril & Diagnostik Pencitraan AI VITALIS MEDIKA — Sentralia",
      defaultRoleBod3: "GM of Clinical Operations & Biomanufacturing",
      defaultRoleBod4: "AVP of Clinical & Biomanufacturing",
      theme: {
        primary: "#1e40af",
        dark: "#172554",
        secondary: "#0891b2",
        soft: "#eef2ff",
        softBorder: "#c7d2fe",
        accent: "#06b6d4",
        dirBg: "#dbeafe",
        vpBg: "#f5f8ff"
      },
      aboutIntro: `<strong style="color:var(--ov-primary);">VITALIS MEDIKA</strong> yang didirikan tahun <strong>20XX-28</strong>, merupakan perusahaan bioteknologi medis dan diagnostik terintegrasi yang melayani jaringan rumah sakit, laboratorium klinis, serta program kesehatan nasional. VITALIS MEDIKA menjalankan lima lini strategis:`,
      productionLines: [
        "Biomanufaktur Vaksin & Terapi Biologis (mRNA & Antibodi Monoklonal)",
        "Diagnostik Pencitraan AI (MRI/CT) & Sekuensing Genomik Cepat",
        "Operasi Jaringan Rumah Sakit Pintar & Telemetri ICU",
        "Logistik Rantai Dingin Ultra-Rendah (-80°C Bio-Cold Chain)",
        "Netralisasi & Pengolahan Limbah Klinis Nol Patogen"
      ],
      aboutHistory: `Berpusat di <strong>Republik Sentralia</strong> (berdaulat sejak tahun 1980), VITALIS MEDIKA memegang standar CPOB (Cara Pembuatan Obat yang Baik) dan akreditasi mutu klinis Grade-A tertinggi di kawasan. Produk terapi biologis dan sistem diagnostik AI Vitalis kini digunakan di lebih dari 240 rumah sakit rujukan serta diekspor ke 14 negara mitra.`,
      vision: `Menghadirkan layanan kesehatan presisi berbasis bioteknologi dan kecerdasan buatan yang aman, cepat, dan inklusif sehingga setiap pasien memperoleh diagnosis tepat sejak dini serta terapi berkualitas kelas dunia.`,
      missions: [
        { title: "Keunggulan Biomanufaktur Steril", desc: "Memproduksi vaksin dan obat biologis berstandar farmakope global dengan integritas mutu tanpa kompromi (Zero-Defect)." },
        { title: "Akselerasi Diagnostik AI", desc: "Memangkas waktu baca hasil MRI/CT dan genomik hingga 70% untuk mendukung keputusan klinis dokter secara akurat." },
        { title: "Integritas Rantai Dingin & Etika Data", desc: "Menjamin stabilitas suhu -80°C hingga tangan pasien serta perlindungan ketat privasi rekam medis." }
      ],
      values: [
        { name: "Keselamatan Pasien Utama", desc: "Tidak ada target komersial atau tenggat pengiriman yang boleh mengorbankan keamanan klinis dan kepatuhan BPOM." },
        { name: "Presisi Ilmiah", desc: "Setiap keputusan produksi dan medis berlandaskan validasi klinis dan audit data yang dapat diverifikasi." },
        { name: "Kecepatan Tanggap Krisis", desc: "Siap melakukan peningkatan skala produksi (surge capacity) saat terjadi lonjakan kebutuhan medis nasional." },
        { name: "Kerahasiaan & Etika", desc: "Menjaga privasi data genomik dan rekam medis pasien sesuai regulasi perlindungan data kesehatan." },
        { name: "Keberlanjutan Medis", desc: "Mengubah limbah klinis berbahaya menjadi material steril ramah lingkungan tanpa pencemaran." }
      ],
      shareholders: [
        { name: "Sentralia Bio Holding", pct: "78%" },
        { name: "Helix Ventures Global", note: "Modal ventura bioteknologi internasional yang dipimpin oleh Dr. Clara Voss", pct: "9%" },
        { name: "MedNova Robotics", note: "Perusahaan teknologi perangkat MRI, CT-Scan, dan robotika klinis", pct: "8%" },
        { name: "Publik", pct: "5%" }
      ],
      b2bIntro: `VITALIS MEDIKA menerapkan model <em>Business-to-Business</em> (B2B) dan B2G dengan memasok obat biologis, perangkat lunak diagnostik AI, serta layanan manajemen rantai dingin ke rumah sakit, jaringan apotek, dan otoritas kesehatan.`,
      b2bLeftTitle: "Operasi Biofarma &amp; Diagnostik",
      b2bLeftItems: [
        "Fasilitas Biomanufaktur Cleanroom ISO-5",
        "Pusat Diagnostik AI &amp; Genomik",
        "Sterilisasi &amp; Netralisasi Limbah Klinis",
        "Armada Rantai Dingin CryoVault -80°C",
        "Integrasi SmartICU Rumah Sakit"
      ],
      b2bFlowLabel: "Suplai Bio-Medis Tervalidasi CPOB &amp; AI",
      b2bRightTitle: "Mitra Kesehatan B2B",
      b2bRightItems: [
        "Jaringan Rumah Sakit Rujukan (RS Medika Sentra, Sentralia Hospital Group)",
        "Distributor Farmasi &amp; Pemerintah (Apotek VitaCare, Kemenkes Sentralia)"
      ],
      milestones: [
        {
          year: "20XX-28",
          points: [
            "<strong>VITALIS MEDIKA didirikan</strong> sebagai laboratorium serum rekombinan pertama di Republik Sentralia.",
            "Meraih sertifikasi CPOB Grade-A pertama dari Otoritas Obat Sentralia."
          ]
        },
        {
          year: "20XX-21",
          points: [
            "Membangun pabrik biomanufaktur steril <strong>PT. VitaBio Plant</strong> untuk produksi antibodi monoklonal (<em>BioMab</em>).",
            "Berhasil melewati krisis epidemi flu regional dengan memproduksi 18 juta dosis vaksin darurat tanpa cacat mutu."
          ]
        },
        {
          year: "20XX-15",
          points: [
            "<strong>Helix Ventures Global</strong> (9%) dan <strong>MedNova Robotics</strong> (8%) berinvestasi strategis di VITALIS MEDIKA.",
            "Meluncurkan platform pencitraan medis <em>VitaScan AI MRI/CT Suite</em> di 80 rumah sakit pertama."
          ]
        },
        {
          year: "20XX-11",
          points: [
            "IPO di <strong>Bursa Efek Sentralia</strong> untuk membangun jaringan <em>CryoVault Bio-Cold Chain</em> nasional.",
            "Memperkenalkan <em>GenoPulse Rapid Sequencer</em> dengan waktu analisis genomik di bawah 6 jam."
          ]
        },
        {
          year: "20XX-5",
          points: [
            "Merampungkan fasilitas <strong>PT. VitaZero Clinical Waste</strong> guna memastikan 100% limbah biologis ternetralisasi.",
            "Menandatangani kontrak jangka panjang memasok <strong>RS Medika Sentra</strong> &amp; <strong>Apotek VitaCare</strong>."
          ]
        },
        {
          year: "20XX-1",
          highlight: true,
          points: [
            "Permintaan ekspor terapi biologis &amp; langganan diagnostik AI mendorong <strong>pertumbuhan pendapatan VITALIS MEDIKA sebesar +28% dalam 5 tahun terakhir</strong>."
          ]
        }
      ],
      corporateOrg: {
        presidentDirector: "Dr. Widya Santoso",
        directors: [
          {
            title: "Director of Finance",
            name: "Rizal Kurniawan",
            desc: "Mengelola investasi riset biofarma, struktur kontrak BPJS/asuransi kesehatan, arus kas ekspor, dan pelaporan keuangan publik."
          },
          {
            title: "Director of Technology &amp; Bio-R&amp;D",
            name: "Prof. Danang Wijaya",
            desc: "Mengarahkan riset molekul mRNA, pelatihan model diagnostik AI radiologi, serta keamanan data medis.",
            vps: [
              { title: "VP of Biopharma R&amp;D", name: "Dr. Hendri Kusuma", leaves: [{ role: "GM of Clinical Trials", name: "Dr. Siska Amalia" }] },
              { title: "VP of Medical AI &amp; Imaging", name: "Arjuna Prakasa" },
              { title: "VP of Health Data Security", name: "Nadia Putri" }
            ]
          },
          {
            title: "Director of Support",
            name: "Dewi Puspitasari",
            desc: "Menjamin ketersediaan tenaga farmasis/klinis spesialis, kepatuhan izin edar BPOM, serta perlindungan hak paten.",
            vps: [
              {
                title: "VP of Human Resource",
                name: "Ratih Wulandari",
                leaves: [
                  { role: "GM of Clinical Talent", name: "Reno Mahesa" },
                  { role: "GM of HR &amp; Culture", name: "Dian Anggraeni" }
                ]
              },
              {
                title: "VP of Regulatory &amp; Legal",
                name: "dr. Suryani Hakim",
                leaves: [
                  { role: "GM of BPOM &amp; Pharmacovigilance", name: "apt. Raka Pradipta" },
                  { role: "GM of Patents &amp; Compliance", name: "Vina Maharani" }
                ]
              }
            ]
          },
          {
            title: "Director of Operation",
            name: "dr. Arman Pradipta",
            desc: "Memimpin operasional biomanufaktur, jaringan layanan diagnostik rumah sakit pintar, serta rantai dingin medis.",
            vps: [
              {
                title: "VP of Clinical &amp; Bio-Solution",
                name: "Dr. Farah Nabila",
                note: "Mengelola produksi biologis, diagnostik AI, dan rantai pasok klinis",
                avps: [
                  { title: "AVP of Export Bio-Manufacturing", name: "Dr. Bayu Anggara", gms: [{ role: "GM of International Plant", name: "Toby Rahardjo" }] },
                  { title: "AVP of Smart Hospital Network", name: "dr. Lestari Wijaya", gms: [{ role: "GM of SmartICU Integration", name: "Hana Kusuma" }] },
                  { title: "AVP of Clinical &amp; Biomanufacturing", name: "Dr. Bima Sakti", gms: [{ role: "GM of Clinical Operations &amp; Biomanufacturing", isYou: true }] }
                ]
              },
              {
                title: "VP of Commercial &amp; Healthcare",
                name: "Yudha Prakoso",
                note: "Mengelola kerja sama rumah sakit rujukan, distributor farmasi, dan pengadaan nasional",
                avps: [
                  { title: "AVP of Hospital Partnership", name: "Mona Silalahi", gms: [{ role: "GM of RS Medika Sentra Account", name: "Dedi Kurnia" }] },
                  { title: "AVP of Institutional &amp; Export", name: "Rangga Pratama", gms: [{ role: "GM of VitaCare Distribution", name: "Aulia Rahma" }] }
                ]
              }
            ]
          }
        ]
      },
      unitOrg: {
        divisionTitle: "CLINICAL &amp; BIOMANUFACTURING OPERATION",
        divisionShort: "Clinical & Biopharma",
        avpRole: "AVP of Clinical &amp; Biomanufacturing",
        avpName: "Dr. Bima Sakti",
        avpDesc: "Mengawasi kepatuhan mutu CPOB, efisiensi biomanufaktur steril, keandalan diagnostik AI rumah sakit, serta integritas distribusi rantai dingin -80°C.",
        peers: [
          { role: "Manager of Cleanroom Facility &amp; GA", name: "Reza Mahendra", desc: "Menjaga tekanan udara steril HEPA ISO-5, suplai air murni farmasi (WFI), serta keamanan akses laboratorium." },
          { role: "Manager of Bio-IT &amp; Procurement", name: "Tania Kusumo", desc: "Mengelola pengadaan reagen biologis khusus, server pencitraan DICOM/AI, dan integrasi rekam medis." },
          { role: "Manager of Biosafety &amp; Regulatory QA", name: "dr. Galuh Permata", desc: "Memegang kewenangan penuh pelepasan batch (QA Release), audit CPOB, dan pencegahan kontaminasi silang." }
        ],
        youRole: "GM of Clinical Operations &amp; Biomanufacturing",
        youDesc: "Mengelola produktivitas, standar keselamatan pasien, dan SLA operasi biomanufaktur, lab diagnostik AI, limbah klinis, hingga pengiriman rantai dingin.",
        directReports: [
          {
            role: "Manager of Biomanufacturing",
            name: "dr. Kevin Hartono",
            desc: "Memimpin produksi vaksin mRNA, antibodi monoklonal, dan formulasi steril harian di fasilitas cleanroom.",
            leads: [
              { role: "Bioreactor Production Lead", name: "apt. Nisa Azzahra", desc: "Mengelola fermentasi bioreaktor & purifikasi harian" },
              { role: "Sterile Filling &amp; QA Lead", name: "Rizky Darmawan", desc: "Memastikan pengisian vial aseptik & pengujian sterilitas" },
              { role: "Cleanroom Engineering Lead", name: "Faisal Akbar", desc: "Memelihara bioreaktor, autoklaf, dan sistem HVAC steril" }
            ]
          },
          {
            role: "Manager of AI Diagnostics &amp; Imaging Lab",
            name: "Sari Melati",
            leads: [
              { role: "VitaScan Radiology Ops Lead", name: "dr. Aditya Pratama" },
              { role: "GenoPulse Lab Lead", name: "Putri Maharani" },
              { role: "Diagnostic Calibration Lead", name: "Eko Susanto" }
            ]
          },
          {
            role: "Manager of Clinical Waste &amp; Sterilization",
            name: "Fajar Nugraha",
            leads: [
              { role: "ZeroPath Neutralization Lead", name: "Lina Marlina" },
              { role: "Biohazard Compliance Lead", name: "Ilham Jaya" }
            ]
          },
          {
            role: "Manager of Bio-Cold Chain Distribution",
            name: "Dina Oktaviani",
            desc: "Mengelola gudang kriogenik -80°C dan armada distribusi terkendali suhu menuju 240+ rumah sakit mitra.",
            leads: [
              { role: "CryoVault Warehouse Lead", name: "Yoga Saputra", desc: "Memantau stabilitas suhu freezer medis & stok vaksin" },
              { role: "Cold-Fleet Dispatch Lead", name: "Sindy Laras", desc: "Menjamin pengiriman tepat waktu tanpa penyimpangan suhu" }
            ]
          }
        ]
      },
      productGroups: [
        {
          category: "BIOFARMA &amp; TERAPI BIOLOGIS",
          items: [
            { icon: "mrna", name: "VaxShield mRNA Platform", desc: "Vaksin generasi baru berbasis mRNA termostabil yang dapat diadaptasi dalam 6 minggu untuk merespons varian patogen baru." },
            { icon: "biomab", name: "BioMab Targeted Therapy", desc: "Terapi antibodi monoklonal presisi tinggi untuk onkologi dan autoimun dengan profil efek samping yang jauh lebih rendah." },
            { icon: "serum", name: "Plasmavita Recombinant Serum", desc: "Serum protein rekombinan bebas plasma donor yang menjamin pasokan aman bagi unit gawat darurat rumah sakit." }
          ]
        },
        {
          category: "DIAGNOSTIK AI &amp; RUMAH SAKIT PINTAR",
          items: [
            { icon: "mriScan", name: "VitaScan AI MRI/CT Suite", desc: "Perangkat lunak triase radiologi AI yang mendeteksi lesi stroke, tumor, dan paru pada citra MRI/CT dalam 90 detik dengan akurasi 98,4%." },
            { icon: "genopulse", name: "GenoPulse Rapid Sequencer", desc: "Sistem sekuensing DNA klinis cepat untuk menentukan terapi obat personal (precision medicine) dalam waktu kurang dari 6 jam." },
            { icon: "smartIcu", name: "SmartICU Telemetry Hub", desc: "Pusat pemantauan pasien kritis terpadu dengan peringatan dini sepsis 4 jam sebelum gejala klinis memburuk." }
          ]
        },
        {
          category: "RANTAI DINGIN &amp; KEBERLANJUTAN KLINIS",
          items: [
            { icon: "cryoVault", name: "CryoVault -80°C Smart Container", desc: "Kontainer transportasi medis cerdas dengan sensor suhu GPS real-time yang mampu menjaga suhu ultra-rendah selama 120 jam tanpa listrik." },
            { icon: "bioPack", name: "BioSafe Sterile Packaging", desc: "Kemasan vial tahan benturan dengan indikator warna otomatis apabila produk pernah terpapar suhu di luar batas aman." },
            { icon: "zeroPath", name: "ZeroPath Clinical Waste Neutralizer", desc: "Teknologi sterilisasi plasma suhu rendah yang menonaktifkan 99,999% patogen limbah medis tanpa menghasilkan emisi dioksin." }
          ]
        }
      ],
      businessLinesPage8: [
        {
          title: "BIOMANUFAKTUR STERIL &amp; LABORATORIUM DIAGNOSTIK AI",
          intro: "Seluruh proses produksi obat biologis dan layanan diagnostik VITALIS MEDIKA dijalankan di bawah pengawasan mutu farmakope berlapis:",
          bullets: [
            { label: "Fasilitas Biomanufaktur Cleanroom ISO-5", text: "Dilengkapi 12 lini bioreaktor single-use otomatis untuk mencegah kontaminasi silang, dengan kapasitas 45 juta dosis vaksin dan 2,8 juta vial BioMab per tahun." },
            { label: "Pusat Komando Diagnostik AI (VitaScan Hub)", text: "Terhubung dengan mesin MRI/CT buatan MedNova Robotics di 240 rumah sakit, memproses lebih dari 18.000 pemindaian medis per hari dengan audit validasi dokter spesialis radiologi." },
            { label: "Laboratorium Sekuensing Genomik GenoPulse", text: "Menyediakan profil genetik pasien onkologi secara terenkripsi penuh (standar privasi medis Sentralia) untuk mendukung terapi target." }
          ]
        },
        {
          title: "OPERASI RANTAI DINGIN MEDIS",
          intro: "Produk biologis sangat sensitif terhadap penyimpangan suhu (<em>temperature excursion</em>) walau hanya beberapa menit:",
          bullets: [
            { label: "Pusat Distribusi CryoVault Nasional", text: "Mengoperasikan 4 hub freezer kriogenik otomatis berkapasitas 14 juta dosis dengan cadangan daya ganda dan notifikasi alarm otomatis ke tim Dina Oktaviani." }
          ]
        }
      ],
      page9ShortTitle: "CPOB, Limbah Klinis &amp; Distribusi",
      page9TopBullets: [
        { label: "Protokol Karantina &amp; Pelepasan Batch (QA Release)", text: "Setiap batch biomanufaktur wajib melewati uji sterilitas 14 hari dan uji endotoksin sebelum dilepas oleh tim Biosafety QA (dr. Galuh Permata). Pelepasan tanpa sertifikat analisa (CoA) merupakan pelanggaran berat." },
        { label: "Kepatuhan Privasi Data Kesehatan", text: "Seluruh citra MRI/CT dan data genomik yang diproses VitaScan AI dianonimkan secara otomatis dan dilarang keras keluar dari server lokal terenkripsi Sentralia." }
      ],
      page9Sections: [
        {
          title: "PENGELOLAAN LIMBAH KLINIS ZERO-PATHOGEN",
          intro: "Melalui unit ZeroPath yang dipimpin Fajar Nugraha, seluruh limbah biologis, vial bekas, dan alat pelindung diri dari pabrik maupun rumah sakit mitra disterilisasi menggunakan teknologi plasma non-insinerasi hingga memenuhi ambang aman 100% bebas patogen dan residu beracun."
        },
        {
          title: "JARINGAN DISTRIBUSI RANTAI DINGIN",
          intro: "Distribusi produk VITALIS MEDIKA menjangkau fasilitas kesehatan di dalam negeri maupun ekspor melalui tiga mekanisme tervalidasi:",
          bullets: [
            { label: "Armada Darat Cryo-Fleet (Dalam Kota &amp; Regional)", text: "Truk pendingin aktif bersensor IoT langsung ke jaringan RS Medika Sentra dan Apotek VitaCare dengan SLA pengiriman darurat 6 jam." },
            { label: "Jalur Udara CryoVault (Antar Wilayah &amp; Ekspor)", text: "Menggunakan kontainer pasif CryoVault -80°C berdaya tahan 120 jam yang terpantau satelit secara terus-menerus." },
            { label: "Integrasi Cloud Diagnostik MedNova", text: "Distribusi hasil bacaan VitaScan AI secara instan (kurang dari 2 menit) langsung ke stasiun kerja dokter di rumah sakit mitra." }
          ]
        }
      ],
      generatorContext: `Gunakan semesta perusahaan fiktif VITALIS MEDIKA (Republik Sentralia, 20XX, biofarma vaksin mRNA, terapi BioMab, diagnostik AI MRI/CT & rantai dingin -80°C, atasan Dr. Bima Sakti, peers Reza Mahendra / Tania Kusumo / dr. Galuh Permata, bawahan dr. Kevin Hartono / Sari Melati / Fajar Nugraha / Dina Oktaviani, VP Commercial Yudha Prakoso, mitra RS Medika Sentra / Apotek VitaCare / MedNova Robotics / Helix Ventures Global / Kemenkes Sentralia, produk VaxShield mRNA / BioMab / VitaScan AI / GenoPulse / SmartICU / CryoVault -80°C / ZeroPath).`,
      ragChunks: [
        {
          source: "VITALIS MEDIKA Booklet — Hal. 2–4 (Profil, Pemegang Saham & Milestone)",
          tags: ["vitalis", "vitalis medika", "sentralia", "biofarma", "vaksin", "mrna", "diagnostik", "4100", "helix ventures", "clara voss", "mednova", "28%", "cpob", "20xx-28"],
          text: "VITALIS MEDIKA didirikan tahun 20XX-28 di Republik Sentralia (±4.100 karyawan, Swasta Tbk, B2B Kesehatan). 5 lini: Biomanufaktur Vaksin/Biologis, Diagnostik AI/Genomik, RS Pintar/SmartICU, Rantai Dingin -80°C, Limbah Klinis ZeroPath. Pemegang saham: Sentralia Bio Holding 78%, Helix Ventures Global (Dr. Clara Voss) 9%, MedNova Robotics 8%, Publik 5%. Melayani 240+ RS rujukan; pendapatan tumbuh +28% dalam 5 tahun."
        },
        {
          source: "VITALIS MEDIKA Booklet — Hal. 5–6 (Struktur Korporat & Clinical/Biopharma Ops)",
          tags: ["vitalis", "widya santoso", "arman pradipta", "farah nabila", "bima sakti", "yudha prakoso", "reza mahendra", "tania kusumo", "galuh permata", "kevin hartono", "sari melati", "fajar nugraha", "dina oktaviani", "cleanroom", "biosafety"],
          text: "Struktur VITALIS MEDIKA: President Director Dr. Widya Santoso; Director of Operation dr. Arman Pradipta → VP Clinical & Bio-Solution Dr. Farah Nabila → AVP Clinical & Biomanufacturing Dr. Bima Sakti → GM of Clinical Operations & Biomanufacturing (ANDA). Peers: Reza Mahendra (Cleanroom Facility), Tania Kusumo (Bio-IT & Procurement), dr. Galuh Permata (Biosafety & Regulatory QA — pemegang otoritas QA Release). Bawahan ANDA: dr. Kevin Hartono (Biomanufacturing), Sari Melati (AI Diagnostics & Imaging), Fajar Nugraha (Clinical Waste), Dina Oktaviani (Bio-Cold Chain). VP Commercial: Yudha Prakoso."
        },
        {
          source: "VITALIS MEDIKA Booklet — Hal. 7–9 (Produk, CPOB 14 Hari, CryoVault -80°C)",
          tags: ["vaxshield", "biomab", "plasmavita", "vitascan", "genopulse", "smarticu", "cryovault", "-80", "biosafe", "zeropath", "14 hari", "coa", "excursion", "privasi medis"],
          text: "Produk VITALIS MEDIKA: VaxShield mRNA, BioMab Targeted Therapy, Plasmavita Serum, VitaScan AI MRI/CT (90 detik, akurasi 98,4%), GenoPulse Sequencer (<6 jam), SmartICU Telemetry, CryoVault -80°C (tahan 120 jam), BioSafe Sterile Packaging, ZeroPath Neutralizer. Aturan ketat: setiap batch biomanufaktur wajib uji sterilitas 14 hari + CoA dr. Galuh Permata; keselamatan pasien & privasi data medis tidak boleh dikompromikan."
        }
      ]
    },

    // --------------------------------------------------------------------------
    // 4. SAMUDRA LOGISTIK — Pelabuhan Otomatis, Kargo Maritim & Rantai Pasok AI
    // --------------------------------------------------------------------------
    samudra: {
      id: "samudra",
      name: "SAMUDRA LOGISTIK",
      spacedBrand: "S A M U D R A  L O G I S T I K",
      shortLabel: "SAMUDRA LOGISTIK",
      sector: "Pelabuhan & Logistik Maritim",
      country: "Nusantara Raya",
      foundedYear: "20XX-26",
      employees: "±2850 karyawan",
      legalEntity: "Swasta Terbuka (Tbk)",
      businessModel: "B2B Terminal & Rantai Pasok",
      businessModelFull: "Bisnis ke Bisnis (B2B) Maritim",
      tagline: "Gerbang Maritim Otonom: Terminal Peti Kemas AI, Pelayaran Hijau & Rantai Pasok Lintas Samudra",
      heroImg: "assets/companies/samudra-hero.jpg",
      facilityCaption: "Terminal Peti Kemas Otomatis AutoCrane & Dermaga Kargo SAMUDRA LOGISTIK — Nusantara Raya",
      defaultRoleBod3: "GM of Terminal & Supply Chain Operations",
      defaultRoleBod4: "AVP of Terminal & Supply Chain",
      theme: {
        primary: "#0f3d5e",
        dark: "#082032",
        secondary: "#c2410c",
        soft: "#eff6ff",
        softBorder: "#bfdbfe",
        accent: "#ea580c",
        dirBg: "#dbeafe",
        vpBg: "#f0f7ff"
      },
      aboutIntro: `<strong style="color:var(--ov-primary);">SAMUDRA LOGISTIK</strong> yang didirikan tahun <strong>20XX-26</strong>, adalah operator terminal peti kemas otomatis dan penyedia solusi rantai pasok maritim terintegrasi dari dermaga hingga gudang distribusi darat. SAMUDRA LOGISTIK mengelola lima pilar layanan utama:`,
      productionLines: [
        "Operasi Terminal Peti Kemas Otomatis (AutoCrane & RoboYard AGV)",
        "Pelayaran Kargo Maritim, Feeder Antar-Pulau & Reefer Berpendingin",
        "Gudang Pintar Pelabuhan & Zona Berikat Terintegrasi",
        "Platform Digital Twin Pelabuhan & Bea Cukai Elektronik",
        "Dekarbonisasi Pelabuhan & Listrik Dermaga Nol Emisi (ShorePower)"
      ],
      aboutHistory: `Berkantor pusat di <strong>Nusantara Raya</strong> (republik maritim berdaulat sejak tahun 1972), SAMUDRA LOGISTIK mengoperasikan 4 pelabuhan laut dalam utama di jalur perdagangan internasional. Melalui otomasi gantry crane dan prediksi antrean kapal berbasis AI, Samudra berhasil menekan waktu tunggu bongkar muat (<em>dwelling time</em>) dari 4,2 hari menjadi hanya 1,8 hari.`,
      vision: `Menjadi simpul rantai pasok maritim tercepat, paling transparan, dan paling ramah lingkungan di kawasan samudra melalui integrasi otomasi pelabuhan, kecerdasan buatan, dan armada rendah emisi.`,
      missions: [
        { title: "Keunggulan Kecepatan Bongkar Muat", desc: "Menghadirkan standar produktivitas 42 gerakan peti kemas per jam per crane (BCH) dengan nol kecelakaan kerja." },
        { title: "Transparansi Rantai Pasok Digital", desc: "Menghubungkan pemilik kapal, eksportir, dan bea cukai dalam satu tampilan Digital Twin secara real-time." },
        { title: "Pelabuhan Hijau Bebas Emisi", desc: "Mempercepat peralihan ke armada feeder metanol hijau dan pasokan listrik dermaga (ShorePower) 100% terbarukan." }
      ],
      values: [
        { name: "Ketepatan Waktu (Zero-Demurrage)", desc: "Menghargai setiap jam sandar kapal dan menjaga komitmen jadwal pelayaran mitra." },
        { name: "Keselamatan Maritim", desc: "Menegakkan protokol K3 dermaga, standar kode IMDG kargo berbahaya, dan navigasi aman tanpa kompromi." },
        { name: "Integritas Kepabeanan", desc: "Menjamin kepatuhan mutlak terhadap dokumen manifes, bea cukai, dan anti-penyelundupan." },
        { name: "Ketangguhan Operasional", desc: "Mampu memulihkan arus kargo dengan cepat saat menghadapi badai tropis maupun lonjakan musiman." },
        { name: "Keberlanjutan Bahari", desc: "Melindungi ekosistem perairan pelabuhan serta menurunkan emisi karbon per TEU secara konsisten." }
      ],
      shareholders: [
        { name: "Samudra Bahari Holding", pct: "80%" },
        { name: "Pacific Trade Fund", note: "Konsorsium dana infrastruktur perdagangan maritim yang dikelola oleh Marcus Tan", pct: "8%" },
        { name: "NordShip Automation", note: "Produsen gantry crane otonom dan kendaraan pelabuhan listrik (AGV)", pct: "7%" },
        { name: "Publik", pct: "5%" }
      ],
      b2bIntro: `SAMUDRA LOGISTIK melayani klien <em>Business-to-Business</em> (B2B) yang terdiri atas perusahaan pelayaran kontainer global, jaringan ritel manufaktur, serta asosiasi eksportir komoditas dan pangan dingin.`,
      b2bLeftTitle: "Operasi Terminal &amp; Armada",
      b2bLeftItems: [
        "Terminal Peti Kemas Otomatis",
        "Armada GreenFeeder &amp; Reefer Cargo",
        "Gudang Berikat &amp; Cold Port",
        "Sistem PortTwin AI &amp; e-Customs",
        "Jaringan ShorePower Nol Emisi"
      ],
      b2bFlowLabel: "Arus Kargo Terintegrasi Laut ke Darat",
      b2bRightTitle: "Mitra Pelayaran &amp; Kargo B2B",
      b2bRightItems: [
        "Operator Pelayaran Global (PacificLine Shipping, OceanLink Express)",
        "Pemilik Kargo &amp; Ritel (GlobalRetail Hub, Asosiasi Eksportir Nusantara)"
      ],
      milestones: [
        {
          year: "20XX-26",
          points: [
            "<strong>SAMUDRA LOGISTIK didirikan</strong> mengelola dermaga kontainer konvensional pertama di Teluk Nusantara.",
            "Menangani 420.000 TEUs pada tahun operasi perdananya."
          ]
        },
        {
          year: "20XX-19",
          points: [
            "Memperluas kapasitas ke 3 pelabuhan laut dalam dan meluncurkan armada <strong>ReeferLink Cold Cargo</strong>.",
            "Berhasil bertahan dari krisis kongesti pelabuhan global dengan mengoperasikan depo penyangga darat (dry port)."
          ]
        },
        {
          year: "20XX-14",
          points: [
            "<strong>Pacific Trade Fund</strong> (8%) dan <strong>NordShip Automation</strong> (7%) menjadi pemegang saham strategis.",
            "Memulai modernisasi <em>AutoCrane AI Gantry System</em> dan truk otonom <em>RoboYard AGV</em>."
          ]
        },
        {
          year: "20XX-9",
          points: [
            "IPO di <strong>Bursa Efek Nusantara Raya</strong> dan meluncurkan platform <em>PortTwin Predictive AI</em>.",
            "Memangkas waktu tunggu kontainer (<em>dwelling time</em>) dari 4,2 hari menjadi 1,8 hari."
          ]
        },
        {
          year: "20XX-4",
          points: [
            "Meluncurkan armada <strong>GreenFeeder Methanol</strong> pertama dan fasilitas <strong>ShorePower</strong> di seluruh dermaga utama.",
            "Menjalin kontrak terminal prioritas jangka panjang dengan <strong>PacificLine Shipping</strong> dan <strong>GlobalRetail Hub</strong>."
          ]
        },
        {
          year: "20XX-1",
          highlight: true,
          points: [
            "Volume bongkar muat peti kemas SAMUDRA LOGISTIK tumbuh <strong>+26% mencapai rekor 4,8 juta TEUs/tahun</strong> dengan tingkat ketepatan sandar 97,4%."
          ]
        }
      ],
      corporateOrg: {
        presidentDirector: "Laksma (Purn.) Hendrawan",
        directors: [
          {
            title: "Director of Finance",
            name: "Citra Anggraeni",
            desc: "Mengelola pembiayaan kapal & crane, tarif terminal (THC), lindung nilai bahan bakar maritim, serta akuntabilitas keuangan."
          },
          {
            title: "Director of Technology &amp; Automation",
            name: "Ir. Bayu Setiawan",
            desc: "Memimpin transformasi terminal otonom, pengembangan platform PortTwin AI, serta keandalan jaringan 5G pelabuhan.",
            vps: [
              { title: "VP of Port Robotics &amp; Cranes", name: "Rudi Hartono", leaves: [{ role: "GM of Crane Automation", name: "Dian Saputra" }] },
              { title: "VP of Digital Twin &amp; TOS", name: "Nadia Kartika" },
              { title: "VP of Maritime Cybersecurity", name: "Bagus Wicaksono" }
            ]
          },
          {
            title: "Director of Support",
            name: "Ratna Sari",
            desc: "Mengarahkan sertifikasi pelaut & operator pelabuhan, kepatuhan hukum maritim internasional (IMO), serta relasi otoritas kepabeanan.",
            vps: [
              {
                title: "VP of Human Capital",
                name: "Herianto Wijaya",
                leaves: [
                  { role: "GM of Maritime Academy", name: "Capt. Feri Santoso" },
                  { role: "GM of Industrial Relations", name: "Siska Dewi" }
                ]
              },
              {
                title: "VP of Maritime Legal &amp; Customs",
                name: "Bambang Sutrisno",
                leaves: [
                  { role: "GM of Customs Compliance", name: "Rina Febrianti" },
                  { role: "GM of Claims &amp; P&amp;I Insurance", name: "Arif Budiman" }
                ]
              }
            ]
          },
          {
            title: "Director of Operation",
            name: "Capt. Mahendra Wijaya",
            desc: "Bertanggung jawab atas produktivitas seluruh terminal, keselamatan pelayaran armada, dan integrasi koridor logistik darat.",
            vps: [
              {
                title: "VP of Port &amp; Maritime Solutions",
                name: "Budi Santosa",
                note: "Mengelola operasi terminal otomatis, armada feeder, dan gudang berikat",
                avps: [
                  { title: "AVP of Deep-Sea Expansion", name: "Eko Prasetyo", gms: [{ role: "GM of Eastern Hub", name: "Wahyu Pratama" }] },
                  { title: "AVP of Green Maritime Fleet", name: "Capt. Reza Fahlevi", gms: [{ role: "GM of Methanol Bunkering", name: "Lutfi Hakim" }] },
                  { title: "AVP of Terminal &amp; Supply Chain", name: "Kapten Suryo Wibowo", gms: [{ role: "GM of Terminal &amp; Supply Chain Operations", isYou: true }] }
                ]
              },
              {
                title: "VP of Commercial &amp; Shipping Lines",
                name: "Rina Kartika",
                note: "Mengelola kontrak jendela sandar (berthing window) perusahaan pelayaran global & ritel",
                avps: [
                  { title: "AVP of Shipping Line Accounts", name: "Andri Kurniawan", gms: [{ role: "GM of PacificLine Account", name: "Sonia Putri" }] },
                  { title: "AVP of Supply Chain Cargo", name: "Yusuf Maulana", gms: [{ role: "GM of GlobalRetail Logistics", name: "Tiara Kusuma" }] }
                ]
              }
            ]
          }
        ]
      },
      unitOrg: {
        divisionTitle: "TERMINAL &amp; SUPPLY CHAIN OPERATION",
        divisionShort: "Terminal & Supply Chain",
        avpRole: "AVP of Terminal &amp; Supply Chain",
        avpName: "Kapten Suryo Wibowo",
        avpDesc: "Mengawasi kelancaran sandar kapal, produktivitas bongkar muat peti kemas, keselamatan pelabuhan, serta kepatuhan SLA rantai pasok laut-darat.",
        peers: [
          { role: "Manager of Port Facility &amp; Security", name: "Agus Salim", desc: "Mengelola gerbang otomatis pelabuhan, keamanan ISPS Code, pengerukan alur kolam, dan utilitas ShorePower." },
          { role: "Manager of Maritime IT &amp; Procurement", name: "Mila Kartini", desc: "Mengelola Terminal Operating System (TOS), sistem PortTwin AI, serta pengadaan suku cadang crane NordShip." },
          { role: "Manager of Port HSE &amp; Maritime Compliance", name: "Capt. Doni Pratama", desc: "Menegakkan keselamatan bongkar muat, segregasi peti kemas bahan berbahaya (IMDG), serta izin kesyahbandaran." }
        ],
        youRole: "GM of Terminal &amp; Supply Chain Operations",
        youDesc: "Memimpin produktivitas terminal peti kemas otomatis, perencanaan kapal feeder, operasional gudang berikat & rantai dingin, serta integrasi distribusi darat.",
        directReports: [
          {
            role: "Manager of Automated Terminal Ops",
            name: "Teguh Prasetyo",
            desc: "Memastikan produktivitas AutoCrane dan RoboYard AGV mencapai target 42 gerakan/jam tanpa antrean kapal.",
            leads: [
              { role: "AutoCrane Operations Lead", name: "Hendra Wijaya", desc: "Mengelola shift operasi gantry crane remote & otomatis" },
              { role: "RoboYard AGV Control Lead", name: "Rama Adriansyah", desc: "Mengatur rute kontainer lapangan & penumpukan blok" },
              { role: "Crane Maintenance &amp; Reliability Lead", name: "Budi Hartanto", desc: "Menangani kalibrasi sensor & perawatan preventif crane" }
            ]
          },
          {
            role: "Manager of Maritime Fleet &amp; Vessel Planning",
            name: "Fikri Ramadhan",
            leads: [
              { role: "Berth Window Planning Lead", name: "Dita Permatasari" },
              { role: "GreenFeeder Fleet Lead", name: "Capt. Iqbal Maulana" },
              { role: "Stowage &amp; Stability Lead", name: "Yogi Prakoso" }
            ]
          },
          {
            role: "Manager of Smart Warehouse &amp; Cold Port",
            name: "Novianti Putri",
            leads: [
              { role: "Reefer Plug &amp; Cold Yard Lead", name: "Surya Pratama" },
              { role: "Bonded Warehouse Lead", name: "Mega Lestari" }
            ]
          },
          {
            role: "Manager of Customs &amp; Inland Distribution",
            name: "Ardiansyah",
            desc: "Mengelola percepatan dokumen e-Customs serta pengangkutan kontainer ke dry port dan gudang klien darat.",
            leads: [
              { role: "e-Customs Clearance Lead", name: "Naila Azzahra", desc: "Memastikan akurasi manifes & kepatuhan kepabeanan" },
              { role: "Inland Trucking &amp; Rail Lead", name: "Darmawan Setiadi", desc: "Mengatur angkutan kereta kargo & truk kontainer darat" }
            ]
          }
        ]
      },
      productGroups: [
        {
          category: "OPERASI TERMINAL OTOMATIS",
          items: [
            { icon: "autoCrane", name: "AutoCrane AI Gantry System", desc: "Ship-to-Shore gantry crane semi-otonom dengan sistem anti-ayun laser yang mampu membongkar 42 peti kemas per jam bahkan saat angin kencang." },
            { icon: "smartBerth", name: "SmartBerth Vessel Scheduler", desc: "Algoritma penjadwalan sandar dinamis yang meminimalkan waktu tunggu kapal induk (mother vessel) dan biaya demurrage klien." },
            { icon: "roboYard", name: "RoboYard Autonomous AGV", desc: "Armada kendaraan pemindah peti kemas listrik nirawak yang beroperasi 24 jam penuh di lapangan penumpukan otomatis." }
          ]
        },
        {
          category: "PELAYARAN &amp; KARGO MARITIM",
          items: [
            { icon: "greenFeeder", name: "GreenFeeder Methanol Fleet", desc: "Armada kapal pengumpan bertenaga metanol hijau yang memangkas emisi karbon pelayaran antar pulau hingga 72%." },
            { icon: "reeferLink", name: "ReeferLink Cold Maritime Cargo", desc: "Layanan peti kemas berpendingin berdaya pantau satelit untuk ekspor hasil laut, farmasi, dan bahan pangan segar." },
            { icon: "expressRoro", name: "ExpressRoRo Inter-Island", desc: "Jalur pelayaran cepat roll-on/roll-off untuk kendaraan komersial dan logistik ritel berkecepatan tinggi." }
          ]
        },
        {
          category: "DIGITAL TWIN &amp; PELABUHAN HIJAU",
          items: [
            { icon: "portTwin", name: "PortTwin Predictive AI Platform", desc: "Kembaran digital 3D seluruh terminal yang memprediksi potensi kemacetan gerbang truk & lonjakan yard occupancy 72 jam sebelumnya." },
            { icon: "eCustoms", name: "e-Customs Instant Clearance", desc: "Sistem integrasi dokumen manifes pra-kedatangan dengan otoritas bea cukai untuk mempercepat pengeluaran barang kurang dari 4 jam." },
            { icon: "shorePower", name: "ShorePower Zero-Emission Grid", desc: "Koneksi listrik darat tegangan tinggi bagi kapal yang sedang bersandar sehingga mesin diesel kapal dapat dimatikan sepenuhnya." }
          ]
        }
      ],
      businessLinesPage8: [
        {
          title: "TERMINAL PETI KEMAS OTOMATIS &amp; LAPANGAN KARGO",
          intro: "SAMUDRA LOGISTIK menggabungkan infrastruktur dermaga laut dalam dengan sistem kendali terpusat berbasis AI:",
          bullets: [
            { label: "Dermaga Laut Dalam &amp; 18 Unit AutoCrane", text: "Memiliki kedalaman kolam -16 meter LWS yang mampu melayani kapal peti kemas raksasa (Ultra Large Container Vessel) 18.000 TEUs secara bersamaan." },
            { label: "Lapangan Penumpukan RoboYard &amp; 1.200 Slot Reefer", text: "Lapangan kontainer otomatis dengan batas kapasitas optimal 80% Yard Occupancy Ratio (YOR) dan 1.200 colokan listrik peti kemas dingin berdaya cadangan penuh." },
            { label: "Zona Gudang Berikat &amp; Akses Kereta Kargo", text: "Terhubung langsung ke rel kereta api logistik (<em>rail-to-port</em>) untuk memindahkan kontainer ke dry port pedalaman tanpa membebani kemacetan jalan raya." }
          ]
        },
        {
          title: "PELAYARAN HIJAU &amp; KESELAMATAN MARITIM",
          intro: "Seluruh aktivitas laut dan dermaga tunduk pada regulasi maritim internasional yang ketat:",
          bullets: [
            { label: "Pusat Komando PortTwin &amp; Kepatuhan IMDG", text: "Memantau cuaca maritim, kecepatan angin dermaga (hard-stop crane saat angin > 45 knot), serta pemisahan wajib kontainer bahan mudah terbakar/kimia oleh Capt. Doni Pratama." }
          ]
        }
      ],
      page9ShortTitle: "Kepabeanan, K3 Dermaga &amp; Koridor Distribusi",
      page9TopBullets: [
        { label: "Integritas Kepabeanan &amp; Manifes (e-Customs)", text: "Setiap peti kemas impor/ekspor wajib memiliki verifikasi dokumen manifes dan pindaian X-Ray lengkap sebelum meninggalkan gerbang pelabuhan. Melewati pemeriksaan bea cukai demi mengejar kecepatan dilarang keras." },
        { label: "Manajemen Kemacetan Yard (YOR Control)", text: "Apabila Yard Occupancy Ratio (YOR) melampaui 85%, sistem PortTwin otomatis merekomendasikan evakuasi peti kemas lama (long-stay) ke dry port lewat kereta kargo agar produktivitas bongkar kapal tidak turun." }
      ],
      page9Sections: [
        {
          title: "DEKARBONISASI &amp; KESELAMATAN K3 PELABUHAN",
          intro: "Di bawah pengawasan Capt. Doni Pratama (Port HSE) dan Agus Salim (Facility), SAMUDRA LOGISTIK menerapkan kebijakan <em>Zero Fatalities</em>: sensor LIDAR anti-tabrakan pada seluruh RoboYard AGV, penghentian otomatis crane saat badai, dan kewajiban sambungan ShorePower guna menekan polusi udara pelabuhan hingga 65%."
        },
        {
          title: "KORIDOR DISTRIBUSI LAUT KE DARAT",
          intro: "Kelancaran arus barang dari kapal induk ke konsumen akhir ditopang oleh tiga koridor terpadu:",
          bullets: [
            { label: "Koridor Laut Internasional (PacificLine Shipping)", text: "Menghubungkan hub Nusantara Raya langsung dengan pelabuhan utama Asia, Eropa, dan Pasifik melalui jendela sandar prioritas." },
            { label: "Koridor Feeder Kepulauan (GreenFeeder &amp; ExpressRoRo)", text: "Mendistribusikan peti kemas dan kargo dingin ReeferLink ke 18 pelabuhan regional Nusantara Raya." },
            { label: "Koridor Darat Multimoda (Kereta Kargo &amp; Truk Terjadwal)", text: "Memanfaatkan sistem pemesanan slot gerbang (Terminal Booking System) agar waktu tunggu truk darat tetap di bawah 35 menit." }
          ]
        }
      ],
      generatorContext: `Gunakan semesta perusahaan fiktif SAMUDRA LOGISTIK (Nusantara Raya, 20XX, terminal peti kemas otomatis AutoCrane, RoboYard AGV, pelayaran GreenFeeder & ReeferLink, atasan Kapten Suryo Wibowo, peers Agus Salim / Mila Kartini / Capt. Doni Pratama, bawahan Teguh Prasetyo / Fikri Ramadhan / Novianti Putri / Ardiansyah, VP Commercial Rina Kartika, mitra PacificLine Shipping / GlobalRetail Hub / NordShip Automation / Pacific Trade Fund, produk AutoCrane AI / SmartBerth / RoboYard AGV / GreenFeeder Methanol / ReeferLink / PortTwin AI / e-Customs / ShorePower).`,
      ragChunks: [
        {
          source: "SAMUDRA LOGISTIK Booklet — Hal. 2–4 (Profil, Pemegang Saham & Milestone)",
          tags: ["samudra", "samudra logistik", "nusantara raya", "pelabuhan", "kontainer", "peti kemas", "2850", "pacific trade", "marcus tan", "nordship", "4.8 juta", "teu", "dwelling time", "1.8 hari", "20xx-26"],
          text: "SAMUDRA LOGISTIK berdiri tahun 20XX-26 di Nusantara Raya (±2.850 karyawan, Swasta Tbk, B2B Maritim). 5 pilar: Terminal Peti Kemas Otomatis, Pelayaran Kargo & Reefer, Gudang Pintar & Cold Port, Digital Twin & e-Customs, ShorePower Hijau. Pemegang saham: Samudra Bahari Holding 80%, Pacific Trade Fund (Marcus Tan) 8%, NordShip Automation 7%, Publik 5%. Throughput naik +26% menjadi 4,8 juta TEUs/tahun; dwelling time turun dari 4,2 menjadi 1,8 hari."
        },
        {
          source: "SAMUDRA LOGISTIK Booklet — Hal. 5–6 (Struktur Korporat & Terminal Ops)",
          tags: ["samudra", "hendrawan", "mahendra wijaya", "budi santosa", "suryo wibowo", "rina kartika", "agus salim", "mila kartini", "doni pratama", "teguh prasetyo", "fikri ramadhan", "novianti putri", "ardiansyah", "pacificline", "globalretail"],
          text: "Struktur SAMUDRA LOGISTIK: President Director Laksma (Purn.) Hendrawan; Director of Operation Capt. Mahendra Wijaya → VP Port & Maritime Solutions Budi Santosa → AVP Terminal & Supply Chain Kapten Suryo Wibowo → GM of Terminal & Supply Chain Operations (ANDA). Peers: Agus Salim (Port Facility & Security), Mila Kartini (Maritime IT & Procurement), Capt. Doni Pratama (Port HSE & IMDG Compliance). Bawahan ANDA: Teguh Prasetyo (Automated Terminal Ops), Fikri Ramadhan (Maritime Fleet & Vessel Planning), Novianti Putri (Smart Warehouse & Cold Port), Ardiansyah (Customs & Inland Distribution). VP Commercial: Rina Kartika."
        },
        {
          source: "SAMUDRA LOGISTIK Booklet — Hal. 7–9 (Produk, YOR 85%, Hard-Stop 45 Knot & IMDG)",
          tags: ["autocrane", "smartberth", "roboyard", "agv", "greenfeeder", "reeferlink", "porttwin", "e-customs", "shorepower", "yor", "85%", "45 knot", "imdg", "demurrage", "42 bch", "kereta kargo"],
          text: "Produk SAMUDRA LOGISTIK: AutoCrane AI (42 gerakan/jam), SmartBerth Scheduler, RoboYard AGV, GreenFeeder Methanol (-72% emisi), ReeferLink Cold Cargo (1.200 slot reefer), ExpressRoRo, PortTwin Predictive AI, e-Customs (<4 jam), ShorePower. Aturan operasi ketat: batas optimal YOR 80% (evakuasi dry port/kereta kargo saat >85%), hard-stop crane saat angin >45 knot, segregasi wajib kargo IMDG (Capt. Doni Pratama), serta larangan keras melewati verifikasi bea cukai."
        }
      ]
    }
  };

  const COMPANY_ORDER = ["amboja", "nusaenerga", "vitalis", "samudra"];

  function getCompany(id) {
    const key = String(id || "amboja").toLowerCase();
    return COMPANIES[key] || COMPANIES.amboja;
  }

  function listCompanies() {
    return COMPANY_ORDER.map((id) => COMPANIES[id]);
  }

  function getCompanyPages(id, roleLabel) {
    const cfg = getCompany(id);
    return buildCompanyPages(cfg, roleLabel);
  }

  function getAllRagChunks() {
    return COMPANY_ORDER.flatMap((id) => (COMPANIES[id].ragChunks || []).map((c) => ({ ...c, companyId: id })));
  }

  window.SIMETA_COMPANIES = {
    ORDER: COMPANY_ORDER,
    MAP: COMPANIES,
    BRAND_LOGOS,
    get: getCompany,
    list: listCompanies,
    getPages: getCompanyPages,
    getAllRagChunks
  };
})();
