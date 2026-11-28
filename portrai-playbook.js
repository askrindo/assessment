// ============================================================================
// SIMETA × PortrAI — Interactive Video Playbook
// & Multi-Company 10-Page Company Overview Booklet (BOD-3 & BOD-4)
// ============================================================================
(function () {
  const PLAYBOOK_BASE = "https://portrai-playbook.pages.dev/";

  const THUMB_VISUALS = {
    1: { c1: "#0f172a", c2: "#0369a1", accent: "#38bdf8", tag: "SETUP", icon: `<rect x="44" y="28" width="44" height="30" rx="5" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M58 66h16M66 58v8" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><circle cx="116" cy="36" r="10" fill="rgba(16,185,129,0.22)" stroke="#34d399" stroke-width="2.4"/><path d="M112 36l3 3 6-6" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    2: { c1: "#0c1428", c2: "#4338ca", accent: "#818cf8", tag: "TOUR", icon: `<rect x="34" y="24" width="92" height="52" rx="7" fill="none" stroke="#818cf8" stroke-width="2.6"/><line x1="56" y1="24" x2="56" y2="76" stroke="#818cf8" stroke-width="2.2"/><rect x="64" y="34" width="52" height="10" rx="3" fill="rgba(129,140,248,0.32)"/><rect x="64" y="50" width="32" height="16" rx="3" fill="rgba(56,189,248,0.26)"/><rect x="100" y="50" width="16" height="16" rx="3" fill="rgba(243,112,33,0.38)"/>` },
    3: { c1: "#0b192c", c2: "#0d9488", accent: "#2dd4bf", tag: "HOME", icon: `<path d="M52 50l28-22 28 22" fill="none" stroke="#2dd4bf" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 46v26h40V46" fill="none" stroke="#2dd4bf" stroke-width="2.8" stroke-linejoin="round"/><rect x="74" y="56" width="12" height="16" rx="2" fill="rgba(45,212,191,0.35)"/>` },
    4: { c1: "#13112b", c2: "#7c3aed", accent: "#c084fc", tag: "CHAT", icon: `<rect x="38" y="26" width="54" height="22" rx="8" fill="rgba(192,132,252,0.28)" stroke="#c084fc" stroke-width="2.2"/><rect x="68" y="54" width="54" height="22" rx="8" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="2.2"/>` },
    5: { c1: "#0b162a", c2: "#1d4ed8", accent: "#60a5fa", tag: "EMAIL", icon: `<rect x="42" y="28" width="76" height="46" rx="7" fill="rgba(96,165,250,0.16)" stroke="#60a5fa" stroke-width="2.8"/><path d="M44 32l36 24 36-24" fill="none" stroke="#60a5fa" stroke-width="2.8" stroke-linejoin="round"/>` },
    6: { c1: "#071e1a", c2: "#047857", accent: "#34d399", tag: "CALL", icon: `<circle cx="80" cy="50" r="22" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2.5"/><path d="M71 42c0 10 8 18 18 18l3-5-6-3-2 2c-3-1-6-4-7-7l2-2-3-6z" fill="#34d399"/>` },
    7: { c1: "#171426", c2: "#b45309", accent: "#fbbf24", tag: "DOCS", icon: `<path d="M58 24h30l14 14v38a4 4 0 0 1-4 4H58a4 4 0 0 1-4-4V28a4 4 0 0 1 4-4z" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.6"/><line x1="64" y1="48" x2="92" y2="48" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><line x1="64" y1="58" x2="86" y2="58" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><line x1="64" y1="68" x2="90" y2="68" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>` },
    8: { c1: "#1a1033", c2: "#9333ea", accent: "#e879f9", tag: "AI PRO", icon: `<path d="M80 24l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="rgba(232,121,249,0.28)" stroke="#e879f9" stroke-width="2.6" stroke-linejoin="round"/><circle cx="108" cy="30" r="4" fill="#38bdf8"/><circle cx="52" cy="68" r="3" fill="#fbbf24"/>` },
    9: { c1: "#250c15", c2: "#be123c", accent: "#fb7185", tag: "TIMER", icon: `<circle cx="80" cy="52" r="22" fill="rgba(251,113,133,0.18)" stroke="#fb7185" stroke-width="2.8"/><path d="M80 40v12l9 5" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="72" y1="24" x2="88" y2="24" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>` }
  };

  function makeThumbPoster(item) {
    const v = THUMB_VISUALS[item.id] || THUMB_VISUALS[1];
    const num = String(item.id).padStart(2, "0");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${v.c1}"/>
          <stop offset="100%" stop-color="${v.c2}"/>
        </linearGradient>
      </defs>
      <rect width="160" height="100" fill="url(#g)"/>
      <circle cx="145" cy="14" r="38" fill="${v.accent}" fill-opacity="0.14"/>
      <rect x="8" y="8" width="38" height="15" rx="7.5" fill="rgba(255,255,255,0.14)"/>
      <text x="27" y="18.5" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="8.5" font-weight="800">${num} · ${v.tag}</text>
      ${v.icon}
      <circle cx="24" cy="80" r="11" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.55)" stroke-width="1.4"/>
      <polygon points="21.5,75.5 29.5,80 21.5,84.5" fill="#ffffff"/>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const PLAYBOOK_SECTIONS = [
    {
      sectionTitle: "PERSIAPAN AWAL",
      items: [
        {
          id: 1,
          title: "Cek Perangkat & Panduan",
          duration: "1:23",
          videoUrl: PLAYBOOK_BASE + "videos/01-Compatibility.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-01.jpg",
          desc: "Pastikan mikrofon, speaker, dan aturan main siap sebelum mulai.",
          bullets: [
            "Pada tab Kompatibilitas, klik Periksa Perangkat untuk memastikan Camera, Microphone, dan Speaker berstatus Kompatibel.",
            "Gunakan tombol Test pada Microphone dan Speaker untuk menguji suara sebelum sesi dimulai.",
            "Buka tab Latar Belakang Perusahaan & Instruksi Umum, pahami konteks peran serta notasi waktu (20XX = Tahun ini, 20XX-1 = Tahun lalu).",
            "Centang 'Saya telah selesai membaca bagian ini' lalu klik tombol Mulai asesmen di kanan atas."
          ]
        }
      ]
    },
    {
      sectionTitle: "MENGENAL PLATFORM",
      items: [
        {
          id: 2,
          title: "Tur Platform Kerja",
          duration: "1:48",
          videoUrl: PLAYBOOK_BASE + "videos/02-Mengenal-Platform.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-02.jpg",
          desc: "Kenali tampilan utama dan fungsi setiap fitur di platform kerja Anda.",
          bullets: [
            "Sidebar kiri berisi navigasi utama: Beranda (Home), Chat, Email, Call (Panggilan Suara), Documents, serta tombol Info/Overview Perusahaan.",
            "Bar atas menampilkan indikator Proctoring aktif, sisa waktu asesmen, tombol AI Assistant (✨), dan tombol Selesaikan Assessment.",
            "Seluruh pekerjaan Anda pada Email, Chat, dan Documents tersimpan secara otomatis (auto-save)."
          ]
        },
        {
          id: 3,
          title: "Beranda",
          duration: "1:00",
          videoUrl: PLAYBOOK_BASE + "videos/04-Beranda.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-04.jpg",
          desc: "Baca arahan awal dan pantau ringkasan pesan baru yang masuk.",
          bullets: [
            "Bagian kiri menampilkan Message from the Executives yang berisi mandat utama dan konteks strategis peran Anda.",
            "Bagian kanan adalah Notification Center untuk memantau pesan baru pada Chats dan Emails.",
            "Klik tombol View chats atau View mails untuk langsung menuju pesan yang memerlukan tindak lanjut."
          ]
        }
      ]
    },
    {
      sectionTitle: "KOMUNIKASI TIM",
      items: [
        {
          id: 4,
          title: "Chat",
          duration: "1:18",
          videoUrl: PLAYBOOK_BASE + "videos/06-Chat.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-06.jpg",
          desc: "Kirim pesan dan berdiskusi dengan rekan kerja sesuai ruang obrolan (channel).",
          bullets: [
            "Pilih rekan kerja atau ruang obrolan (channel) di panel kiri untuk membaca pesan yang masuk.",
            "Perhatikan jabatan rekan kerja dan status Online, lalu sampaikan arahan atau keputusan yang solutif.",
            "Anda juga dapat langsung memulai panggilan suara dengan rekan kerja melalui tombol hijau Panggil di header obrolan."
          ]
        },
        {
          id: 5,
          title: "Email",
          duration: "1:13",
          videoUrl: PLAYBOOK_BASE + "videos/07-Email.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-07.jpg",
          desc: "Kelola pesan masuk, kirim balasan, hingga lampirkan dokumen.",
          bullets: [
            "Baca seluruh email masuk beserta lampiran dokumennya di daftar Inbox.",
            "Gunakan toolbar format teks (Bold, Italic, Underline, List) dan lampirkan dokumen kerja bila diperlukan.",
            "Draf balasan tersimpan otomatis di tab Draft. Pastikan klik tombol Send / Kirim Balasan Email agar email resmi terkirim."
          ]
        },
        {
          id: 6,
          title: "Panggilan Suara",
          duration: "1:12",
          videoUrl: PLAYBOOK_BASE + "videos/03-Panggilan-Suara.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-03.jpg",
          desc: "Ngobrol langsung lewat panggilan suara.",
          bullets: [
            "Saat panggilan berlangsung, mikrofon otomatis aktif saat giliran Anda berbicara dan transkrip terbentuk secara real-time di panel kanan.",
            "Ketika rekan kerja sedang berbicara, dengarkan konteks masalahnya; saat Anda selesai berbicara sejenak, transkrip otomatis tercatat.",
            "Klik End Call / Akhiri Telepon jika diskusi dan arahan lisan telah selesai."
          ]
        }
      ]
    },
    {
      sectionTitle: "DOKUMEN & REFERENSI",
      items: [
        {
          id: 7,
          title: "Dokumen",
          duration: "1:17",
          videoUrl: PLAYBOOK_BASE + "videos/08-Dokumen.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-08.jpg",
          desc: "Akses bahan kerja, lengkapi template, dan buat dokumen baru.",
          bullets: [
            "Gunakan fitur Search in Documents, bagian Recents, dan Folders untuk mempelajari data perusahaan serta laporan kasus.",
            "Buka editor dokumen kerja untuk menyusun Ringkasan Eksekutif, Analisa Data & Risiko, serta Rencana Aksi & Mitigasi.",
            "Setiap perubahan pada dokumen kerja otomatis tersimpan ke dalam sistem."
          ]
        },
        {
          id: 8,
          title: "AI Assistant",
          duration: "1:05",
          videoUrl: PLAYBOOK_BASE + "videos/09-AI-Assistant.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-09.jpg",
          desc: "Temukan informasi seputar asesmen dengan bantuan asisten AI.",
          bullets: [
            "Klik tombol ✨ Your AI Assistant di kanan atas untuk membuka panel asisten virtual.",
            "Tanyakan informasi seputar dokumen kasus, rasio, atau latar belakang perusahaan — jawaban dilengkapi sitasi sumber (source).",
            "Ingat: ✓ AI Assistant platform diperbolehkan, ✗ AI eksternal dilarang. Analisis dan keputusan akhir tetap Anda tentukan."
          ]
        }
      ]
    },
    {
      sectionTitle: "MENJELANG AKHIR",
      items: [
        {
          id: 9,
          title: "Pengingat 15 Menit Terakhir",
          duration: "0:21",
          videoUrl: PLAYBOOK_BASE + "videos/05-Pengingat-15-Menit.mp4",
          posterUrl: PLAYBOOK_BASE + "videos/poster-05.jpg",
          desc: "Kenali pengingat waktu yang muncul menjelang asesmen berakhir.",
          bullets: [
            "Menjelang 15 menit terakhir, hitung mundur 'Assessment berakhir dalam HH:MM:SS' akan tampil jelas di bar atas.",
            "Periksa kembali seluruh Email (pastikan sudah di-Send, bukan sekadar Draft), Chat, Call, dan Documents sebelum klik Selesaikan Assessment."
          ]
        }
      ]
    }
  ];

  const ALL_VIDEOS = PLAYBOOK_SECTIONS.flatMap((s) => s.items).map((v) => {
    v.posterUrl = makeThumbPoster(v);
    return v;
  });

  function loadWatchedState() {
    try {
      const raw = localStorage.getItem("simeta_portrai_playbook_watched");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveWatchedState(map) {
    try {
      localStorage.setItem("simeta_portrai_playbook_watched", JSON.stringify(map));
    } catch {}
  }

  // ==========================================================================
  // 1. RENDER INTERACTIVE PLAYBOOK (Exact Clone of https://portrai-playbook.pages.dev/)
  // ==========================================================================
  function renderPlaybookWidget(container, options = {}) {
    if (!container) return;
    let activeIdx = 0;
    const watchedMap = loadWatchedState();
    const progMap = {};

    function drawPlaybook() {
      const cur = ALL_VIDEOS[activeIdx];
      const doneCount = ALL_VIDEOS.filter((v) => watchedMap[v.id]).length;
      const pct = Math.round((doneCount / ALL_VIDEOS.length) * 100);

      container.innerHTML = `
        <div class="pb-clone-shell">
          <!-- Row 1: Top Bar -->
          <div class="pb-bar-top">
            <div class="pb-brand">
              <div class="pb-logo-mark">P</div>
              <span class="pb-logo-text">PortrAI</span>
              <span class="pb-logo-tag">Playbook Resmi</span>
            </div>
            <div class="pb-progress-wrap">
              <div class="pb-progress-bar" aria-hidden="true">
                <div class="pb-progress-fill" id="pbProgressFill" style="width:${pct}%;"></div>
              </div>
              <span class="pb-progress-label"><b id="pbProgressCount">${doneCount}</b> dari <b>${ALL_VIDEOS.length}</b> video selesai</span>
            </div>
          </div>

          <!-- Row 2: Intro Heading -->
          <div class="pb-intro">
            <div>
              <h1>Video panduan penggunaan platform asesmen</h1>
              <p>Tonton sembilan video singkat ini untuk mengenal alur dan fitur platform sebelum sesi dimulai. Seluruh konten di video hanyalah ilustrasi, bukan materi asesmen sebenarnya.</p>
            </div>
            ${
              options.onSwitchToOverview
                ? `<button type="button" class="pb-btn pb-btn-overview" id="pbBtnGoOverview">📖 Baca Profil Perusahaan (4 Kasus) →</button>`
                : ""
            }
          </div>

          <!-- Row 3: 2-Column Main Stage (16:9 Video Player + Right Playlist) -->
          <div class="pb-course">
            <div class="pb-player-col">
              <div class="pb-player">
                <video
                  id="pbVideoEl"
                  controls
                  controlslist="nodownload"
                  playsinline
                  preload="metadata"
                  poster="${cur.posterUrl}"
                  src="${cur.videoUrl}"
                ></video>
                <div class="pb-demo-pill">ⓘ Hanya ilustrasi — Bukan materi asesmen</div>
              </div>
              <div class="pb-takeaways">
                <div class="pb-takeaways-head">
                  <span class="pb-step-badge">Bagian ${cur.id} dari ${ALL_VIDEOS.length}</span>
                  <strong>Ringkasan Panduan: ${cur.title}</strong>
                  <button type="button" class="pb-mark-btn ${watchedMap[cur.id] ? "is-done" : ""}" id="pbBtnMarkDone">
                    ${watchedMap[cur.id] ? "✓ Sudah Ditonton" : "Tandai Selesai Ditonton"}
                  </button>
                </div>
                <ul class="pb-takeaways-list">
                  ${cur.bullets.map((b) => `<li>${b}</li>`).join("")}
                </ul>
              </div>
            </div>

            <aside class="pb-playlist" aria-label="Daftar video">
              <div class="pb-playlist-head">
                <h2>Daftar video</h2>
                <p>5 bagian · 9 video · ±11 menit</p>
              </div>
              <div class="pb-list" id="pbPlaylistScroll">
                ${PLAYBOOK_SECTIONS.map(
                  (sec) => `
                  <div class="pb-section">
                    <div class="pb-section-title">${sec.sectionTitle}</div>
                    ${sec.items
                      .map((item) => {
                        const isAct = item.id === cur.id;
                        const isDone = Boolean(watchedMap[item.id]);
                        const itemProg = isDone ? 100 : progMap[item.id] || 0;
                        return `
                          <button
                            type="button"
                            class="pb-item ${isAct ? "active" : ""} ${isDone ? "done" : ""}"
                            data-pb-vid="${item.id}"
                            aria-current="${isAct ? "true" : "false"}"
                          >
                            <div class="pb-thumb">
                              <img src="${item.posterUrl}" alt="${item.title}" loading="lazy" />
                              <span class="pb-dur">${item.duration}</span>
                              <div class="pb-thumb-bar" style="width:${itemProg}%;"></div>
                              ${
                                isDone
                                  ? `<div class="pb-check" aria-label="Selesai"><span class="pb-check-circle">✓</span></div>`
                                  : ""
                              }
                            </div>
                            <div class="pb-item-meta">
                              <div class="pb-item-num">Video ${item.id}</div>
                              <div class="pb-item-title">${item.title}</div>
                              <div class="pb-item-desc">${item.desc}</div>
                            </div>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                `
                ).join("")}
              </div>
            </aside>
          </div>

          <!-- Row 4: Bottom Navigation Bar -->
          <div class="pb-bar-bottom">
            <button type="button" class="pb-btn pb-btn-secondary" id="pbPrevBtn" ${activeIdx === 0 ? "disabled" : ""}>
              ‹ Sebelumnya
            </button>
            <div class="pb-now">
              <h2 id="pbNowTitle">${cur.title}</h2>
              <p id="pbNowDesc">${cur.desc}</p>
            </div>
            <button type="button" class="pb-btn pb-btn-primary" id="pbNextBtn" ${activeIdx === ALL_VIDEOS.length - 1 ? "disabled" : ""}>
              Berikutnya ›
            </button>
          </div>
        </div>
      `;

      const videoEl = container.querySelector("#pbVideoEl");
      if (videoEl) {
        videoEl.addEventListener("timeupdate", () => {
          if (videoEl.duration > 0) {
            const p = Math.min(100, Math.round((videoEl.currentTime / videoEl.duration) * 100));
            progMap[cur.id] = p;
            if (p >= 85 && !watchedMap[cur.id]) {
              watchedMap[cur.id] = true;
              saveWatchedState(watchedMap);
            }
          }
        });
        videoEl.addEventListener("ended", () => {
          watchedMap[cur.id] = true;
          progMap[cur.id] = 100;
          saveWatchedState(watchedMap);
          if (activeIdx < ALL_VIDEOS.length - 1) {
            activeIdx++;
          }
          drawPlaybook();
        });
      }

      const btnMark = container.querySelector("#pbBtnMarkDone");
      if (btnMark) {
        btnMark.addEventListener("click", () => {
          watchedMap[cur.id] = !watchedMap[cur.id];
          saveWatchedState(watchedMap);
          drawPlaybook();
        });
      }

      container.querySelectorAll("[data-pb-vid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-pb-vid"));
          const foundIdx = ALL_VIDEOS.findIndex((v) => v.id === id);
          if (foundIdx >= 0) {
            activeIdx = foundIdx;
            drawPlaybook();
            const v = container.querySelector("#pbVideoEl");
            if (v) {
              const p = v.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            }
          }
        });
      });

      const prevBtn = container.querySelector("#pbPrevBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (activeIdx > 0) {
            activeIdx--;
            drawPlaybook();
          }
        });
      }

      const nextBtn = container.querySelector("#pbNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          watchedMap[cur.id] = true;
          saveWatchedState(watchedMap);
          if (activeIdx < ALL_VIDEOS.length - 1) {
            activeIdx++;
            drawPlaybook();
          }
        });
      }

      const goOv = container.querySelector("#pbBtnGoOverview");
      if (goOv && typeof options.onSwitchToOverview === "function") {
        goOv.addEventListener("click", options.onSwitchToOverview);
      }
    }

    drawPlaybook();
  }

  // ==========================================================================
  // 2. MULTI-COMPANY 10-PAGE COMPANY OVERVIEW BOOKLET (BOD-3 & BOD-4)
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
              <span class="ov-badge-ddi">DOKUMEN PRA-ASESMEN • ${co.sector.toUpperCase()}</span>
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
  // 3. FLOATING / MODAL DRAWER LAUNCHER (BOD-3 & BOD-4 ONLY!)
  // ==========================================================================
  function openPlaybookOrOverviewModal(initialTab = "playbook", roleLabel = "", companyId = "amboja") {
    try {
      const sess = JSON.parse(localStorage.getItem("askrindo_session_v1") || "null");
      if (sess && sess.role !== "admin" && !sess.allow_all_grades && sess.grade === "BOD-5") {
        if (window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
          window.SimetaDialog.alert({
            variant: "info",
            icon: "info",
            badge: "KHUSUS BOD-3 & BOD-4",
            title: "Playbook & Profil Perusahaan Khusus BOD-3 / BOD-4",
            message: "Modul Video Playbook Virtual Office dan studi kasus perusahaan simulasi (AMBOJA, NUSAENERGA, VITALIS MEDIKA, SAMUDRA LOGISTIK) hanya digunakan pada asesmen level BOD-3 dan BOD-4. Untuk level BOD-5, silakan gunakan rangkaian 6 tes Virtual Assessment BOD-5."
          });
        }
        return;
      }
    } catch {}
    const existing = document.getElementById("simetaPlaybookOverlay");
    if (existing) existing.remove();

    let activeTab = initialTab; // "playbook" | "overview"
    const overlay = document.createElement("div");
    overlay.id = "simetaPlaybookOverlay";
    overlay.className = "pb-modal-overlay";

    function renderModalShell() {
      const totalCompanies = Math.max(1, getCompanyList().length);
      overlay.innerHTML = `
        <div class="pb-modal-dialog">
          <div class="pb-modal-top-tabs">
            <div class="pb-modal-tab-group">
              <button type="button" class="pb-modal-tab ${activeTab === "playbook" ? "active" : ""}" data-pb-modal-tab="playbook">
                🎬 Video Panduan Platform (9 Video Playbook)
              </button>
              <button type="button" class="pb-modal-tab ${activeTab === "overview" ? "active" : ""}" data-pb-modal-tab="overview">
                📖 Profil Perusahaan Simulasi (${totalCompanies} Perusahaan • 10 Hal)
              </button>
            </div>
            <button type="button" class="pb-modal-close" id="pbModalCloseBtn">✕ Tutup</button>
          </div>
          <div class="pb-modal-content" id="pbModalBody"></div>
        </div>
      `;

      const body = overlay.querySelector("#pbModalBody");
      if (activeTab === "playbook") {
        renderPlaybookWidget(body, {
          onSwitchToOverview: () => {
            activeTab = "overview";
            renderModalShell();
          }
        });
      } else {
        renderCompanyOverviewWidget(body, {
          companyId: companyId || "amboja",
          roleLabel,
          defaultViewAll: false
        });
      }

      overlay.querySelectorAll("[data-pb-modal-tab]").forEach((b) => {
        b.addEventListener("click", () => {
          activeTab = b.getAttribute("data-pb-modal-tab");
          renderModalShell();
        });
      });

      const closeBtn = overlay.querySelector("#pbModalCloseBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => overlay.remove());
      }
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);
    renderModalShell();
  }

  window.PortraiPlaybook = {
    SECTIONS: PLAYBOOK_SECTIONS,
    ALL_VIDEOS,
    renderPlaybookWidget,
    renderCompanyOverviewWidget,
    openModal: openPlaybookOrOverviewModal
  };
})();
