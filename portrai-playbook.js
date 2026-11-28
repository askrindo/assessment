// ============================================================================
// SIMETA × PortrAI — Interactive Video Playbook (Clone of portrai-playbook.pages.dev)
// & 10-Page Company Overview Booklet (AMBOJA — SIMETA Assessment Center)
// ============================================================================
(function () {
  const PLAYBOOK_BASE = "https://portrai-playbook.pages.dev/";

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

  const ALL_VIDEOS = PLAYBOOK_SECTIONS.flatMap((s) => s.items);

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
                ? `<button type="button" class="pb-btn pb-btn-overview" id="pbBtnGoOverview">📖 Baca Latar Belakang Perusahaan (AMBOJA) →</button>`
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
  // 2. 10-PAGE COMPANY OVERVIEW BOOKLET (AMBOJA — Exact PDF Clone + Asuransi Kredit)
  // ==========================================================================
  function getAmbojaPages(roleLabel) {
    const activeRole = roleLabel || "GM of Earth Manufacturing";
    return [
      // PAGE 1: COVER
      {
        pageNum: 1,
        shortTitle: "Sampul — AMBOJA",
        html: `
          <div class="ov-page ov-page-cover">
            <div class="ov-cover-top">SIMETA — Simulasi Assessment Terpadu</div>
            <div class="ov-cover-center">
              <div class="ov-amboja-logo">
                <svg viewBox="0 0 120 100" width="96" height="80">
                  <path d="M60 10 L95 85 L74 85 L60 52 L46 85 L25 85 Z" fill="#18a999"/>
                  <path d="M25 85 C40 55, 65 48, 86 65 L95 85 L74 85 C62 68, 45 68, 25 85 Z" fill="#b2dfdb"/>
                  <path d="M55 40 C68 42, 82 55, 95 85 L74 85 C66 64, 58 55, 48 52 Z" fill="#6b8e23"/>
                </svg>
              </div>
              <div class="ov-cover-brand">A M B O J A</div>
              <div class="ov-cover-sub">L A T A R &nbsp; B E L A K A N G</div>
            </div>
            <div class="ov-cover-visual">
              <div class="ov-cover-grid-overlay"></div>
              <div class="ov-cover-disclaimer">
                Seluruh karakter, nama organisasi serta kejadian yang digambarkan dalam simulasi ini adalah fiktif.
                Semua kemiripan terhadap individu, organisasi, atau kejadian nyata adalah suatu kebetulan belaka.
              </div>
            </div>
          </div>
        `
      },
      // PAGE 2: TENTANG PERUSAHAAN, VISI, MISI, NILAI
      {
        pageNum: 2,
        shortTitle: "Tentang, Visi, Misi & Nilai",
        html: `
          <div class="ov-page">
            <div class="ov-page-head">
              <div>
                <h2 class="ov-h2">TENTANG<br/>PERUSAHAAN</h2>
              </div>
              <div class="ov-mini-logo">
                <svg viewBox="0 0 120 100" width="54" height="45">
                  <path d="M60 10 L95 85 L74 85 L60 52 L46 85 L25 85 Z" fill="#00796b"/>
                  <path d="M25 85 C40 55, 65 48, 86 65 L95 85 L74 85 C62 68, 45 68, 25 85 Z" fill="#80cbc4"/>
                  <path d="M55 40 C68 42, 82 55, 95 85 L74 85 C66 64, 58 55, 48 52 Z" fill="#558b2f"/>
                </svg>
              </div>
            </div>

            <p class="ov-p">
              <strong style="color:#00796b;">AMBOJA</strong> yang didirikan tahun <strong>20XX-30</strong>, merupakan perusahaan teknologi pangan
              terintegrasi yang beroperasi dari hulu hingga hilir, baik di Bumi maupun di Stasiun Ruang Angkasa.
              AMBOJA memiliki lima lini utama dalam rantai produksinya:
            </p>
            <ul class="ov-bullet-list">
              <li>Agrikultur di Bumi</li>
              <li>Pengolahan Makanan di Bumi</li>
              <li>Pengelolaan Limbah di Bumi</li>
              <li>Agrikultur di Ruang Angkasa</li>
              <li>Pengolahan Makanan di Ruang Angkasa</li>
            </ul>
            <p class="ov-p">
              Amboja memiliki pendekatan yang canggih dan berkelanjutan, beroperasi penuh dalam industri teknologi pangan dari hulu hingga hilir.
              Kantor pusat Amboja terletak di <strong>Tapunesia</strong>, sebuah negara republik berdaulat sejak tahun 1975. Produk agrikultur Amboja
              mengakar pada warisan pertanian Tapunesia, sebuah hal yang menjadi kebanggaan Amboja.
            </p>

            <div class="ov-vmn-grid">
              <div class="ov-vmn-row">
                <div class="ov-vmn-label teal">VISI</div>
                <div class="ov-vmn-body">
                  Menciptakan masa depan di mana teknologi canggih, praktik berkelanjutan, dan inovasi bersatu untuk merevolusi sistem pangan global.
                  Amboja berkomitmen untuk memastikan bahwa setiap orang memiliki akses untuk mendapatkan makanan berkualitas tinggi yang bergizi,
                  sambil tetap menjaga kelestarian lingkungan dan menjamin kesejahteraan generasi mendatang.
                </div>
              </div>
              <div class="ov-vmn-row">
                <div class="ov-vmn-label olive">MISI</div>
                <div class="ov-vmn-body">
                  <p><strong>Pionir Pertanian Berkelanjutan:</strong> Merevolusi pertanian melalui praktik berkelanjutan dan teknologi canggih.</p>
                  <p><strong>Transformasi Pengolahan Makanan:</strong> Inovasi teknik pengolahan makanan yang menjaga integritas gizi dan mengurangi limbah.</p>
                  <p><strong>Mendorong Inovasi dan Penelitian:</strong> Mendorong inovasi dan penelitian terus menerus untuk meningkatkan ketahanan tanaman dan optimasi sumber daya.</p>
                </div>
              </div>
              <div class="ov-vmn-row">
                <div class="ov-vmn-label teal">NILAI</div>
                <div class="ov-vmn-body">
                  <p><strong>Inovasi</strong> — Mendorong solusi terobosan melalui teknologi dan ilmu pengetahuan.</p>
                  <p><strong>Keberlanjutan</strong> — Mengurangi dampak lingkungan dan mendukung sistem pangan yang bisa bertahan dalam jangka panjang.</p>
                  <p><strong>Kualitas</strong> — Memastikan standar tertinggi dalam semua aspek operasi.</p>
                  <p><strong>Kesejahteraan</strong> — Memberikan prioritas kepada produk yang berkontribusi pada kesehatan dan vitalitas secara menyeluruh.</p>
                  <p><strong>Pertumbuhan</strong> — Memfasilitasi pembelajaran dan memberdayakan individu untuk membuat pilihan yang informatif serta mempromosikan keberlanjutan.</p>
                </div>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 3: RINCIAN KUNCI, PEMEGANG SAHAM, PROSES BISNIS
      {
        pageNum: 3,
        shortTitle: "Rincian Kunci & Proses Bisnis",
        html: `
          <div class="ov-page">
            <div style="display:flex;justify-content:flex-end;margin-bottom:16px;">
              <span class="ov-section-ribbon">RINCIAN KUNCI</span>
            </div>

            <table class="ov-kv-table">
              <tbody>
                <tr><td>Jumlah Karyawan Total</td><td>:</td><td><strong>±2200 karyawan</strong></td></tr>
                <tr><td>Badan Usaha</td><td>:</td><td><strong>Swasta</strong></td></tr>
                <tr><td>Tahun Pendirian</td><td>:</td><td><strong>20XX-30</strong></td></tr>
                <tr><td>Industri Utama</td><td>:</td><td><strong>Teknologi Pangan</strong></td></tr>
                <tr><td>Model Bisnis</td><td>:</td><td><strong>Bisnis ke Bisnis (B2B)</strong></td></tr>
                <tr><td>Pemegang Saham</td><td>:</td><td>Lihat tabel komposisi di bawah</td></tr>
              </tbody>
            </table>

            <div class="ov-shareholder-card">
              <div class="ov-shareholder-head">
                Komposisi Pemegang Saham dalam Perusahaan<br/>pada tanggal 31 Desember 20XX-1
              </div>
              <table class="ov-shareholder-table">
                <tbody>
                  <tr>
                    <td><strong>Amboja Holding</strong></td>
                    <td class="pct">86%</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Ventura Nararla</strong>
                      <div class="sub"><em>Ventura Nararla adalah perusahaan investor global yang didirikan oleh Eleanor Wood</em></div>
                    </td>
                    <td class="pct">6%</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>SpaceY</strong>
                      <div class="sub"><em>Perusahaan penerbangan ruang angkasa</em></div>
                    </td>
                    <td class="pct">5%</td>
                  </tr>
                  <tr>
                    <td><strong>Publik</strong></td>
                    <td class="pct">3%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style="margin-top:24px;margin-bottom:12px;">
              <span class="ov-section-ribbon">PROSES BISNIS</span>
            </div>
            <p class="ov-p">
              Amboja utamanya berfokus pada <em>Business-to-Business</em> (B2B), memasok produk ke mitra dimana para konsumen dapat membeli produk yang tersedia.
            </p>

            <div class="ov-b2b-flow">
              <div class="ov-b2b-node">
                <div class="ov-b2b-icon">🏭</div>
                <h4>Produksi</h4>
                <ul>
                  <li>Agrikultur Bumi</li>
                  <li>Pengolahan Makanan Bumi</li>
                  <li>Pengelolaan Limbah Bumi</li>
                  <li>Agrikultur Ruang Angkasa</li>
                  <li>Pengolahan Makanan Ruang Angkasa</li>
                </ul>
              </div>
              <div class="ov-b2b-arrow">
                <span>Pasokan B2B Hulu ke Hilir</span>
                <div class="arrow-line">➔</div>
              </div>
              <div class="ov-b2b-node">
                <div class="ov-b2b-icon">🏬</div>
                <h4>Mitra Bisnis</h4>
                <ul>
                  <li>Toko Bahan Pangan (Supermarket, Retail, OzMart, Tashop)</li>
                  <li>Penyedia Wisata Ruang Angkasa (BlueOri, Stasiun Antariksa)</li>
                </ul>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 4: MILESTONE
      {
        pageNum: 4,
        shortTitle: "Milestone Perusahaan (20XX-30 s/d 20XX-1)",
        html: `
          <div class="ov-page">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
              <div>
                <div style="font-size:12px;font-weight:700;color:#00796b;letter-spacing:0.8px;">JEJAK PERTUMBUHAN</div>
                <h2 class="ov-h2" style="margin:0;">MILESTONE AMBOJA</h2>
              </div>
              <span class="ov-section-ribbon">MILESTONE</span>
            </div>

            <!-- Visual SVG Growth Curve -->
            <div class="ov-milestone-chart">
              <svg viewBox="0 0 780 140" width="100%" height="130" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="ovCurveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#00796b" stop-opacity="0.28"/>
                    <stop offset="100%" stop-color="#00796b" stop-opacity="0.0"/>
                  </linearGradient>
                </defs>
                <path d="M 20 120 Q 110 45, 220 55 T 430 62 T 620 35 L 750 18 L 750 130 L 20 130 Z" fill="url(#ovCurveGrad)"/>
                <path d="M 20 120 Q 110 45, 220 55 T 430 62 T 620 35 L 750 18" fill="none" stroke="#00796b" stroke-width="5" stroke-linecap="round"/>
                <circle cx="45" cy="100" r="6" fill="#004d40"/>
                <circle cx="195" cy="54" r="6" fill="#004d40"/>
                <circle cx="330" cy="60" r="6" fill="#004d40"/>
                <circle cx="470" cy="58" r="6" fill="#004d40"/>
                <circle cx="615" cy="36" r="6" fill="#004d40"/>
                <circle cx="745" cy="19" r="7" fill="#F37021"/>
              </svg>
            </div>

            <div class="ov-milestone-grid">
              <div class="ov-ms-card">
                <div class="ov-ms-year">20XX-30</div>
                <ul>
                  <li><strong>AMBOJA didirikan</strong> sebagai Perusahaan Agrikultur, dengan memperkenalkan <em>Resource-Efficient Crop</em>.</li>
                  <li>Pengembangan Produk: <em>Cultured Meat and Lab-Grown Salmon</em>.</li>
                </ul>
              </div>
              <div class="ov-ms-card">
                <div class="ov-ms-year">20XX-20</div>
                <ul>
                  <li>AMBOJA membangun <strong>PT. AmE FP</strong> dengan produk: <em>Innovative and Futuristic Meal Replacement Bar</em>. Laba mencapai rekor tertinggi satu dekade.</li>
                  <li>Resesi ekonomi Tapunesia akibat pandemi global (inflasi 120%). AMBOJA berhasil bertahan dengan strategi keberlanjutannya.</li>
                  <li>Menjalin kemitraan dengan <strong>OzMart</strong> dan <strong>Tashop</strong> untuk ekspansi ke Eropa dan Amerika.</li>
                </ul>
              </div>
              <div class="ov-ms-card">
                <div class="ov-ms-year">20XX-16</div>
                <ul>
                  <li><strong>SpaceY</strong> menginvestasikan sahamnya (5%) dan bermitra dengan AMBOJA.</li>
                  <li><strong>Ventura Nararla</strong> berinvestasi (6%) di AMBOJA.</li>
                  <li><em>Konteks Pasar:</em> Industri pariwisata antariksa melesat setelah <strong>BlueOri</strong> menawarkan paket wisata bulan &amp; Stasiun Antariksa.</li>
                </ul>
              </div>
              <div class="ov-ms-card">
                <div class="ov-ms-year">20XX-13</div>
                <ul>
                  <li>AMBOJA memasuki operasi agrikultur ruang angkasa dengan membangun <strong>PT. AmS AG</strong> (produk: <em>Space-Grown Fresh Fruits and Vegetables</em>).</li>
                  <li>AMBOJA meresmikan penjualan sahamnya (IPO) di <strong>Bursa Efek Tapunesia</strong>.</li>
                </ul>
              </div>
              <div class="ov-ms-card">
                <div class="ov-ms-year">20XX-10</div>
                <ul>
                  <li>AMBOJA memperkenalkan <strong>PT. AmE WM</strong> (Waste Management), menjadikan proses bisnis terintegrasi penuh dari hulu ke hilir.</li>
                  <li>Ekspansi membangun <strong>PT. AmS FP</strong> dengan produk <em>Ready-to-Eat Space Meals</em> seiring tumbuhnya wisata ruang angkasa global.</li>
                </ul>
              </div>
              <div class="ov-ms-card highlight">
                <div class="ov-ms-year">20XX-1</div>
                <ul>
                  <li>Meningkatnya permintaan produk-produk AMBOJA di ruang angkasa diikuti dengan <strong>meningkatnya penjualan AMBOJA hingga 23% dalam 5 tahun terakhir</strong>.</li>
                </ul>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 5: STRUKTUR ORGANISASI KORPORAT
      {
        pageNum: 5,
        shortTitle: "Struktur Organisasi Korporat",
        html: `
          <div class="ov-page">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
              <div class="ov-org-top-pill">
                <div class="role">PRESIDENT DIRECTOR</div>
                <div class="name">Arya Prajida</div>
              </div>
              <h2 class="ov-h2" style="margin:0;text-align:right;">STRUKTUR<br/>ORGANISASI</h2>
            </div>

            <div class="ov-org-directors">
              <div class="ov-org-dir-block">
                <div class="ov-org-box dir">
                  <div class="r">Director of Finance</div>
                  <div class="n">Fian Darwi</div>
                </div>
                <div class="ov-org-desc">Mengarahkan strategi keuangan perusahaan, termasuk pengelolaan anggaran, arus kas, pelaporan, dan kepatuhan untuk mendukung efisiensi dan pertumbuhan bisnis.</div>
              </div>

              <div class="ov-org-dir-block">
                <div class="ov-org-box dir">
                  <div class="r">Director of Technology</div>
                  <div class="n">Hayna Rifa</div>
                </div>
                <div class="ov-org-desc">Mengarahkan strategi dan implementasi teknologi untuk mendukung efisiensi operasional, inovasi, dan pertumbuhan bisnis secara berkelanjutan.</div>
                <div class="ov-org-subgrid-3">
                  <div class="ov-org-box vp">
                    <div class="r">VP of Technology Strategy &amp; Innovation</div>
                    <div class="n">Baskara Triyana</div>
                    <div class="ov-org-leaf">• <strong>GM of Process &amp; Technology Dev:</strong> Pram Suryana</div>
                  </div>
                  <div class="ov-org-box vp">
                    <div class="r">VP of Operation Technology</div>
                    <div class="n">Vela Norr</div>
                  </div>
                  <div class="ov-org-box vp">
                    <div class="r">VP of Information Technology</div>
                    <div class="n">Talin Mahendra</div>
                  </div>
                </div>
              </div>

              <div class="ov-org-dir-block">
                <div class="ov-org-box dir">
                  <div class="r">Director of Support</div>
                  <div class="n">Riani Haris</div>
                </div>
                <div class="ov-org-desc">Mengarahkan fungsi pendukung perusahaan, termasuk pengelolaan SDM dan kepatuhan hukum, untuk memastikan stabilitas operasional dan keberlanjutan bisnis.</div>
                <div class="ov-org-subgrid-2">
                  <div class="ov-org-box vp">
                    <div class="r">VP of Human Resource</div>
                    <div class="n">Mia Avira</div>
                    <div class="ov-org-leaf">• <strong>GM of HR Operations:</strong> Mira Solen</div>
                    <div class="ov-org-leaf">• <strong>GM of Recruitment &amp; Dev:</strong> Risa Dewanti</div>
                  </div>
                  <div class="ov-org-box vp">
                    <div class="r">VP of Legal &amp; Compliance</div>
                    <div class="n">Prita Una</div>
                    <div class="ov-org-leaf">• <strong>GM of Legal Affairs:</strong> Arga Wening</div>
                    <div class="ov-org-leaf">• <strong>GM of Compliance &amp; Regulatory:</strong> Nira Kess</div>
                  </div>
                </div>
              </div>

              <div class="ov-org-dir-block">
                <div class="ov-org-box dir">
                  <div class="r">Director of Operation</div>
                  <div class="n">Rayden Myles</div>
                </div>
                <div class="ov-org-desc">Memimpin dan mengawasi keseluruhan operasional termasuk membuat perencanaan dan pengembangan strategi.</div>
                <div class="ov-org-subgrid-2">
                  <div class="ov-org-box vp">
                    <div class="r">VP of Solution</div>
                    <div class="n">Nova Xian</div>
                    <div class="ov-org-mini-note">Mengelola efektivitas &amp; efisiensi produksi dan pengembangan produk</div>
                    <div class="ov-org-avp">
                      <strong>AVP of Research &amp; Development</strong> — Leo Daria
                      <div class="ov-org-leaf">• GM of Product Innovation: Sena Wicaksana</div>
                    </div>
                    <div class="ov-org-avp">
                      <strong>AVP of Space Operation</strong> — Micah Elara
                      <div class="ov-org-leaf">• GM of Space Manufacturing: Ken Raras</div>
                    </div>
                    <div class="ov-org-avp">
                      <strong>AVP of Earth Operation</strong> — Ezra Kael
                      <div class="ov-org-leaf you">★ <strong>GM of Earth Manufacturing: ANDA (${activeRole})</strong></div>
                    </div>
                  </div>

                  <div class="ov-org-box vp">
                    <div class="r">VP of Commercial</div>
                    <div class="n">Damar Wisesa</div>
                    <div class="ov-org-mini-note">Mengelola dan memastikan pelaksanaan keseluruhan komersial perusahaan</div>
                    <div class="ov-org-avp">
                      <strong>AVP of Business Development</strong> — Vela Adrien
                      <div class="ov-org-leaf">• GM of Business Development: Joshua Graina</div>
                    </div>
                    <div class="ov-org-avp">
                      <strong>AVP of Marketing</strong> — Rhea Lioré
                      <div class="ov-org-leaf">• GM of Marketing: Neo Lunama</div>
                    </div>
                    <div class="ov-org-avp">
                      <strong>AVP of Sales &amp; Partnership</strong> — Juno Amaris
                      <div class="ov-org-leaf">• GM of Customer Service: Aria Meline</div>
                    </div>
                    <div class="ov-org-avp">
                      <strong>AVP of Corporate Affair</strong> — Isla Astrid
                      <div class="ov-org-leaf">• GM of Corporate Affair: Conrad Novalo</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 6: STRUKTUR ORGANISASI UNIT KERJA (EARTH OPERATION)
      {
        pageNum: 6,
        shortTitle: "Struktur Unit Kerja Anda (Earth Operation)",
        html: `
          <div class="ov-page">
            <h3 style="color:#004d40;font-size:16px;margin-bottom:12px;">STRUKTUR ORGANISASI DIVISI — EARTH OPERATION</h3>

            <div class="ov-unit-tree">
              <div class="ov-unit-top">
                <div class="ov-unit-pill-gray">
                  <div class="r">AVP of Earth Operation</div>
                  <div class="n">Ezra Kael</div>
                </div>
                <div class="ov-unit-desc">
                  Mengawasi dan memastikan efisiensi, efektivitas, produktivitas, dan profitabilitas kegiatan operasional,
                  serta memonitor kinerja dan menjamin kelancaran koordinasi antar lini produksi dan fungsi terkait.
                </div>
              </div>

              <div class="ov-unit-branches">
                <div class="ov-unit-row">
                  <div class="ov-unit-pill-tan">
                    <div class="r">Manager of General Affairs</div>
                    <div class="n">Alfa Royce</div>
                  </div>
                  <div class="ov-unit-desc">Mengelola urusan umum operasional Bumi, mencakup fasilitas, keamanan, dan administrasi untuk mendukung lingkungan kerja yang efisien dan nyaman.</div>
                </div>

                <div class="ov-unit-row">
                  <div class="ov-unit-pill-tan">
                    <div class="r">Manager of Procurement &amp; IT</div>
                    <div class="n">Orin Waraningrum</div>
                  </div>
                  <div class="ov-unit-desc">Mengelola infrastruktur IT untuk mendukung operasional Bumi, serta melakukan koordinasi dan pelaporan pada Director of Technology.</div>
                </div>

                <div class="ov-unit-row">
                  <div class="ov-unit-pill-tan">
                    <div class="r">Manager of Health, Safety, and Environment</div>
                    <div class="n">Riven Odessa</div>
                  </div>
                  <div class="ov-unit-desc">Mengelola kebijakan dan implementasi K3L untuk memastikan kepatuhan, mitigasi risiko, dan terciptanya budaya kerja yang aman.</div>
                </div>

                <div class="ov-unit-row you-row">
                  <div class="ov-unit-pill-you">
                    <div class="r">GM of Earth Manufacturing</div>
                    <div class="n">ANDA</div>
                  </div>
                  <div class="ov-unit-desc"><strong>Peran Anda:</strong> Mengelola produktivitas dan profitabilitas operasional agrikultur, pengelolaan makanan, dan pengolahan limbah hingga proses distribusi.</div>
                </div>

                <!-- Direct Reports under ANDA -->
                <div class="ov-unit-subbranches">
                  <div class="ov-sub-card">
                    <div class="ov-sub-head">
                      <strong>Production Manager of Agriculture</strong> — Leo Daria
                    </div>
                    <p class="ov-sub-p">Mengelola seluruh proses produksi pertanian, memastikan hasil yang optimal, efisien, dan sesuai standar kualitas serta keberlanjutan.</p>
                    <ul class="ov-leads-list">
                      <li><strong>Agriculture Production Lead:</strong> Kai Armand <em>(Mengelola seluruh proses produksi produk agrikultur harian)</em></li>
                      <li><strong>Agriculture Quality Assurance Lead:</strong> Naya Celeste <em>(Memastikan standar kualitas dan keamanan pangan terpenuhi)</em></li>
                      <li><strong>Agriculture Maintenance &amp; Engineering Lead:</strong> Idris Soleil <em>(Mengelola mesin produksi berfungsi optimal serta pemeliharaan rutin)</em></li>
                    </ul>
                  </div>

                  <div class="ov-sub-card">
                    <div class="ov-sub-head">
                      <strong>Production Manager of Food Processing</strong> — Nero Atlas
                    </div>
                    <ul class="ov-leads-list">
                      <li><strong>Food Production Lead:</strong> Keon Elias</li>
                      <li><strong>Food Production Quality Assurance Lead:</strong> Wira Satmaka</li>
                      <li><strong>Food Production Maintenance &amp; Engineering Lead:</strong> Kaela Rue</li>
                    </ul>
                  </div>

                  <div class="ov-sub-card">
                    <div class="ov-sub-head">
                      <strong>Production Manager of Waste Management</strong> — Mella Alexa
                    </div>
                    <ul class="ov-leads-list">
                      <li><strong>Waste Management Production Lead:</strong> Litha Elwina</li>
                      <li><strong>Waste Management Quality Assurance Lead:</strong> Alina Sage</li>
                      <li><strong>Waste Management Maintenance &amp; Engineering Lead:</strong> Rara Melati</li>
                    </ul>
                  </div>

                  <div class="ov-sub-card">
                    <div class="ov-sub-head">
                      <strong>Manager of Logistic and Distribution</strong> — Ianita Andiya
                    </div>
                    <p class="ov-sub-p">Mengelola perencanaan, pelaksanaan, dan pengawasan logistik serta distribusi untuk memastikan kelancaran pengiriman produk.</p>
                    <ul class="ov-leads-list">
                      <li><strong>Warehouse Lead:</strong> Nira Maelis <em>(Mengelola operasional gudang; memastikan ketersediaan dan penataan barang)</em></li>
                      <li><strong>Distribution Lead:</strong> Ronan Vail <em>(Mengelola proses distribusi produk secara tepat waktu dan efisien serta pemeliharaan armada)</em></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 7: PRODUK
      {
        pageNum: 7,
        shortTitle: "Katalog Produk Utama",
        html: `
          <div class="ov-page">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <span style="font-size:13px;font-weight:800;color:#00796b;letter-spacing:0.6px;">PORTOFOLIO INOVASI</span>
              <h2 class="ov-h2" style="margin:0;">PRODUK</h2>
            </div>

            <div class="ov-prod-cat">AGRIKULTUR</div>
            <div class="ov-prod-list">
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🫑</div>
                <div>
                  <h4>Space-Grown Fresh Fruits and Vegetables</h4>
                  <p>Gandum, paprika, brokoli, apel, jeruk, dan jambu, yang ditanam di fasilitas agrikultur dalam Stasiun Ruang Angkasa. Memiliki cita rasa, kualitas, dan nilai gizi optimal.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🥔</div>
                <div>
                  <h4>Resource-Efficient Crop</h4>
                  <p>Melalui metode budidaya yang unik, seluruh bagian tanaman kentang dan jagung, termasuk akar, tunas dan daunnya dapat dikonsumsi.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🥩</div>
                <div>
                  <h4>Cultured Meat and Lab-Grown Salmon</h4>
                  <p>Daging dan salmon buatan yang lezat, berkelanjutan, dan <em>cruelty-free</em> dibudidayakan melalui teknik pertanian berbasis sel yang inovatif.</p>
                </div>
              </div>
            </div>

            <div class="ov-prod-cat">PENGOLAHAN MAKANAN</div>
            <div class="ov-prod-list">
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🍱</div>
                <div>
                  <h4>Ready-to-Eat Space Meals</h4>
                  <p>Dirancang untuk astronaut dan wisatawan ruang angkasa: makanan siap saji, bergizi tinggi, cita rasa yang lezat, tanpa membutuhkan persiapan tambahan.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🍫</div>
                <div>
                  <h4>Nutrition Meal-Replacement Bar</h4>
                  <p>Produk makanan pengganti yang menggabungkan teknologi mutakhir dengan formulasi gizi canggih. Memenuhi kebutuhan nutrisi penting tanpa mengorbankan kualitas atau rasa.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">💧</div>
                <div>
                  <h4>Edible Water Drops</h4>
                  <p>Air mineral dalam bentuk tetesan yang langsung bisa ditelan. Satu tetesan setara dengan 1 liter air, memberikan kenyamanan dan efisiensi dalam memenuhi kebutuhan hidrasi sehari-hari.</p>
                </div>
              </div>
            </div>

            <div class="ov-prod-cat">PENGELOLAAN LIMBAH</div>
            <div class="ov-prod-list">
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🌱</div>
                <div>
                  <h4>Innovative Fertilizer</h4>
                  <p>Pupuk berkualitas tinggi dihasilkan melalui pengolahan limbah organik Amboja. Digunakan secara luas dalam pertanian Amboja dan juga tersedia untuk komersial.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">📦</div>
                <div>
                  <h4>Smart Packaging</h4>
                  <p>Kemasan yang terbuat dari bahan limbah organik, dapat secara alami terurai seiring dengan waktu tanpa meninggalkan residu berbahaya.</p>
                </div>
              </div>
              <div class="ov-prod-item">
                <div class="ov-prod-thumb">🧬</div>
                <div>
                  <h4>Nanotechnology Waste Converters</h4>
                  <p>Nanobot memecah bahan limbah pada tingkat molekuler, mengubah limbah menjadi sumber daya yang dapat digunakan kembali atau bahkan menjadi energi baru.</p>
                </div>
              </div>
            </div>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 8: LINI BISNIS (AGRIKULTUR & PENGOLAHAN MAKANAN)
      {
        pageNum: 8,
        shortTitle: "Lini Bisnis & Fasilitas Produksi",
        html: `
          <div class="ov-page">
            <h2 class="ov-h2" style="margin-bottom:12px;">LINI BISNIS</h2>

            <div class="ov-prod-cat">AGRIKULTUR</div>
            <p class="ov-p">
              Lini bisnis ini fokus pada budi daya dan pertumbuhan bahan baku pertanian yang diproses oleh perusahaan mulai dari pengelolaan tanah,
              penanaman benih, budi daya, hingga panen. Berikut fasilitas yang dimiliki pada lini bisnis ini:
            </p>
            <ul class="ov-detail-list">
              <li>
                <strong>Pertanian vertikal di Bumi:</strong> Metode budi daya tanaman dalam lapisan atau struktur yang ditumpuk secara vertikal,
                menggunakan hidroponik atau aeroponik untuk mengoptimalkan ruang dan efisiensi sumber daya. Dengan memanfaatkan teknologi yang
                memungkinkan benih lebih tahan lama, resisten terhadap hama, dan cepat pertumbuhannya, Amboja memproduksi hasil pertanian yang lebih sehat, inovatif, dan terjaga kualitasnya.
              </li>
              <li>
                <strong>Laboratorium penelitian peternakan &amp; perikanan di Bumi:</strong> Fasilitas yang digunakan untuk mengembangkan bahan baku
                dengan waktu dan kualitas yang terkendali. Beberapa hasilnya berupa makanan buatan inovatif dari pertanian berbasis sel, yakni bahan makanan daging dan salmon melalui teknik kultur sel.
              </li>
              <li>
                <strong>Lingkungan ekstraterestrial terkendali di Stasiun Ruang Angkasa:</strong> Perusahaan mendirikan ekosistem pertanian mandiri
                dengan memanfaatkan hidroponik, aeroponik, dan teknik pertanian vertikal. Amboja memaksimalkan hasil panen dengan memanfaatkan AI dan robotika
                dalam seluruh operasinya, serta menggunakan algoritma optimasi nutrisi sambil meminimalkan konsumsi sumber daya dan limbah.
              </li>
            </ul>

            <div class="ov-prod-cat" style="margin-top:18px;">PENGOLAHAN MAKANAN</div>
            <p class="ov-p">
              Dengan penekanan pada pengawetan makanan, perusahaan menggunakan teknologi mutakhir seperti pengeringan beku (<em>freeze-drying</em>),
              pengemasan vakum, dan teknik gastronomi molekuler. Metode-metode ini memastikan bahwa kandungan gizi dan profil rasa dari tanaman yang tumbuh di Bumi
              dan Ruang Angkasa tetap terjaga. Terdapat tiga fasilitas utama:
            </p>
            <ul class="ov-detail-list">
              <li>
                <strong>Pabrik di Bumi dan di Stasiun Ruang Angkasa:</strong> Untuk memproses makanan dari bahan mentah, tempat ini menggunakan sejumlah mesin
                yang efisien memproduksi makanan dalam jumlah besar, sekaligus memastikan keamanan, kualitas, dan konsistensi proses produksi.
              </li>
            </ul>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 9: LAB, GUDANG, PENGELOLAAN LIMBAH & PROSES DISTRIBUSI
      {
        pageNum: 9,
        shortTitle: "Gudang, Limbah & Proses Distribusi",
        html: `
          <div class="ov-page">
            <ul class="ov-detail-list">
              <li>
                <strong>Laboratorium Penelitian di Bumi:</strong> Pengolahan makanan dapat mengurangi kandungan gizi dalam sayuran dan daging.
                Dengan melakukan penelitian di laboratorium ini, Amboja menciptakan produk makanan dengan nutrisi yang lebih terjaga keseimbangannya
                dan dengan sensasi cara makan yang tetap terasa enak namun praktis.
              </li>
              <li>
                <strong>Gudang Penyimpanan di Bumi:</strong> Fasilitas ini dirancang untuk mengoptimalkan penyimpanan dan pengambilan barang hasil pengolahan
                yang telah selesai diproduksi. Sebagian besar sistem operasi gudang telah menggunakan sistem otomatis, robotika, dan manajemen inventaris yang dikendalikan oleh AI
                untuk meningkatkan efisiensi, akurasi, dan pemanfaatan ruang.
              </li>
            </ul>

            <div class="ov-prod-cat" style="margin-top:18px;">PENGELOLAAN LIMBAH DI BUMI</div>
            <p class="ov-p">
              Perusahaan mengakui pentingnya pengelolaan limbah yang berkelanjutan dalam industri pangan. Pengelolaan limbah Amboja menggunakan teknologi
              daur ulang dan <em>upcycling</em> untuk mengatasi hal ini. Amboja mengolah limbah organik menjadi pupuk dan kemasan yang dapat terurai.
              Sementara limbah non-organik diproses ulang oleh pihak eksternal melalui kemitraan dengan organisasi ramah lingkungan.
            </p>

            <div class="ov-prod-cat" style="margin-top:18px;">PROSES DISTRIBUSI</div>
            <p class="ov-p">
              Amboja mendistribusikan produknya ke wilayah Eropa dan sebagian Amerika kepada berbagai mitra bisnis seperti <em>supermarket</em>, toko kelontong,
              hingga perusahaan retail. Proses distribusi di Amboja dibagi menjadi dua kategori yakni <strong>dalam wilayah Tapunesia</strong> dan <strong>antar wilayah</strong>:
            </p>
            <ul class="ov-detail-list">
              <li><strong>Distribusi Dalam Wilayah (Drone AI):</strong> Menggunakan teknologi <em>drone</em> yang beroperasi secara otomatis dengan bantuan kecerdasan buatan.</li>
              <li><strong>Distribusi Antar Wilayah di Bumi (Kemitraan ShipO):</strong> Mengandalkan kemitraan strategis dengan <strong>ShipO</strong> untuk mencapai berbagai lokasi di Bumi secara efektif dan relatif cepat.</li>
              <li><strong>Distribusi Ruang Angkasa (Kemitraan SpaceY):</strong> Membentuk rantai pasokan dengan berbagai stasiun ruang angkasa untuk mengangkut produk agrikultur ruang angkasa ke Bumi serta mendistribusikan produk makanan siap saji kepada wisatawan ruang angkasa, penjelajah, ilmuwan, dan astronot.</li>
            </ul>

            <div class="ov-page-foot">AMBOJA — Materi Studi Kasus Simulasi • SIMETA Assessment Center</div>
          </div>
        `
      },
      // PAGE 10: CLOSING COVER
      {
        pageNum: 10,
        shortTitle: "Penutup — AMBOJA",
        html: `
          <div class="ov-page ov-page-cover" style="min-height:360px;justify-content:space-between;">
            <div></div>
            <div class="ov-cover-center">
              <div class="ov-cover-brand" style="font-size:32px;letter-spacing:6px;">AMBOJA</div>
              <div style="font-size:13px;opacity:0.85;margin-top:8px;">Dokumen Latar Belakang Perusahaan Simulasi</div>
            </div>
            <div style="font-size:12px;opacity:0.85;text-align:center;padding:16px;">
              <em>Materi Studi Kasus Simulasi Internal • SIMETA Assessment Center</em>
            </div>
          </div>
        `
      }
    ];
  }

  function renderCompanyOverviewWidget(container, options = {}) {
    if (!container) return;
    const pages = getAmbojaPages(options.roleLabel);
    let curPage = 0; // 0-indexed
    let viewAll = Boolean(options.defaultViewAll);

    function drawOverview() {
      const p = pages[curPage];
      container.innerHTML = `
        <div class="ov-booklet-shell">
          <div class="ov-booklet-toolbar">
            <div class="ov-booklet-title-wrap">
              <span class="ov-badge-ddi">DOKUMEN PRA-ASESMEN</span>
              <div>
                <h3 class="ov-toolbar-title">Latar Belakang Perusahaan — AMBOJA</h3>
                <p class="ov-toolbar-sub">Pelajari profil, struktur organisasi (posisi ANDA), produk, dan proses bisnis perusahaan sebelum memulai ujian.</p>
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
                      <div class="ov-page-indicator">Halaman ${pg.pageNum} dari ${pages.length} — ${pg.shortTitle}</div>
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
                    <div class="ov-page-indicator">Halaman ${p.pageNum} dari ${pages.length} — ${p.shortTitle}</div>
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
  // 3. FLOATING / MODAL DRAWER LAUNCHER (Can be opened from anywhere in SIMETA!)
  // ==========================================================================
  function openPlaybookOrOverviewModal(initialTab = "playbook", roleLabel = "GM of Earth Manufacturing") {
    const existing = document.getElementById("simetaPlaybookOverlay");
    if (existing) existing.remove();

    let activeTab = initialTab; // "playbook" | "overview"
    const overlay = document.createElement("div");
    overlay.id = "simetaPlaybookOverlay";
    overlay.className = "pb-modal-overlay";

    function renderModalShell() {
      overlay.innerHTML = `
        <div class="pb-modal-dialog">
          <div class="pb-modal-top-tabs">
            <div class="pb-modal-tab-group">
              <button type="button" class="pb-modal-tab ${activeTab === "playbook" ? "active" : ""}" data-pb-modal-tab="playbook">
                🎬 Video Panduan Platform (9 Video Playbook)
              </button>
              <button type="button" class="pb-modal-tab ${activeTab === "overview" ? "active" : ""}" data-pb-modal-tab="overview">
                📖 Latar Belakang Perusahaan (AMBOJA — 10 Halaman)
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
