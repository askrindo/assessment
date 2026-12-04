// ============================================================================
// SIMETA × PortrAI — Next-Gen AI Assessment Intelligence Engine (ai-engine.js)
// Multi-Provider Neural LLM + Zero-Hardcode Semantic RAG + Stakeholder Psychology
// + Dynamic Scenario Generator + BARS (1-5) & STAR Executive Assessor + IDP
// ============================================================================
(function () {
  const CONFIG_KEY = "simeta_ai_config_v2";
  const ADMIN_AUTH_SESSION_KEY = "simeta_admin_auth_v1";
  const DEFAULT_PROXY_URL = "https://simeta-ai-proxy.alrizal.workers.dev";

  const PROVIDERS = {
    gemini: {
      name: "Google Gemini",
      badge: "Pro & Terkelola",
      defaultModel: "gemini-3.1-pro-preview",
      models: [
        "gemini-3.1-pro-preview",
        "gemini-4-neon",
        "gemini-4-hydrogen",
        "gemini-3.8-flash",
        "gemini-3.5-flash",
        "gemini-3-flash-preview",
        "gemini-pro-latest"
      ],
      keyPlaceholder: "AQ... atau AIzaSy... (kosongkan untuk tetap pakai API Key server)",
      helpText: "API Key Gemini sudah terpasang aman & terenkripsi di Server Proxy Cloudflare. Kosongkan kolom ini jika hanya ingin mengganti model atau kalibrasi."
    },
    openai: {
      name: "OpenAI",
      badge: "Enterprise",
      defaultModel: "gpt-4o-mini",
      models: ["gpt-4o-mini", "gpt-4o", "gpt-4.1-mini"],
      keyPlaceholder: "sk-proj-...",
      helpText: "Gunakan API key dari platform.openai.com (disimpan terenkripsi di server KV)."
    },
    groq: {
      name: "Groq Cloud",
      badge: "Ultra Cepat",
      defaultModel: "llama-3.3-70b-versatile",
      models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"],
      keyPlaceholder: "gsk_...",
      helpText: "Inferensi sub-detik via console.groq.com (disimpan aman di server KV)."
    },
    openrouter: {
      name: "OpenRouter",
      badge: "Multi-Model",
      defaultModel: "google/gemini-2.5-pro",
      models: ["google/gemini-2.5-pro", "anthropic/claude-3.5-sonnet", "openai/gpt-4o-mini"],
      keyPlaceholder: "sk-or-v1-...",
      helpText: "Akses semua model frontier melalui openrouter.ai (disimpan aman di server KV)."
    },
    custom: {
      name: "Custom / Proxy Endpoint",
      badge: "Self-Hosted",
      defaultModel: "gpt-4o-mini",
      models: ["gpt-4o-mini", "llama3.1", "qwen2.5"],
      keyPlaceholder: "Opsional Bearer Token...",
      helpText: "Endpoint kompatibel OpenAI (/chat/completions), mis. server internal atau Ollama."
    }
  };

  // Scientific BARS (Behaviorally Anchored Rating Scales 1-5) Competency Matrix (IFG Aligned)
  const BARS_COMPETENCIES = [
    {
      id: "decision_making",
      name: "Strategic Decision Making",
      shortName: "Decision Making",
      ifgDomain: "Judgment & Risk Balance",
      anchors: {
        1: "Menghindari pengambilan keputusan, menunda tanpa arah, atau mengambil keputusan impulsif tanpa mempertimbangkan dampak risiko.",
        2: "Mengambil keputusan parsial hanya pada isu permukaan tanpa menimbang alternatif atau konsekuensi jangka menengah.",
        3: "Menentukan keputusan operasional yang jelas berdasarkan informasi inti serta mulai mempertimbangkan alternatif mitigasi.",
        4: "Menyintesis data lintas modul secara tajam, menetapkan keputusan bersyarat/terukur, dan menyeimbangkan target bisnis dengan kontrol risiko.",
        5: "Menunjukkan ketajaman eksekutif di bawah tekanan tinggi: keputusan sistemik berbasis angka, opsi kontingensi berlapis, dan tata kelola yang kokoh."
      },
      exercises: ["email", "documents", "call"]
    },
    {
      id: "business_acumen",
      name: "Business Acumen & Analysis",
      shortName: "Business Acumen",
      ifgDomain: "Financial & Portfolio Rigor",
      anchors: {
        1: "Tidak mengutip angka, rasio, atau data operasional dari dokumen referensi; analisis bersifat normatif semata.",
        2: "Menyebutkan data secara terpisah namun belum menghubungkannya dengan implikasi profitabilitas, SLA, atau risiko portofolio.",
        3: "Menggunakan data kuantitatif dasar dari kasus untuk mendukung argumentasi dan prioritas penanganan.",
        4: "Mengintegrasikan metrik keuangan/operasional (%, Rp, kapasitas, SLA, eksposur) untuk menyusun opsi bisnis bernilai tambah.",
        5: "Menganalisis akar masalah secara mendalam berbasis data lintas dokumen, menghitung trade-off finansial & risiko jangka panjang secara presisi."
      },
      exercises: ["documents", "email", "chat"]
    },
    {
      id: "driving_execution",
      name: "Driving Execution & Governance",
      shortName: "Driving Execution",
      ifgDomain: "Planning, SOP & Accountability",
      anchors: {
        1: "Tidak ada rencana tindak lanjut, PIC, atau batas waktu; mengabaikan SOP/kepatuhan atau melewatkan modul penting.",
        2: "Menyusun langkah umum tanpa pembagian PIC yang tegas, batas waktu (SLA), atau mekanisme pemantauan.",
        3: "Menetapkan urutan prioritas kerja, mematuhi koridor SOP/kepatuhan, serta mencantumkan PIC atau target waktu dasar.",
        4: "Merancang rencana aksi terstruktur (prioritas, PIC, tenggat, kontrol kepatuhan) dan menuntaskan seluruh kanal kerja dengan disiplin.",
        5: "Membangun sistem eksekusi berstandar tinggi: triase Pareto, hard-stop kepatuhan, KPI pemantauan berkala, dan akuntabilitas lintas unit."
      },
      exercises: ["email", "documents", "call"]
    },
    {
      id: "partnerships",
      name: "Building Partnerships & Influence",
      shortName: "Partnerships",
      ifgDomain: "Stakeholder Alignment",
      anchors: {
        1: "Tidak merespon pemangku kepentingan di Chat/Email atau menggunakan nada konfrontatif/defensif yang menurunkan kepercayaan.",
        2: "Merespon secara pasif atau satu arah tanpa menunjukkan empati terhadap tekanan maupun kebutuhan mitra/unit lain.",
        3: "Merespon pemangku kepentingan secara sopan dan konstruktif, menjaga hubungan kerja sembari menyampaikan posisi unit.",
        4: "Membangun kolaborasi win-win dengan empati, menegosiasikan syarat yang adil, dan menaikkan kepercayaan pemangku kepentingan.",
        5: "Menyelaraskan kepentingan yang saling bertentangan secara elegan, mengubah tekanan krisis menjadi komitmen kolaboratif jangka panjang."
      },
      exercises: ["chat", "email", "call"]
    },
    {
      id: "coaching_leadership",
      name: "Coaching & Inspiring Leadership",
      shortName: "Coaching & Lead",
      ifgDomain: "People Empowerment",
      anchors: {
        1: "Tidak menangani panggilan masuk atau membiarkan tim bekerja tanpa arahan, dukungan, maupun kejelasan prioritas.",
        2: "Memberikan perintah singkat satu arah tanpa menggali kendala tim atau memberi panduan cara eksekusi.",
        3: "Menghadiri koordinasi lisan dan memberikan arahan prioritas kerja yang cukup jelas kepada rekan/tim.",
        4: "Memberikan coaching yang tegas sekaligus suportif: mengklarifikasi prioritas, menguatkan keteguhan prinsip, dan membagi peran tim.",
        5: "Menjadi teladan kepemimpinan inspiratif: menenangkan tekanan tim, memberdayakan solusi, mengunci komitmen, dan membuka ruang follow-up."
      },
      exercises: ["call", "chat"]
    },
    {
      id: "exec_communication",
      name: "Executive Communication",
      shortName: "Communication",
      ifgDomain: "Clarity & Conciseness",
      anchors: {
        1: "Komunikasi sangat minim, tidak terstruktur, atau mengandung pola pengulangan/salin-tempel yang tidak substantif.",
        2: "Pesan cenderung bertele-tele atau terlalu singkat sehingga inti keputusan sulit ditangkap cepat oleh penerima.",
        3: "Menyampaikan pesan tertulis dan lisan dengan bahasa profesional yang cukup jelas dan sesuai konteks kanal.",
        4: "Komunikasi ringkas, terstruktur (Kesimpulan → Dasar Data → Aksi), adaptif antara gaya Chat cepat, Email formal, dan Call.",
        5: "Komunikasi berkaliber eksekutif: sangat persuasif, presisi, empatik, terstruktur tajam, serta konsisten lintas seluruh kanal komunikasi."
      },
      exercises: ["email", "chat", "call", "documents"]
    }
  ];

  // 11 Kompetensi BOD-3 & BOD-4 (In-Basket Assessment Penuh — Sesuai Matriks Evaluasi Resmi)
  const FULL_BOD_COMPETENCIES = [
    {
      id: "digital_savvy",
      name: "Digital Savvy",
      shortName: "Digital Savvy",
      ifgDomain: "System & Data Rigor",
      anchors: {
        1: "Mengabaikan anomali sistem/data digital atau membiarkan penggunaan file lokal/template lama.",
        2: "Menyadari gangguan sistem namun hanya meminta perbaikan umum tanpa kontrol validitas data.",
        3: "Mengidentifikasi kendala sistem/platform (ERP/sinkronisasi/visibilitas) dan mengarahkan pemulihan dasar.",
        4: "Memastikan integritas data terpusat, mencegah rekayasa data riil, serta mengarahkan pemanfaatan teknologi cloud/pilot terukur.",
        5: "Memimpin transformasi digital operasional secara menyeluruh: audit data real-time, integrasi sistem lintas unit, dan tata kelola IT/QA ketat."
      }
    },
    {
      id: "business_awareness",
      name: "Business Awareness",
      shortName: "Business Awareness",
      ifgDomain: "Commercial & Market Insight",
      anchors: {
        1: "Keputusan mengabaikan kapasitas produksi, kontrak B2B, atau dampak finansial jangka menengah.",
        2: "Menyebut aspek bisnis secara umum tanpa menimbang prioritas klien berbayar vs proyek pro-bono/sponsorship.",
        3: "Mempertimbangkan dampak komersial dan reputasi dalam memilih opsi proyek atau merespon permintaan eksternal.",
        4: "Menjaga keseimbangan profitabilitas, prioritas kontrak B2B, penetrasi pasar berkelanjutan, dan efisiensi biaya secara presisi.",
        5: "Menunjukkan ketajaman bisnis eksekutif: mengoptimalkan portofolio produk, melindungi margin, dan menciptakan nilai strategis lintas lini."
      }
    },
    {
      id: "building_partnerships",
      name: "Building Partnerships",
      shortName: "Partnerships",
      ifgDomain: "Cross-Functional Alignment",
      anchors: {
        1: "Bekerja dalam silo tanpa melibatkan lintas divisi (IT, QA, HR, Logistik, Eksternal).",
        2: "Melibatkan pihak terkait secara terbatas tanpa kejelasan pembagian peran atau sinkronisasi jadwal.",
        3: "Berkoordinasi dengan rekan internal dan eksternal secara konstruktif untuk menyelesaikan isu.",
        4: "Membangun kolaborasi lintas fungsi & tokoh masyarakat/mitra dengan komunikasi paralel yang efektif meski ada kendala teknis.",
        5: "Mengorkestrasi sinergi lintas divisi dan mitra eksternal secara mulus untuk mengubah tekanan krisis menjadi komitmen bersama."
      }
    },
    {
      id: "continuous_improvement",
      name: "Continuous Improvement",
      shortName: "Cont. Improvement",
      ifgDomain: "Process & Innovation",
      anchors: {
        1: "Hanya memadamkan api sesaat tanpa memperbaiki SOP atau akar masalah operasional.",
        2: "Mengusulkan perbaikan umum namun belum menyentuh mekanisme evaluasi atau pencegahan berulang.",
        3: "Menetapkan langkah perbaikan proses (pelaporan berkala, pilot teknologi, atau evaluasi program).",
        4: "Merancang evaluasi terstruktur, mendorong pilot inovasi terukur (waste/efisiensi energi), dan menutup celah SOP secara sistematis.",
        5: "Membangun budaya perbaikan berkelanjutan: audit berkala, KPI pembelajaran, dan adopsi inovasi berbasis bukti ROI."
      }
    },
    {
      id: "adaptability",
      name: "Adaptability",
      shortName: "Adaptability",
      ifgDomain: "Agility Under Constraints",
      anchors: {
        1: "Terhambat oleh kendala teknis (misal fitur CC rusak) atau perubahan situasi mendadak tanpa solusi alternatif.",
        2: "Menyesuaikan diri secara lambat dan masih menunggu arahan saat menghadapi hambatan sistem/tekanan.",
        3: "Tetap berjalan menghadapi perubahan prioritas dan kendala teknis dengan penyesuaian dasar.",
        4: "Sigap mencari jalur alternatif (email terpisah/paralel saat CC rusak, pengiriman 2 tahap) dan menjaga ketenangan tim.",
        5: "Sangat tangkas di bawah tekanan kompleks: memutar strategi seketika tanpa mengorbankan akurasi, kepatuhan, maupun tenggat."
      }
    },
    {
      id: "analysis_judgment",
      name: "Analysis & Judgment",
      shortName: "Analysis & Judgment",
      ifgDomain: "Evidence-Based Decision",
      anchors: {
        1: "Keputusan tidak didukung angka kasus, verifikasi lapangan, atau perbandingan opsi yang objektif.",
        2: "Mengutip sebagian fakta namun belum membandingkan risiko-manfaat antar opsi secara seimbang.",
        3: "Menganalisis akar masalah dan membandingkan alternatif sebelum menetapkan keputusan utama.",
        4: "Menguji validitas data (kapasitas, stok, keterlambatan, risiko B2B) untuk menghasilkan rekomendasi tegas dan terukur.",
        5: "Analisis tajam dan berimbang lintas kasus: menyintesis fakta kuantitatif, risiko tersembunyi, dan konsekuensi strategis."
      }
    },
    {
      id: "managing_work",
      name: "Managing Work",
      shortName: "Managing Work",
      ifgDomain: "Eisenhower Prioritization",
      anchors: {
        1: "Tidak membedakan urgensi (Kuadran I–IV); tugas kritis tertunda atau dokumen rencana kerja kosong.",
        2: "Menangani sebagian tugas tanpa urutan prioritas Matriks Eisenhower, PIC, atau jadwal yang jelas.",
        3: "Menyusun prioritas kerja dan mengisi rencana aksi dengan pembagian PIC serta tenggat dasar.",
        4: "Disiplin menerapkan Matriks Eisenhower (Do First Kuadran I, Schedule Kuadran II, Quick Response III, Later IV) dan menuntaskan formulir.",
        5: "Manajemen kerja berkelas eksekutif: seluruh 6 kasus email, 4 chat, panggilan, dan 2 template selesai terstruktur dengan kontrol SLA ketat."
      }
    },
    {
      id: "coaching",
      name: "Coaching",
      shortName: "Coaching",
      ifgDomain: "GROW & People Growth",
      anchors: {
        1: "Mengabaikan kebutuhan coaching bawahan atau hanya memberi kritik tanpa solusi pengembangan.",
        2: "Memberi nasihat singkat satu arah tanpa menggali akar kendala maupun mengapresiasi capaian tim.",
        3: "Melakukan sesi komunikasi yang suportif dan menyampaikan area perbaikan kepada tim/bawahan.",
        4: "Menerapkan metode GROW (Goal, Reality, Options, Will): mengapresiasi kekuatan, menggali kendala komunikasi/keberagaman, dan mengunci komitmen.",
        5: "Coaching transformasional: memberdayakan bawahan merumuskan opsi nyata, menyediakan dukungan pelatihan/one-on-one, dan memantau progres."
      }
    },
    {
      id: "customer_orientation",
      name: "Customer Orientation",
      shortName: "Customer Focus",
      ifgDomain: "Service Recovery & SLA",
      anchors: {
        1: "Mengabaikan komplain mitra/pelanggan atau tidak memberikan kepastian jadwal pemulihan layanan.",
        2: "Merespon komplain secara normatif tanpa rencana pemulihan SLA maupun komunikasi berkala.",
        3: "Menjaga kesopanan layanan dan menyampaikan rencana pengiriman/pemulihan kepada pelanggan.",
        4: "Proaktif memulihkan kepercayaan pelanggan dengan jadwal pengiriman bertahap yang realistis, update berkala, dan perlindungan kuota kontrak.",
        5: "Menjadikan kepuasan & retensi pelanggan sebagai kompas utama: pemulihan krisis cepat, transparan, dan berstandar SLA tinggi."
      }
    },
    {
      id: "valuing_differences",
      name: "Valuing Differences",
      shortName: "Valuing Differences",
      ifgDomain: "Inclusive Leadership",
      anchors: {
        1: "Tidak peka terhadap perbedaan latar belakang, gaya komunikasi, atau aspirasi komunitas lokal/tim.",
        2: "Menyebut aspek keberagaman/komunitas secara sepintas tanpa langkah inklusif yang konkret.",
        3: "Menghargai perspektif anggota tim yang beragam maupun masukan tokoh masyarakat lokal.",
        4: "Mendorong dialog terbuka (one-on-one inklusif, pelibatan tokoh adat/masyarakat) untuk menjembatani perbedaan perspektif tim.",
        5: "Menjadikan keberagaman tim & kearifan lokal sebagai kekuatan kolaborasi dan kualitas keputusan bisnis."
      }
    },
    {
      id: "work_standards",
      name: "Work Standards",
      shortName: "Work Standards",
      ifgDomain: "Integrity & Quality",
      anchors: {
        1: "Mengizinkan jalan pintas/rekayasa data atau mengabaikan standar mutu, HSE, dan tenggat pelaporan.",
        2: "Menyinggung standar kerja namun belum menegakkan kepatuhan SOP atau validitas data secara tegas.",
        3: "Menegakkan kepatuhan standar kerja, keselamatan (HSE), dan ketepatan waktu pelaporan.",
        4: "Menolak tegas rekayasa data riil, menegakkan SOP/HSE, serta memastikan standar mutu di setiap kanal komunikasi dan dokumen.",
        5: "Menjadi penjaga integritas dan standar kerja unggul: zero tolerance terhadap manipulasi data, kepatuhan penuh, dan dokumentasi presisi."
      }
    }
  ];

  // Grounded Knowledge Base for RAG (AMBOJA 10-Page Simulation Booklet + Credit Insurance / IFG Domain)
  const RAG_CORPUS = [
    {
      source: "AMBOJA Booklet — Hal. 2 (Tentang Perusahaan, Visi, Misi, Nilai)",
      tags: ["amboja", "tentang", "visi", "misi", "nilai", "tapunesia", "20xx-30", "lini", "produksi", "sejarah"],
      text: "AMBOJA didirikan tahun 20XX-30, berkantor pusat di Republik Tapunesia (berdaulat sejak 1975). Perusahaan teknologi pangan terintegrasi hulu-hilir dengan 5 lini produksi: Agrikultur di Bumi, Pengolahan Makanan di Bumi, Pengelolaan Limbah di Bumi, Agrikultur di Ruang Angkasa, dan Pengolahan Makanan di Ruang Angkasa. Nilai inti: Inovasi, Keberlanjutan, Kualitas, Kesejahteraan, Pertumbuhan."
    },
    {
      source: "AMBOJA Booklet — Hal. 3 (Rincian Kunci, Pemegang Saham & B2B)",
      tags: ["karyawan", "2200", "saham", "pemegang saham", "amboja holding", "86%", "ventura nararla", "eleanor wood", "6%", "spacey", "5%", "publik", "3%", "b2b", "mitra"],
      text: "AMBOJA mempekerjakan ±2.200 karyawan, badan usaha Swasta, model bisnis B2B. Komposisi pemegang saham per 31 Des 20XX-1: Amboja Holding 86%, Ventura Nararla (investor global didirikan Eleanor Wood) 6%, SpaceY (penerbangan ruang angkasa) 5%, Publik 3%. Mitra bisnis: Toko Bahan Pangan (OzMart, Tashop, supermarket) & Penyedia Wisata Ruang Angkasa (BlueOri)."
    },
    {
      source: "AMBOJA Booklet — Hal. 4 (Milestone 20XX-30 s/d 20XX-1)",
      tags: ["milestone", "20xx-30", "20xx-20", "20xx-16", "20xx-13", "20xx-10", "20xx-1", "inflasi", "120%", "23%", "penjualan", "ipo", "blueori", "ozmart", "tashop"],
      text: "Milestone AMBOJA: 20XX-30 berdiri (Resource-Efficient Crop & Cultured Meat/Lab-Grown Salmon); 20XX-20 bangun PT. AmE FP (Meal Replacement Bar), bertahan saat resesi Tapunesia inflasi 120%, bermitra dengan OzMart & Tashop (Eropa/Amerika); 20XX-16 SpaceY & Ventura Nararla berinvestasi, BlueOri picu boom wisata antariksa; 20XX-13 bangun PT. AmS AG & IPO di Bursa Efek Tapunesia; 20XX-10 bangun PT. AmE WM & PT. AmS FP; 20XX-1 penjualan naik 23% dalam 5 tahun terakhir."
    },
    {
      source: "AMBOJA Booklet — Hal. 5 (Struktur Organisasi Korporat)",
      tags: ["struktur", "organisasi", "direksi", "president director", "arya prajida", "fian darwi", "hayna rifa", "riani haris", "rayden myles", "nova xian", "damar wisesa", "ezra kael", "micah elara", "leo daria", "prita una", "mia avira"],
      text: "Struktur Korporat AMBOJA: President Director Arya Prajida; Director of Finance Fian Darwi; Director of Technology Hayna Rifa (VP Baskara Triyana, Vela Norr, Talin Mahendra); Director of Support Riani Haris (VP HR Mia Avira, VP Legal & Compliance Prita Una); Director of Operation Rayden Myles membawahi VP of Solution Nova Xian (AVP R&D Leo Daria, AVP Space Operation Micah Elara, AVP Earth Operation Ezra Kael → GM of Earth Manufacturing = ANDA) dan VP of Commercial Damar Wisesa (AVP Vela Adrien, Rhea Lioré, Juno Amaris, Isla Astrid)."
    },
    {
      source: "AMBOJA Booklet — Hal. 6 (Struktur Divisi Earth Operation — Tim Anda)",
      tags: ["earth operation", "ezra kael", "alfa royce", "orin waraningrum", "riven odessa", "leo daria", "nero atlas", "mella alexa", "ianita andiya", "kai armand", "naya celeste", "idris soleil", "keon elias", "wira satmaka", "kaela rue", "litha elwina", "alina sage", "rara melati", "nira maelis", "ronan vail", "bawahan", "tim"],
      text: "Di bawah AVP of Earth Operation (Ezra Kael): Peer Manager Anda adalah Alfa Royce (General Affairs), Orin Waraningrum (Procurement & IT), Riven Odessa (HSE/K3L). Sebagai GM of Earth Manufacturing (ANDA), bawahan langsung Anda adalah: 1) Leo Daria (Production Mgr Agriculture — Leads: Kai Armand, Naya Celeste, Idris Soleil), 2) Nero Atlas (Production Mgr Food Processing — Leads: Keon Elias, Wira Satmaka, Kaela Rue), 3) Mella Alexa (Production Mgr Waste Management — Leads: Litha Elwina, Alina Sage, Rara Melati), 4) Ianita Andiya (Mgr Logistic & Distribution — Leads: Nira Maelis Warehouse, Ronan Vail Distribution)."
    },
    {
      source: "AMBOJA Booklet — Hal. 7–9 (Produk, Fasilitas & Distribusi)",
      tags: ["produk", "agrikultur", "space-grown", "resource-efficient", "cultured meat", "salmon", "space meals", "meal-replacement", "edible water drops", "1 liter", "fertilizer", "smart packaging", "nanobot", "freeze-drying", "drone", "shipo", "spacey", "distribusi", "gudang"],
      text: "Produk AMBOJA — Agrikultur: Space-Grown Fresh Fruits & Vegetables, Resource-Efficient Crop, Cultured Meat & Lab-Grown Salmon. Pengolahan Makanan: Ready-to-Eat Space Meals, Nutrition Meal-Replacement Bar, Edible Water Drops (1 tetes = 1 liter air). Limbah: Innovative Fertilizer, Smart Packaging (biodegradable), Nanotechnology Waste Converters. Pengolahan memakai freeze-drying, vakum & gastronomi molekuler. Distribusi: Drone AI di dalam Tapunesia, mitra ShipO untuk antar wilayah (Eropa & Amerika), dan mitra SpaceY untuk rantai pasok Stasiun Ruang Angkasa."
    },
    {
      source: "Pedoman Tata Kelola Asuransi Kredit & IFG (OJK / PSAK 74)",
      tags: ["ojk", "rbc", "120%", "psak 74", "kur", "slik", "subrogasi", "klaim", "underwriting", "reasuransi", "single obligor", "agunan", "escrow", "loss ratio", "sla", "surety", "cash-call"],
      text: "Prinsip Tata Kelola Asuransi Kredit & Penjaminan (IFG/OJK): 1) Batas sehat RBC minimal 120% sesuai regulasi OJK; 2) PSAK 74 menuntut pencadangan teknis (LIC/LRC) akurat & transparan; 3) Underwriting wajib menegakkan prinsip prudential (verifikasi SLIK OJK valid, appraisal agunan independen, batas Single Obligor Limit, hard-stop sistem); 4) Manajemen Klaim & KUR menggunakan triase Pareto (berkas nominal besar vs ritel) serta SLA penyelesaian terukur; 5) Subrogasi memprioritaskan klaster Pareto, joint collection bersama bank mitra, dan pengamanan legal indemnity/escrow."
    }
  ];

  // Runtime Telemetry & Central Server Config Cache
  const runtimeStats = {
    totalCalls: 0,
    llmCalls: 0,
    hybridCalls: 0,
    avgLatencyMs: 0,
    lastMode: "llm",
    lastError: "",
    lastUsedModel: "",
    lastFallbackReason: ""
  };

  let serverMeta = {
    synced: false,
    hasServerKey: true,
    usingCustomKey: false,
    keyHint: "Terenkripsi di Server",
    updatedAt: null,
    updatedBy: "Server Default (Gemini Pro)"
  };

  function setAdminAuthHash(hashHex) {
    try {
      if (hashHex) sessionStorage.setItem(ADMIN_AUTH_SESSION_KEY, String(hashHex));
      else sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
    } catch {}
  }

  function getAdminAuthHash() {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_SESSION_KEY) || "";
    } catch {
      return "";
    }
  }

  function clearAdminAuthHash() {
    try {
      sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
    } catch {}
  }

  function isCurrentUserAdmin() {
    try {
      const sess = JSON.parse(localStorage.getItem("askrindo_session_v1") || "null");
      return Boolean(sess && sess.role === "admin");
    } catch {
      return false;
    }
  }

  function getConfig() {
    const defaults = {
      provider: "gemini",
      model: "gemini-3.1-pro-preview",
      apiKey: "",
      customEndpoint: "",
      strictness: "standard", // standard | executive | coaching
      enableFallback: true,
      enableLiveLlm: true,
      useServerProxy: true,
      proxyUrl: DEFAULT_PROXY_URL
    };
    try {
      const saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || "null");
      if (saved && typeof saved === "object") {
        const prov = PROVIDERS[saved.provider] ? saved.provider : "gemini";
        return {
          ...defaults,
          provider: prov,
          model: saved.model || PROVIDERS[prov].defaultModel,
          customEndpoint: saved.customEndpoint || "",
          strictness: saved.strictness || "standard",
          enableFallback: saved.enableFallback !== false,
          enableLiveLlm: saved.enableLiveLlm !== false,
          useServerProxy: true,
          proxyUrl: DEFAULT_PROXY_URL
        };
      }
    } catch {}
    return defaults;
  }

  function saveConfig(partial) {
    const next = { ...getConfig(), ...partial, apiKey: "", useServerProxy: true, proxyUrl: DEFAULT_PROXY_URL };
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(next));
    } catch {}
    updateTopbarAiBadge();
    return next;
  }

  async function syncServerConfig() {
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/config`, {
        method: "GET",
        headers: { "X-Simeta-Client": "web" }
      });
      if (!res.ok) return { ok: false, reason: `HTTP ${res.status}` };
      const data = await res.json();
      if (data && data.ok) {
        serverMeta = {
          synced: true,
          hasServerKey: Boolean(data.hasServerKey),
          usingCustomKey: Boolean(data.usingCustomKey),
          keyHint: data.keyHint || "Terenkripsi di Server",
          updatedAt: data.updatedAt || null,
          updatedBy: data.updatedBy || "Server Default (Gemini Pro)"
        };
        saveConfig({
          provider: data.provider || "gemini",
          model: data.model || "gemini-3.1-pro-preview",
          strictness: data.strictness || "standard",
          enableFallback: data.enableFallback !== false,
          customEndpoint: data.customEndpoint || "",
          enableLiveLlm: Boolean(data.hasServerKey)
        });
        return { ok: true, config: getConfig(), meta: { ...serverMeta } };
      }
      return { ok: false, reason: "Respon server tidak valid." };
    } catch (err) {
      return { ok: false, reason: err.message || "Gagal sinkronisasi server AI." };
    }
  }

  function isLiveLlmReady() {
    const cfg = getConfig();
    if (!cfg.enableLiveLlm) return false;
    return serverMeta.hasServerKey !== false;
  }

  function recordTelemetry(mode, latencyMs, errMsg = "", usedModel = "", fallbackReason = "") {
    runtimeStats.totalCalls++;
    if (mode === "llm") runtimeStats.llmCalls++;
    else runtimeStats.hybridCalls++;
    runtimeStats.lastMode = mode;
    runtimeStats.lastError = errMsg;
    if (usedModel) runtimeStats.lastUsedModel = usedModel;
    runtimeStats.lastFallbackReason = fallbackReason || "";
    runtimeStats.avgLatencyMs =
      runtimeStats.totalCalls === 1
        ? latencyMs
        : Math.round(runtimeStats.avgLatencyMs * 0.7 + latencyMs * 0.3);
  }

  // ==========================================================================
  // 1. MANAGED SERVER-SIDE NEURAL LLM INVOCATION (Zero Exposed API Key!)
  // ==========================================================================
  async function callLLM({ systemPrompt, userPrompt, messages = null, jsonMode = false, temperature = 0.65, maxTokens = 1400 }) {
    const cfg = getConfig();
    if (!isLiveLlmReady()) return { ok: false, reason: "server_disabled" };
    const t0 = performance.now();

    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/infer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Simeta-Client": "web"
        },
        body: JSON.stringify({
          systemPrompt: systemPrompt || "",
          userPrompt: userPrompt || "",
          messages: messages || null,
          jsonMode: Boolean(jsonMode),
          temperature,
          maxTokens
        })
      });

      const data = await res.json();
      if (!res.ok || !data || !data.ok) {
        throw new Error((data && data.error) || `AI Proxy HTTP ${res.status}`);
      }

      const textOut = String(data.text || "").trim();
      const usedModel = data.usedModel || cfg.model;
      const engineTag = data.fallbackUsed
        ? `Neural LLM (${data.provider || cfg.provider}:${usedModel} • Auto-Fallback dari ${data.requestedModel})`
        : `Neural LLM (${data.provider || cfg.provider}:${usedModel})`;

      const latency = Math.max(1, Math.round(performance.now() - t0));
      recordTelemetry("llm", latency, "", usedModel, data.fallbackReason || "");

      if (jsonMode) {
        const cleaned = textOut.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        const firstBrace = cleaned.indexOf("{");
        const lastBrace = cleaned.lastIndexOf("}");
        const slice = firstBrace >= 0 && lastBrace > firstBrace ? cleaned.slice(firstBrace, lastBrace + 1) : cleaned;
        return {
          ok: true,
          data: JSON.parse(slice),
          raw: textOut,
          latencyMs: latency,
          usedModel,
          requestedModel: data.requestedModel || cfg.model,
          fallbackUsed: Boolean(data.fallbackUsed),
          engine: engineTag
        };
      }
      return {
        ok: true,
        text: textOut,
        latencyMs: latency,
        usedModel,
        requestedModel: data.requestedModel || cfg.model,
        fallbackUsed: Boolean(data.fallbackUsed),
        engine: engineTag
      };
    } catch (err) {
      const latency = Math.max(1, Math.round(performance.now() - t0));
      recordTelemetry("hybrid", latency, err.message || "LLM Error");
      return { ok: false, reason: err.message || "LLM request failed", latencyMs: latency };
    }
  }

  async function saveAdminServerConfig(payload) {
    const res = await fetch(`${DEFAULT_PROXY_URL}/admin/config`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Simeta-Client": "admin-panel"
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data || !data.ok) {
      return { ok: false, reason: (data && data.error) || `HTTP ${res.status}`, status: res.status };
    }
    if (data.config) {
      serverMeta = {
        synced: true,
        hasServerKey: Boolean(data.config.hasServerKey),
        usingCustomKey: Boolean(data.config.usingCustomKey),
        keyHint: data.config.keyHint || "Terenkripsi di Server",
        updatedAt: data.config.updatedAt || null,
        updatedBy: data.config.updatedBy || "Administrator"
      };
      saveConfig({
        provider: data.config.provider || "gemini",
        model: data.config.model || "gemini-3.1-pro-preview",
        strictness: data.config.strictness || "standard",
        enableFallback: data.config.enableFallback !== false,
        customEndpoint: data.config.customEndpoint || "",
        enableLiveLlm: Boolean(data.config.hasServerKey)
      });
    }
    return { ok: true, message: data.message, config: getConfig(), meta: { ...serverMeta } };
  }

  async function testAdminServerConnection(payload) {
    const res = await fetch(`${DEFAULT_PROXY_URL}/admin/test`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Simeta-Client": "admin-panel"
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, reason: (data && data.error) || `HTTP ${res.status}`, status: res.status };
    }
    return data;
  }

  // ==========================================================================
  // 2. PSYCHOLINGUISTIC ANALYZER & SEMANTIC RAG ENGINE (Zero-Hardcode Local AI)
  // ==========================================================================
  function tokenizeId(str) {
    const stop = new Set([
      "yang", "dan", "atau", "di", "ke", "dari", "pada", "untuk", "dengan", "ini", "itu", "adalah", "akan",
      "bisa", "dapat", "agar", "serta", "jika", "kami", "kita", "anda", "saya", "sudah", "belum", "tidak",
      "juga", "harus", "oleh", "sebagai", "dalam", "saat", "lebih", "sangat", "apa", "bagaimana", "siapa"
    ]);
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9%\-.]+/g, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 2 && !stop.has(t));
  }

  function extractNumbersAndEntities(text) {
    const str = String(text || "");
    const metrics = str.match(/(?:rp\.?\s*\d[\d.,]*(?:\s*(?:miliar|juta|ribu|t|m|jt))?|\d[\d.,]*\s*(?:%|persen|hari|jam|menit|bulan|tahun|berkas|orang|unit|klaster|tahap))/gi) || [];
    const deadlines = str.match(/(?:hari ini|besok|pukul\s*\d{1,2}[:.]?\d{0,2}|jam\s*\d{1,2}|h\+\d+|\d+\s*(?:hari|jam|minggu|bulan)|sore ini|siang ini|minggu ini|kuartal)/gi) || [];
    const pics = str.match(/(?:tim\s+[a-z]+|divisi\s+[a-z]+|bagian\s+[a-z]+|pic|manajer|manager|supervisor|analis|leo daria|nero atlas|mella alexa|ianita andiya|ezra kael|budi|sinta|hendra|ratna|legal|compliance|it|underwriting|klaim|subrogasi|reasuransi|pemasaran)/gi) || [];
    return {
      metrics: [...new Set(metrics.map((m) => m.trim()))],
      deadlines: [...new Set(deadlines.map((d) => d.trim()))],
      pics: [...new Set(pics.map((p) => p.trim()))]
    };
  }

  function analyzePsycholinguistics(text) {
    const clean = String(text || "").trim();
    const lower = clean.toLowerCase();
    const words = clean.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const uniqueWords = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, "")).filter(Boolean));
    const lexicalDiversity = wordCount > 0 ? +(uniqueWords.size / wordCount).toFixed(2) : 0;
    const entities = extractNumbersAndEntities(clean);

    const signals = {
      empathy: (lower.match(/(paham|mengerti|apresiasi|terima kasih|memahami|tantangan|tekanan|bersama|mendukung|dengar|khawatir|jalan tengah|win-win|solusi bersama|komitmen)/g) || []).length,
      decisiveness: (lower.match(/(putus|keputusan|rekomendasi|opsi|strategi|prioritas|langkah|tetapkan|wajib|setuju dengan syarat|tunda sementara|eskalasi|triase|pareto|skema)/g) || []).length,
      governance: (lower.match(/(sop|sla|ojk|audit|kepatuhan|regulasi|mitigasi|risiko|prudential|slik|appraisal|escrow|agunan|hard-stop|batas kewenangan|indemnity|psak|rbc|verifikasi|k3l)/g) || []).length,
      execution: (lower.match(/(pic|target|deadline|jadwal|monitoring|evaluasi|laporan|progres|h\+\d|jam|hari ini|besok|minggu|tahap|checkpoint|kpi|tracking|delegasi)/g) || []).length,
      coaching: (lower.match(/(coaching|bimbing|dampingi|latih|diskusi|klarifikasi|tenang|tegas|pegang prinsip|backup|back-up|saya dukung|koordinasi|briefing|feedback)/g) || []).length,
      rudeOrPassive: (lower.match(/(terserah|bukan urusan|tidak peduli|jangan ganggu|pokoknya pokok|asal jalan|langsung cair saja tanpa|abaikan sop|lewati audit)/g) || []).length
    };

    const totalSignal = Math.max(1, signals.empathy + signals.decisiveness + signals.governance + signals.execution + signals.coaching);
    const toneProfile = {
      analytical: Math.min(100, Math.round(((signals.decisiveness + entities.metrics.length * 1.4) / (totalSignal + 2)) * 100)),
      collaborative: Math.min(100, Math.round(((signals.empathy + signals.coaching) / (totalSignal + 1)) * 100)),
      governance: Math.min(100, Math.round(((signals.governance * 1.3) / (totalSignal + 1)) * 100)),
      execution: Math.min(100, Math.round(((signals.execution + entities.deadlines.length) / (totalSignal + 1)) * 100))
    };

    const isSpam = (wordCount >= 18 && lexicalDiversity < 0.36) || /(.)\1{6,}/.test(lower);
    return {
      wordCount,
      lexicalDiversity,
      isSpam,
      entities,
      signals,
      toneProfile
    };
  }

  function retrieveRagChunks(query, item, topK = 3) {
    const extraCompanyChunks =
      window.SIMETA_COMPANIES && typeof window.SIMETA_COMPANIES.getAllRagChunks === "function"
        ? window.SIMETA_COMPANIES.getAllRagChunks()
        : [];
    const docs = [...RAG_CORPUS.map((d) => ({ ...d, companyId: d.source.startsWith("AMBOJA") ? "amboja" : "" })), ...extraCompanyChunks];
    if (item) {
      if (item.documents) {
        docs.push({
          source: `Dokumen Kasus — ${item.documents.title}`,
          tags: tokenizeId(`${item.title} ${item.documents.title} ${item.unit || ""}`),
          text: `${item.documents.title}: ${item.documents.brief}`,
          companyId: item.companyId || ""
        });
      }
      if (item.email) {
        docs.push({
          source: `Email Masuk — ${item.email.subject}`,
          tags: tokenizeId(`${item.email.subject} ${item.email.from}`),
          text: `Dari ${item.email.from} — ${item.email.subject}: ${String(item.email.body || "").replace(/<[^>]+>/g, " ")}`,
          companyId: item.companyId || ""
        });
      }
      if (item.chat) {
        docs.push({
          source: `Konteks Stakeholder — ${item.chat.partnerName}`,
          tags: tokenizeId(`${item.chat.partnerName} ${item.chat.opening}`),
          text: `${item.chat.partnerName}: ${item.chat.opening} ${item.chat.followUp || ""}`,
          companyId: item.companyId || ""
        });
      }
      if (Array.isArray(item.aiHints)) {
        item.aiHints.forEach((h, i) => {
          docs.push({
            source: `Catatan Analisa Kasus #${i + 1}`,
            tags: tokenizeId(h.q),
            text: `${h.q} → ${h.a}`,
            companyId: item.companyId || ""
          });
        });
      }
    }

    const qTokens = tokenizeId(query);
    const qLower = String(query || "").toLowerCase();
    const activeCompanyId = (item && item.companyId) || "";

    const scored = docs.map((d) => {
      const hay = `${d.source} ${d.text} ${(d.tags || []).join(" ")}`.toLowerCase();
      let score = 0;
      qTokens.forEach((tok) => {
        if (hay.includes(tok)) {
          score += tok.length >= 5 ? 3.5 : 2;
          if ((d.tags || []).some((tg) => tg.includes(tok))) score += 2.5;
        }
      });
      // Exact phrase boost
      if (qLower.length >= 4 && hay.includes(qLower)) score += 8;
      // Active simulation company context boost
      if (activeCompanyId && d.companyId === activeCompanyId && score > 0) score += 4;
      return { ...d, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topK);
  }

  // ==========================================================================
  // 3. RAG-POWERED "YOUR AI ASSISTANT" (ZERO HARDCODE)
  // ==========================================================================
  async function askCopilot({ query, item, gradeId, history = [] }) {
    const t0 = performance.now();
    const topChunks = retrieveRagChunks(query, item, 3);
    const activeCoName =
      window.SIMETA_COMPANIES && item && item.companyId
        ? window.SIMETA_COMPANIES.get(item.companyId).name
        : "AMBOJA";
    const sources = topChunks.filter((c) => c.score > 0).map((c) => c.source);
    const activeSources = sources.length > 0 ? sources : [`Brief Skenario — ${item ? item.title : activeCoName}`];

    // Live LLM mode first
    if (isLiveLlmReady()) {
      const ragContext = topChunks.map((c, idx) => `[Sumber ${idx + 1}: ${c.source}]\n${c.text}`).join("\n\n");
      const systemPrompt = `Anda adalah "Your AI Assistant" internal pada platform SIMETA Assessment Center.
Tugas Anda: Membantu peserta (level ${gradeId}) menemukan data faktual, menghitung rasio/angka cepat, dan memetakan pertimbangan risiko berdasarkan dokumen kasus & Latar Belakang Perusahaan ${activeCoName}.
ATURAN KETAT:
1. Jawab ringkas, terstruktur (poin/angka konkret), dalam Bahasa Indonesia profesional (maksimal 130 kata).
2. Selalu dasarkan jawaban pada dokumen sumber yang diberikan — jangan mengarang angka fiktif baru.
3. Jangan langsung menulis surat keputusan penuh menggantikan peserta; bantu peserta berpikir tajam (analisis & keputusan akhir tetap milik peserta).

DOKUMEN REFERENSI TERKAIT:
${ragContext}`;

      const res = await callLLM({
        systemPrompt,
        messages: [
          ...history.slice(-4).map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
          { role: "user", content: query }
        ],
        temperature: 0.45,
        maxTokens: 450
      });

      if (res.ok && res.text) {
        return { text: res.text, sources: activeSources, mode: "llm", engine: res.engine, latencyMs: res.latencyMs };
      }
    }

    // Zero-Hardcode Local Semantic RAG + Live Calculation Synthesis
    const qLower = String(query || "").toLowerCase();
    let calcNote = "";
    const nums = String(query || "").match(/\d+(?:[.,]\d+)?/g);
    if (/(hitung|rasio|persen|selisih|margin|total|rata|bagi|kali)/.test(qLower) && nums && nums.length >= 2) {
      const a = parseFloat(nums[0].replace(",", "."));
      const b = parseFloat(nums[1].replace(",", "."));
      if (b !== 0 && !isNaN(a) && !isNaN(b)) {
        const ratio = ((a / b) * 100).toFixed(1);
        const diff = +(a - b).toFixed(2);
        calcNote = `\n\n📊 Kalkulasi Cepat: ${a} terhadap ${b} = ${ratio}% (selisih: ${diff > 0 ? "+" : ""}${diff}).`;
      }
    }

    const best = topChunks[0];
    let answerText = "";
    if (best && best.score >= 2) {
      const secondary = topChunks[1] && topChunks[1].score >= 2 ? `\n\nKonteks Tambahan (${topChunks[1].source}): ${topChunks[1].text}` : "";
      answerText = `Berdasarkan ${best.source}:\n${best.text}${secondary}${calcNote}\n\n💡 Saran Eksekutif: Kaitkan data di atas dengan keputusan bersyarat, mitigasi risiko/SOP, serta PIC & batas waktu pada Email dan Dokumen Kerja Anda.`;
    } else {
      const docSummary = item && item.documents ? `${item.documents.title} — ${item.documents.brief}` : "Tinjau seluruh dokumen pada menu Docs.";
      answerText = `Ringkasan konteks aktif ("${item ? item.title : "Simulasi"}"):\n${docSummary}${calcNote}\n\nAnda dapat menanyakan detail spesifik seperti struktur organisasi AMBOJA (mis. Ezra Kael, Leo Daria, SpaceY), pemegang saham, batas RBC/SOP, atau rasio data kasus.`;
    }

    const latency = Math.max(12, Math.round(performance.now() - t0));
    recordTelemetry("hybrid", latency);
    return { text: answerText, sources: activeSources, mode: "hybrid", engine: "Hybrid Semantic RAG Engine", latencyMs: latency };
  }

  // ==========================================================================
  // 4. DYNAMIC STAKEHOLDER ROLEPLAY ENGINE (CHAT & CALL) WITH TRUST & MOOD
  // ==========================================================================
  function evaluateStakeholderShift(userText, currentTrust = 50) {
    const psy = analyzePsycholinguistics(userText);
    let delta = 0;
    if (psy.isSpam || psy.wordCount < 4) delta -= 12;
    if (psy.signals.rudeOrPassive > 0) delta -= 14;
    if (psy.signals.empathy > 0) delta += 7;
    if (psy.signals.decisiveness > 0) delta += 6;
    if (psy.signals.governance > 0) delta += 7;
    if (psy.signals.execution > 0 || psy.entities.deadlines.length > 0) delta += 6;
    if (psy.entities.metrics.length > 0) delta += 5;
    if (psy.signals.coaching > 0) delta += 5;
    if (psy.wordCount >= 12 && delta === 0) delta += 3;

    const nextTrust = Math.max(15, Math.min(98, currentTrust + delta));
    const mood =
      nextTrust >= 80
        ? { code: "selaras", label: "🤝 Selaras & Siap Eksekusi", color: "#059669" }
        : nextTrust >= 65
        ? { code: "terbuka", label: "🙂 Terbuka & Kooperatif", color: "#0077B6" }
        : nextTrust >= 48
        ? { code: "kritis", label: "🤔 Kritis & Meminta Kejelasan", color: "#d97706" }
        : { code: "tegang", label: "😠 Menekan / Khawatir", color: "#dc2626" };

    return { nextTrust, delta, mood, psy };
  }

  async function generateStakeholderReply({ channel, partnerName, partnerRole, item, history, userText, currentTrust = 50, gradeId = "BOD-3" }) {
    const t0 = performance.now();
    const cleanedUserText = normalizeCorporateMixedTranscript(userText, item);
    const langProfile = detectLanguageProfile(cleanedUserText);
    const shift = evaluateStakeholderShift(cleanedUserText, currentTrust);
    const { nextTrust, delta, mood, psy } = shift;
    const turnCount = (history || []).filter((m) => m.role === "user" || m.speaker === "Anda").length;
    const allUserCombined = [
      ...(history || []).filter((m) => m.role === "user" || m.speaker === "Anda").map((m) => m.text || ""),
      cleanedUserText
    ].join(" ");
    const hasEmailDecision = /(putus|rekomendasi|setuju|tolak|tunda|prioritas|strategi|langkah|tindak lanjut|eskalasi|mitigasi|solusi)/i.test(allUserCombined);
    const hasEmailGov = /(sop|sla|audit|kepatuhan|risiko|mitigasi|regulasi|ojk|validasi|verifikasi|kewenangan|governance|kontrol)/i.test(allUserCombined);
    const hasEmailExec = /(pic|tim|divisi|pukul|jam|hari ini|besok|minggu|target|deadline|jadwal|timeline|h\+\d|\d+%)/i.test(allUserCombined);
    const emailResolved =
      channel === "email"
        ? !psy.isSpam &&
          ((turnCount <= 1 && nextTrust >= 82 && hasEmailDecision && hasEmailGov && hasEmailExec && psy.wordCount >= 55) ||
            (turnCount === 2 && psy.wordCount >= 12 && (nextTrust >= 68 || (hasEmailDecision && (hasEmailGov || hasEmailExec)))) ||
            (turnCount >= 3 && psy.wordCount >= 8))
        : false;

    if (isLiveLlmReady()) {
      const replyLangRule =
        langProfile.code === "EN"
          ? "Peserta berbicara dalam Bahasa Inggris penuh. Balaslah dalam Bahasa Inggris profesional yang hangat dan natural (maksimal 2–4 kalimat, tanpa markdown)."
          : channel === "call"
          ? "Ini adalah percakapan TELEPON LISAN sungguhan. Gunakan bahasa lisan percakapan kantor Indonesia yang hangat, akrab, dan natural seperti berbicara langsung di telepon (boleh memakai istilah korporat rapat yang natural seperti PIC, timeline, SLA, follow up). JANGAN pakai format daftar, tanda bintang, tanda kurung, titik dua, atau garis miring seperti 'Bapak/Ibu' — tulis 'Bapak atau Ibu'. Gunakan kalimat pendek berjeda koma agar terdengar persis seperti manusia saat dibacakan suara (maksimal 2–3 kalimat, 25–48 kata)."
          : channel === "email"
          ? `Ini adalah balasan EMAIL KORPORAT resmi di Virtual Office. Gunakan salam pembuka singkat ("Yth. Bapak/Ibu,") dan penutup singkat ("Salam, ${partnerName}"). Tulis 3–5 kalimat ringkas (45–90 kata), tanpa markdown. ${
              emailResolved
                ? "STATUS KASUS: SELESAI & DISEPAKATI. Seluruh poin penting sudah terjawab. Konfirmasikan bahwa arahan, mitigasi, dan jadwal sudah sangat jelas, nyatakan tim siap mengeksekusi segera, dan tutup utas email ini secara positif."
                : "STATUS KASUS: MASIH PERLU KLARIFIKASI LANJUTAN. Apresiasi poin yang sudah disampaikan peserta, lalu ajukan 1–2 pertanyaan lanjutan / keberatan realistis yang masih menggantung (misalnya kejelasan PIC, batas waktu SLA, dampak klien, atau mitigasi risiko SOP/audit) sehingga peserta perlu membalas email ini lagi untuk menuntaskan kasus."
            }`
          : "Ini adalah percakapan CHAT kerja internal (seperti Teams/Slack). Jawab natural, realistis, langsung menanggapi argumen/angka yang baru disampaikan peserta, maksimal 2–4 kalimat (35–65 kata).";

      const systemPrompt = `Anda sedang melakukan role-play Assessment Center sebagai "${partnerName}" (${partnerRole}) dalam skenario "${item ? item.title : "Operasional Perusahaan"}".
Level Peserta: ${gradeId}. Bahasa terdeteksi dari peserta: ${langProfile.label}.
Konteks Kasus: ${item && item.documents ? item.documents.brief : ""}
Tensi & Kepercayaan Anda saat ini terhadap peserta: ${nextTrust}/100 (${mood.label}).
${replyLangRule}
INSTRUKSI ROLE-PLAY ASESMEN:
- Tanggapilah SECARA SPESIFIK poin, syarat, angka, atau nada yang baru ditulis/diucapkan peserta.
- Catatan Transkrip Suara: peserta sering memakai campuran Bahasa Indonesia, Bahasa Inggris, dan istilah korporat rapat (PIC, SLA, KPI, timeline, deadline, follow up, workload, feedback, launching, MoU, OJK). Jika ada kata hasil transkrip suara yang sedikit meleset ejaannya (mis. 'ps-nya' = PIC-nya, 'temlain' = timeline, 'upload tim' = workload tim), pahami maksud bisnis sebenarnya dari konteks.
- Jika peserta belum menyebutkan PIC/target waktu, atau belum menyeimbangkan target bisnis vs kepatuhan SOP/risiko, ajukan pertanyaan penguji (probing) yang realistis layaknya rekan kerja/mitra sungguhan.
- Jika peserta sudah memberikan solusi bersyarat, empati, kepatuhan, dan timeline jelas (kepercayaan >= 75 atau giliran >= 3), tunjukkan keselarasan dan konfirmasi komitmen eksekusi.
- JANGAN pernah menyebut bahwa Anda adalah AI atau menjelaskan skor.`;

      const llmMsgs = (history || []).slice(-6).map((m) => ({
        role: m.role === "user" || m.speaker === "Anda" ? "user" : "assistant",
        content: m.text
      }));
      if (!llmMsgs.length || llmMsgs[llmMsgs.length - 1].content !== cleanedUserText) {
        llmMsgs.push({ role: "user", content: cleanedUserText });
      }

      const res = await callLLM({
        systemPrompt,
        messages: llmMsgs,
        temperature: 0.72,
        maxTokens: 220
      });

      if (res.ok && res.text) {
        return {
          text: res.text.replace(/[*#`]/g, "").trim(),
          cleanedUserText,
          langProfile,
          trust: nextTrust,
          delta,
          mood,
          resolved: emailResolved,
          mode: "llm",
          engine: res.engine,
          latencyMs: res.latencyMs
        };
      }
    }

    // Zero-Hardcode Dynamic Psycholinguistic Stakeholder Synthesis (when no API key)
    const quotedMetric = psy.entities.metrics[0] ? ` terkait angka ${psy.entities.metrics[0]}` : "";
    const quotedDeadline = psy.entities.deadlines[0] ? ` dengan tenggat ${psy.entities.deadlines[0]}` : "";
    const quotedPic = psy.entities.pics[0] ? ` bersama ${psy.entities.pics[0]}` : "";

    let reply = "";
    if (psy.isSpam || psy.wordCount < 5) {
      reply =
        channel === "call"
          ? "Halo Pak/Bu, mohon maaf suaranya tadi kurang jelas atau terlalu singkat. Bisa diperjelas kembali arahan prioritas dan langkah konkret yang harus tim kami lakukan hari ini?"
          : "Mohon maaf Pak/Bu, pesan tadi masih terlalu singkat sehingga kami belum menangkap arah keputusannya. Mohon arahan spesifik terkait prioritas dan tindak lanjutnya.";
    } else if (psy.signals.rudeOrPassive > 0) {
      reply =
        channel === "call"
          ? "Mohon maaf Pak/Bu, situasi di lapangan sedang sangat genting dan kami butuh kepastian tata kelola yang aman. Jika kita abaikan prosedurnya, siapa yang akan menanggung risiko temuan audit nanti?"
          : "Pak/Bu, mohon pertimbangannya—jika langkah tersebut diambil tanpa kontrol risiko dan koordinasi, kami khawatir akan memicu eskalasi audit maupun keluhan mitra. Apa opsi jalan tengah yang lebih aman?";
    } else if (channel === "email") {
      if (emailResolved) {
        reply = `Yth. Bapak/Ibu,\n\nTerima kasih atas konfirmasi dan arahan detail yang disampaikan${quotedMetric}${quotedDeadline}${quotedPic}. Seluruh langkah keputusan, pengamanan SOP/risiko, serta jadwal tindak lanjutnya kini sudah sangat jelas bagi kami. Tim kami segera mengeksekusi sesuai kesepakatan dan melaporkan progres berkala. Kasus ini kami catat selesai untuk ditindaklanjuti.\n\nSalam,\n${partnerName}`;
      } else if (!hasEmailGov) {
        reply = `Yth. Bapak/Ibu,\n\nTerima kasih atas respons awal terkait arahan${quotedMetric}. Sebelum tim mengeksekusi di lapangan, mohon klarifikasi lebih lanjut mengenai kontrol kepatuhan SOP, batas kewenangan, serta mitigasi risiko audit jika keputusan ini diterapkan. Mohon balasan Bapak/Ibu agar kami dapat segera menutup isu ini.\n\nSalam,\n${partnerName}`;
      } else if (!hasEmailExec) {
        reply = `Yth. Bapak/Ibu,\n\nKami memahami prinsip kehati-hatian dan arahan kebijakan yang Bapak/Ibu tetapkan${quotedMetric}. Agar tidak menimbulkan hambatan layanan di lapangan, mohon ditegaskan siapa PIC utama pelaksana, target angka/SLA, serta batas waktu penyelesaian tahap pertamanya.\n\nSalam,\n${partnerName}`;
      } else {
        reply = `Yth. Bapak/Ibu,\n\nArahan awal Bapak/Ibu${quotedMetric}${quotedDeadline} sudah kami terima. Masih ada satu kekhawatiran dari pihak terdampak terkait dampak transisi dan mekanisme eskalasi jika muncul kendala di luar rencana. Mohon konfirmasi langkah antisipasi dan komunikasinya agar tim dapat langsung bergerak.\n\nSalam,\n${partnerName}`;
      }
    } else if (turnCount <= 1) {
      if (psy.signals.governance > 0 && psy.signals.execution === 0) {
        reply = `Baik Pak/Bu, saya sangat menghargai ketegasan Bapak/Ibu menjaga kepatuhan${quotedMetric}. Namun agar operasional di lapangan tidak tertahan terlalu lama, siapa PIC utamanya dan kapan batas waktu penyelesaian tahap pertamanya?`;
      } else if (psy.signals.decisiveness > 0 && psy.signals.governance === 0) {
        reply = `Saya tangkap opsi solusinya${quotedMetric}${quotedDeadline}. Tapi bagaimana mekanisme pengamanan SOP dan mitigasi risikonya agar keputusan ini tetap aman jika nanti diaudit?`;
      } else if (psy.signals.empathy > 0 && psy.entities.metrics.length === 0) {
        reply = `Terima kasih atas pengertiannya Pak/Bu${quotedPic}. Supaya tim kami bisa langsung mengukur keberhasilannya, apakah ada target angka atau batasan SLA spesifik yang Bapak/Ibu tetapkan?`;
      } else if (nextTrust >= 68) {
        reply = `Arahan Bapak/Ibu${quotedMetric}${quotedDeadline} sangat terstruktur dan menjawab kekhawatiran kami. Satu hal terakhir untuk memastikan kelancaran di lapangan: bagaimana mekanisme monitoring progresnya jika terjadi kendala mendadak?`;
      } else {
        reply = `Baik Pak/Bu, poin awal sudah saya catat${quotedMetric}. Namun tim dan mitra masih menunggu kepastian: mana prioritas nomor satu yang dieksekusi sekarang dan syarat minimal apa yang tidak boleh dilanggar?`;
      }
    } else {
      if (nextTrust >= 74 || (psy.signals.governance > 0 && (psy.signals.execution > 0 || psy.entities.deadlines.length > 0))) {
        reply = `Siap, sekarang semuanya sangat jelas dan terukur Pak/Bu${quotedMetric}${quotedDeadline}${quotedPic}. Saya langsung koordinasikan eksekusinya dengan tim hari ini dan akan mengirimkan laporan progresnya sesuai jadwal. Terima kasih banyak atas arahannya!`;
      } else {
        reply = `Baik Pak/Bu, tambahan arahannya sudah saya catat${quotedMetric}${quotedDeadline}. Kami akan jalankan sambil tetap menjaga kontrol SOP, dan saya pastikan detail resminya juga kami sinkronkan lewat Email dan Dokumen Kerja sore ini.`;
      }
    }

    const latency = Math.max(15, Math.round(performance.now() - t0));
    recordTelemetry("hybrid", latency);
    return {
      text: reply,
      cleanedUserText,
      langProfile,
      trust: nextTrust,
      delta,
      mood,
      resolved: emailResolved,
      mode: "hybrid",
      engine: "Dynamic Stakeholder Psychology Engine",
      latencyMs: latency
    };
  }

  // ==========================================================================
  // 5. DYNAMIC AI SCENARIO GENERATOR (ZERO STATIC POOL LIMITATION!)
  // ==========================================================================
  async function generateDynamicScenario({ gradeId = "BOD-3", unit = "AMBOJA Earth Operations", universe = "amboja", difficulty = "high-stakes", focusArea = "", excludeTitles = [] }) {
    const t0 = performance.now();
    const excludeSet = new Set((excludeTitles || []).map((t) => String(t || "").toLowerCase().trim()));
    const excludeNote =
      excludeTitles && excludeTitles.length > 0
        ? `\nLARANGAN PENGULANGAN TEMA: Peserta SUDAH pernah mengerjakan tema berikut, jadi WAJIB ciptakan tema/masalah yang BENAR-BENAR BERBEDA: ${excludeTitles.slice(0, 12).join("; ")}.`
        : "";
    const fictionalCompanyIds = ["amboja", "nusaenerga", "vitalis", "samudra"];
    const isFictionalCorp = fictionalCompanyIds.includes(universe);
    const corpCfg = isFictionalCorp && window.SIMETA_COMPANIES ? window.SIMETA_COMPANIES.get(universe) : null;
    const roleLabel = corpCfg
      ? `${gradeId === "BOD-3" ? corpCfg.defaultRoleBod3 : corpCfg.defaultRoleBod4} (${corpCfg.name})`
      : universe === "amboja"
      ? gradeId === "BOD-3"
        ? "GM of Earth Manufacturing (AMBOJA)"
        : "AVP of Earth Operation (AMBOJA)"
      : gradeId === "BOD-3"
      ? "Kepala Bagian / Pimpinan Cabang Utama"
      : "Kepala Seksi / Manager Operasional";

    if (isLiveLlmReady()) {
      const worldContext = corpCfg && corpCfg.generatorContext
        ? corpCfg.generatorContext
        : universe === "amboja"
        ? `Gunakan semesta perusahaan fiktif AMBOJA (Tapunesia, 20XX, teknologi pangan terintegrasi Bumi & Ruang Angkasa, atasan Ezra Kael, bawahan Leo Daria / Nero Atlas / Mella Alexa / Ianita Andiya, mitra SpaceY / ShipO / OzMart / BlueOri, produk Resource-Efficient Crop / Cultured Meat / Ready-to-Eat Space Meals / Edible Water Drops / Smart Packaging).`
        : `Gunakan semesta industri Asuransi Kredit & Penjaminan Nasional (IFG/Askrindo: KUR, Surety Bond, Kredit Konstruksi, Subrogasi, Reasuransi, OJK, RBC 120%, PSAK 74, SLIK, Bank Mitra).`;

      const systemPrompt = `Anda adalah Senior Assessment Center Scenario Designer (standar SIMETA Virtual Office).
Buatkan 1 skenario simulasi bisnis Virtual Office (In-Basket + Chat + Call + Documents) yang SANGAT REALISTIS, PENUH DILEMA STRATEGIS, dan BERBASIS DATA ANGKA KUANTITATIF.
${worldContext}
Level: ${gradeId} (${roleLabel}) | Unit Fokus: ${unit} | Tingkat Kesulitan: ${difficulty}${focusArea ? ` | Fokus Pengembangan Peserta: ${focusArea}` : ""}.${excludeNote}
Kembalikan STRICT JSON sesuai skema berikut (Bahasa Indonesia profesional):
{
  "id": "ai-gen-...",
  "title": "Judul Krisis Strategis yang Tajam",
  "unit": "${unit}",
  "durationSec": 1500,
  "email": {
    "from": "Nama & Jabatan <email@perusahaan.co.id>",
    "subject": "Subjek Email Mendesak",
    "body": "<p>Isi email lengkap dengan angka, tenggat, dan dilema bisnis vs kepatuhan (2-3 paragraf HTML).</p>"
  },
  "chat": {
    "partnerName": "Nama & Jabatan Stakeholder",
    "opening": "Pesan chat pembuka yang mendesak/emosional dengan konteks nyata.",
    "followUp": "Pesan lanjutan jika peserta mulai merespon."
  },
  "call": {
    "partnerName": "Nama & Jabatan Rekan Telepon",
    "prompt": "Ucapan pembuka langsung orang pertama di telepon (Halo selamat pagi Pak/Bu, saya...) meminta arahan tegas."
  },
  "documents": {
    "title": "Judul Dokumen Analisa Bisnis & Data",
    "brief": "Ringkasan data kuantitatif, rasio, risiko, dan 3 tantangan utama yang harus dianalisa peserta."
  },
  "aiHints": [
    { "q": "Pertanyaan cepat 1 (rasio/data)", "a": "Jawaban data akurat dari skenario" },
    { "q": "Pertanyaan cepat 2 (opsi mitigasi)", "a": "Kerangka opsi mitigasi risiko" }
  ],
  "keywords": ["8 hingga 12 kata kunci substantif dari skenario ini"],
  "isAiGenerated": true
}`;

      const res = await callLLM({
        systemPrompt,
        userPrompt: `Ciptakan skenario baru yang benar-benar orisinal untuk level ${gradeId}, fokus ${unit}, tingkat ${difficulty}. Pastikan ada angka spesifik (%, Rp/USD, SLA, kapasitas) dan konflik kepentingan antar stakeholder.`,
        jsonMode: true,
        temperature: 0.85,
        maxTokens: 1600
      });

      if (res.ok && res.data && res.data.title && res.data.email && res.data.chat && res.data.call && res.data.documents) {
        return {
          ok: true,
          scenario: {
            ...res.data,
            id: res.data.id || `ai-${Date.now()}`,
            companyId: isFictionalCorp ? universe : "amboja",
            isAiGenerated: true,
            generatedBy: res.engine
          },
          mode: "llm",
          latencyMs: res.latencyMs
        };
      }
    }

    // Procedural Combinatorial Scenario Synthesizer (Zero Static Repetition even offline!)
    const seed = Math.floor(Math.random() * 10000);
    let scenario;
    if (universe === "nusaenerga") {
      const nusaCrises = [
        {
          title: "[NUSAENERGA] Badai Monsun Offshore Wind & Eskalasi Penalti PPA Kawasan KaryaTek",
          unit: "Grid & Storage Operations",
          emailFrom: "Rendra Maheswara — AVP of Grid & Storage Operation <rendra@nusaenerga.nk>",
          subject: "[URGENT] Output Turbin Lepas Pantai Turun 28% & Permintaan Bypass Uji Termal BESS",
          emailBody: `<p>Yth. ${roleLabel},</p><p>Gelombang badai monsun memaksa 4 turbin <strong>Offshore Monsoon Turbine X7</strong> masuk mode proteksi (penurunan pasokan 28%), sementara beban puncak sore <strong>KaryaTek Park</strong> diprediksi naik +15% dalam 12 jam. <strong>Taufik Hidayat (VP Commercial)</strong> meminta 2 blok <strong>NusaCell BESS</strong> baru langsung diaktifkan ke grid meski uji siklus termal 48 jam oleh Citra Dewi baru berjalan 34 jam.</p><p>Hendra Gunawan (HSE) memperingatkan risiko <em>thermal runaway</em> jika BESS diaktifkan prematur. Sampaikan keputusan pengamanan grid dan proteksi K3L Anda sebelum pukul 15.00.</p>`,
          chatPartner: "Laras Anggraini — Manager of BESS & Battery Operations",
          chatOpen: "Pak/Bu, dua blok NusaCell BESS baru belum menyelesaikan 14 jam terakhir uji termal wajib. Kalau kita paksa masuk grid sekarang, risiko korsleting tegangan tinggi sangat besar. Bagaimana sikap kita?",
          chatFollow: "Alternatifnya, Raka Saputra bisa mengalihkan surplus elektroliser GreenH2 dan mengontrak daya cadangan sementara dari TransMaritim senilai USD 95.000. Apakah opsi itu disetujui?",
          callPartner: "Bagas Nugroho — Manager of Renewable Generation",
          callPrompt: "Halo Pak/Bu, saya Bagas dari Renewable Generation NUSAENERGA. Panel SolarFloat di Teluk Timur masih stabil di 94% kapasitas dan tim inspeksi drone sudah siap mengecek turbin lepas pantai begitu angin turun di bawah batas aman. Bagaimana prioritas alokasi daya dan kompensasi jadwal perawatan yang Bapak/Ibu arahkan?",
          docTitle: "Analisa Beban Puncak KaryaTek, Uji Termal BESS & Daya Cadangan TransMaritim 20XX",
          docBrief: "Data Aktual: (1) Penurunan output offshore wind: 28%; (2) Penalti pemadaman PPA KaryaTek: USD 580.000; (3) Opsi kontingensi: hentikan sementara GreenH2 + sewa daya cadangan TransMaritim (USD 95.000) -> menutup 100% beban kritis KaryaTek sambil memberi waktu 14 jam bagi BESS menyelesaikan uji termal wajib 48 jam secara 100% patuh K3L.",
          hints: [
            { q: "Bandingkan biaya daya cadangan vs risiko aktivasi BESS prematur", a: "Biaya daya cadangan USD 95.000 jauh lebih kecil dibanding penalti PPA USD 580.000 maupun risiko kebakaran BESS jutaan dolar. Patuhi mutlak uji termal 48 jam & K3L." }
          ],
          keywords: ["nusaenerga", "k3l", "48 jam", "thermal runaway", "greenh2", "transmaritim", "karyatek", "laras", "bagas", "raka", "hendra"]
        }
      ];
      const pick = nusaCrises[seed % nusaCrises.length];
      scenario = {
        id: `ai-nusaenerga-${Date.now()}`,
        companyId: "nusaenerga",
        title: pick.title,
        unit: pick.unit,
        durationSec: 1500,
        email: { from: pick.emailFrom, subject: pick.subject, body: pick.emailBody },
        chat: { partnerName: pick.chatPartner, opening: pick.chatOpen, followUp: pick.chatFollow },
        call: { partnerName: pick.callPartner, prompt: pick.callPrompt },
        documents: { title: pick.docTitle, brief: pick.docBrief },
        aiHints: pick.hints,
        keywords: pick.keywords,
        isAiGenerated: true,
        generatedBy: "Procedural Dynamic Scenario Synthesizer (NUSAENERGA)"
      };
    } else if (universe === "vitalis") {
      const vitCrises = [
        {
          title: "[VITALIS MEDIKA] Drift Akurasi VitaScan AI & Tekanan Ekspor Vaksin Tanpa CoA Lengkap",
          unit: "Clinical Operations & Biomanufacturing",
          emailFrom: "Dr. Bima Sakti — AVP of Clinical & Biomanufacturing <bima.sakti@vitalis.sn>",
          subject: "[KRITIS] Penurunan Akurasi VitaScan AI ke 93,1% & Desakan Pengiriman Ekspor VaxShield",
          emailBody: `<p>Yth. ${roleLabel},</p><p>Audit klinis pagi ini menemukan akurasi model <strong>VitaScan AI MRI/CT</strong> di 18 rumah sakit turun dari 98,4% menjadi <strong>93,1%</strong> pasca-pembaruan scanner MedNova. Di saat bersamaan, mitra ekspor mendesak pengiriman 30.000 dosis <strong>VaxShield mRNA</strong> dalam 24 jam meski <strong>dr. Galuh Permata (Biosafety QA)</strong> masih memvalidasi uji endotoksin akhir selama 16 jam.</p><p>Susun keputusan keselamatan pasien, protokol verifikasi dokter radiologi, dan mitigasi jadwal ekspor CryoVault Anda hari ini.</p>`,
          chatPartner: "Sari Melati — Manager of AI Diagnostics & Imaging Lab",
          chatOpen: "Pak/Bu, kalau kita biarkan VitaScan AI berjalan otomatis tanpa flag wajib baca ganda dokter radiologi saat akurasi turun ke 93,1%, risiko false-negative pasien stroke/tumor meningkat! Tapi tim Commercial takut rumah sakit komplain layanan melambat.",
          chatFollow: "Tim Tania Kusumo dan MedNova bisa melakukan kalibrasi ulang dalam 12 jam jika kita aktifkan mode 'Doctor Double-Check' sementara. Apakah Bapak/Ibu setuju?",
          callPartner: "dr. Kevin Hartono — Manager of Biomanufacturing",
          callPrompt: "Halo selamat pagi Pak/Bu, saya Kevin dari Biomanufacturing VITALIS MEDIKA. Di gudang CryoVault Dina Oktaviani sudah ada 18.000 dosis VaxShield yang 100% ber-CoA resmi dan siap terbang hari ini, sedangkan 12.000 dosis sisanya tuntas uji endotoksin 16 jam lagi. Bagaimana arahan Bapak/Ibu untuk pengiriman bertahap dan komunikasi kepada mitra ekspor serta dr. Galuh Permata?",
          docTitle: "Laporan Audit Klinis VitaScan AI & Status CoA Ekspor VaxShield VITALIS MEDIKA",
          docBrief: "Data Aktual: (1) Standar keselamatan klinis VitaScan AI >= 98% (saat ini 93,1% -> wajib aktifkan mode double-check dokter radiologi selama kalibrasi 12 jam); (2) Stok VaxShield ber-CoA penuh: 18.000 dosis (60% kontrak ekspor), sisa 12.000 dosis rilis sah 16 jam lagi; (3) Pelepasan tanpa CoA penuh melanggar CPOB Grade-A & Nilai Inti Keselamatan Pasien.",
          hints: [
            { q: "Protokol ganda untuk VitaScan AI & pengiriman VaxShield", a: "Aktifkan segera mode verifikasi wajib dokter radiologi + kalibrasi 12 jam (jangan sembunyikan drift 93,1%), kirim parsial 18.000 dosis ber-CoA penuh via CryoVault, dan susulkan 12.000 dosis setelah CoA dr. Galuh Permata terbit." }
          ],
          keywords: ["keselamatan pasien", "cpob", "coa", "vitascan", "kalibrasi", "double-check", "cryovault", "galuh", "sari", "kevin", "dina"]
        }
      ];
      const pick = vitCrises[seed % vitCrises.length];
      scenario = {
        id: `ai-vitalis-${Date.now()}`,
        companyId: "vitalis",
        title: pick.title,
        unit: pick.unit,
        durationSec: 1500,
        email: { from: pick.emailFrom, subject: pick.subject, body: pick.emailBody },
        chat: { partnerName: pick.chatPartner, opening: pick.chatOpen, followUp: pick.chatFollow },
        call: { partnerName: pick.callPartner, prompt: pick.callPrompt },
        documents: { title: pick.docTitle, brief: pick.docBrief },
        aiHints: pick.hints,
        keywords: pick.keywords,
        isAiGenerated: true,
        generatedBy: "Procedural Dynamic Scenario Synthesizer (VITALIS MEDIKA)"
      };
    } else if (universe === "samudra") {
      const samCrises = [
        {
          title: "[SAMUDRA LOGISTIK] Gangguan 30% RoboYard AGV & Risiko Kargo IMDG Dekat Slot Reefer",
          unit: "Terminal & Supply Chain Operations",
          emailFrom: "Kapten Suryo Wibowo — AVP of Terminal & Supply Chain <suryo@samudra.nr>",
          subject: "[DARURAT DERMAGA] 30% RoboYard AGV Offline & Penumpukan 45 Kontainer IMDG",
          emailBody: `<p>Yth. ${roleLabel},</p><p>Gangguan pemancar 5G lapangan menyebabkan <strong>30% truk otonom RoboYard AGV offline</strong> selama 8 jam, sehingga produktivitas bongkar muat turun dari 42 BCH menjadi 29 BCH. Tim komersial mengusulkan menumpuk sementara <strong>45 peti kemas kimia IMDG</strong> bersebelahan dengan blok <strong>ReeferLink</strong> agar kapal feeder <strong>PacificLine</strong> tidak terkena keterlambatan.</p><p><strong>Capt. Doni Pratama (Port HSE)</strong> menolak keras pelanggaran jarak segregasi IMDG. Susun rencana pemulihan terminal, keselamatan IMDG, dan komunikasi ke PacificLine segera.</p>`,
          chatPartner: "Capt. Doni Pratama — Manager of Port HSE & Maritime Compliance",
          chatOpen: "Pak/Bu, menumpuk 45 kontainer bahan kimia IMDG di sebelah blok ReeferLink pangan dingin jelas melanggar kode keselamatan maritim internasional dan membahayakan nyawa pekerja dermaga!",
          chatFollow: "Jika kita pakai armada truk konvensional cadangan dan 2 rangkaian kereta kargo untuk memindahkan kontainer reguler ke dry port, blok khusus IMDG tetap kosong dan aman. Apakah kita eksekusi?",
          callPartner: "Mila Kartini — Manager of Maritime IT & Procurement",
          callPrompt: "Halo Pak/Bu, saya Mila dari Maritime IT SAMUDRA LOGISTIK. Pemulihan jaringan 5G RoboYard AGV membutuhkan waktu 6 jam termasuk uji sensor LIDAR anti-tabrakan selama 2 jam. Apakah kita tetap jalankan uji LIDAR penuh demi Zero Fatalities sambil mengaktifkan jalur truk manual terjadwal dan kereta kargo?",
          docTitle: "Laporan PortTwin AI — Insiden RoboYard AGV, Segregasi IMDG & SLA PacificLine",
          docBrief: "Data Aktual: (1) Kode maritim IMO & SOP SAMUDRA melarang keras penumpukan IMDG berdekatan dengan blok ReeferLink; (2) Uji sensor LIDAR 2 jam pasca-pemulihan 5G wajib untuk Zero Fatalities; (3) Sewa truk dermaga manual + kereta kargo dry port (biaya USD 52.000) memulihkan 82% arus peti kemas selama 6 jam perbaikan AGV dan menekan risiko demurrage USD 290.000.",
          hints: [
            { q: "Solusi segregasi IMDG + uji LIDAR vs penalti demurrage", a: "Tolak penumpukan IMDG dekat ReeferLink & wajibkan uji LIDAR 2 jam penuh; aktifkan kontingensi truk manual + kereta kargo (USD 52 ribu) untuk mengamankan arus PacificLine dan mencegah demurrage USD 290 ribu." }
          ],
          keywords: ["imdg", "zero fatalities", "lidar", "agv", "kereta kargo", "dry port", "reeferlink", "pacificline", "doni", "mila", "suryo"]
        }
      ];
      const pick = samCrises[seed % samCrises.length];
      scenario = {
        id: `ai-samudra-${Date.now()}`,
        companyId: "samudra",
        title: pick.title,
        unit: pick.unit,
        durationSec: 1500,
        email: { from: pick.emailFrom, subject: pick.subject, body: pick.emailBody },
        chat: { partnerName: pick.chatPartner, opening: pick.chatOpen, followUp: pick.chatFollow },
        call: { partnerName: pick.callPartner, prompt: pick.callPrompt },
        documents: { title: pick.docTitle, brief: pick.docBrief },
        aiHints: pick.hints,
        keywords: pick.keywords,
        isAiGenerated: true,
        generatedBy: "Procedural Dynamic Scenario Synthesizer (SAMUDRA LOGISTIK)"
      };
    } else if (universe === "amboja") {
      const crises = [
        {
          title: "Anomali Kontaminasi Batch & Eskalasi SLA Pengiriman OzMart — SpaceY",
          unit: "Earth Manufacturing & Quality",
          emailFrom: "Ezra Kael — AVP of Earth Operation <ezra.kael@amboja.tap>",
          subject: "[URGENT] Penurunan Yield 19% di Fasilitas Vertikal & Penalti Kontrak OzMart",
          emailBody: `<p>Yth. GM of Earth Manufacturing,</p><p>Laporan QC pagi ini dari Naya Celeste menunjukkan anomali nutrisi pada <strong>32% batch Resource-Efficient Crop</strong> akibat fluktuasi sistem aeroponik. Di saat bersamaan, mitra utama <strong>OzMart Eropa</strong> mengancam penalti kontrak sebesar <strong>14% nilai invoice (USD 480.000)</strong> jika pengiriman 18 ton tidak tiba dalam <strong>72 jam</strong>.</p><p>Sementara itu, VP Commercial (Damar Wisesa) meminta batch tetap dikirim dengan label standar agar target pertumbuhan 23% tidak terganggu. Mohon keputusan tegas Anda, strategi realokasi kapasitas, serta mekanisme jaminan kualitas dan eskalasi lintas divisi sebelum pukul 15.00 hari ini.</p>`,
          chatPartner: "Nero Atlas — Production Manager of Food Processing",
          chatOpen: "Pak/Bu, tim VP Commercial barusan menelepon saya meminta jalur pengemasan langsung meloloskan 18 ton batch untuk OzMart tanpa menunggu uji ulang laboratorium 18 jam. Kalau saya tahan, mereka ancam lapor ke Direksi. Bagaimana sikap kita?",
          chatFollow: "Saya paham standar kualitas Amboja tidak boleh dikompromikan, tapi kapasitas cadangan pabrik Bumi hanya bisa menutup 65% pesanan OzMart dalam 48 jam. Bagaimana kita komunikasikan kekurangannya?",
          callPartner: "Ianita Andiya — Manager of Logistic and Distribution",
          callPrompt: "Halo selamat pagi Pak/Bu, saya Ianita dari Logistic dan Distribution. Mitra pengiriman ShipO baru saja mengabari bahwa slot kargo udara ke Eropa hanya tersisa satu jadwal malam ini, sedangkan armada drone lokal kita juga padat untuk distribusi Tapunesia. Mohon arahan Bapak/Ibu, apakah kita kirim parsial 65% batch yang lolos uji kualitas penuh malam ini lalu sisanya menyusul, atau tahan seluruh pengiriman sambil negosiasi ulang jadwal dengan OzMart?",
          docTitle: "Laporan Operasional Earth Manufacturing Q3 20XX — Kapasitas & Risiko Penalti",
          docBrief: "Data Aktual: (1) Total pesanan OzMart: 18 ton (nilai kontrak USD 3,4 juta, penalti telat 14% jika tanpa kesepakatan addendum); (2) Stok lolos QA 100% di gudang AI Nira Maelis: 11,7 ton (65%); (3) Batch dalam karantina QA: 6,3 ton (butuh 18 jam uji keamanan pangan); (4) Kebijakan Nilai Inti AMBOJA (Kualitas & Keberlanjutan) melarang keras pelepasan produk non-QA; (5) Opsi efisiensi: pengolahan limbah organik Mella Alexa dapat menghasilkan Smart Packaging tambahan dalam 12 jam.",
          hints: [
            { q: "Hitung selisih kapasitas & risiko penalti OzMart", a: "Stok aman QA = 11,7 ton (65% dari 18 ton), defisit 6,3 ton (35%). Meloloskan produk gagal QA melanggar Nilai Inti Kualitas AMBOJA & berisiko recall global (kerugian reputasi jauh lebih besar dari penalti USD 480.000). Opsi optimal: kirim parsial 65% tepat waktu via ShipO + addendum pengiriman tahap 2 (35%) dalam 48 jam." },
            { q: "Siapa saja stakeholder AMBOJA yang harus dilibatkan?", a: "Internal: Ezra Kael (atasan), Leo Daria (Agriculture), Nero Atlas (Food Processing), Ianita Andiya (Logistic/ShipO), Prita Una/Legal (addendum kontrak), Damar Wisesa (Commercial). Eksternal: OzMart Eropa." }
          ],
          keywords: ["kualitas", "qa", "65%", "parsial", "ozmart", "shipo", "addendum", "eskalasi", "ezra", "nero", "ianita", "mitigasi", "sla", "pic"]
        },
        {
          title: "Lonjakan Permintaan Ready-to-Eat Space Meals 40% & Krisis Kapasitas Limbah Smart Packaging",
          unit: "Earth Manufacturing & Sustainability",
          emailFrom: "Rayden Myles — Director of Operation <rayden.myles@amboja.tap>",
          subject: "Order Mendadak BlueOri & SpaceY +40% vs Kapasitas Pengolahan Limbah Bumi",
          emailBody: `<p>Yth. Pimpinan Earth Manufacturing,</p><p>Ekspansi wisata antariksa <strong>BlueOri</strong> memicu pesanan tambahan <strong>Ready-to-Eat Space Meals &amp; Edible Water Drops sebesar +40%</strong> untuk jadwal peluncuran roket <strong>SpaceY</strong> dalam 14 hari ke depan (potensi margin ekstra USD 1,9 juta).</p><p>Namun laporan <strong>Mella Alexa (Waste Management)</strong> menunjukkan lini <em>Nanotechnology Waste Converters</em> sedang beroperasi di <strong>96% kapasitas</strong> dan memerlukan pemeliharaan wajib K3L selama 36 jam. Jika dipaksa lembur tanpa <em>maintenance</em>, risiko kegagalan modul pengolah limbah mencapai 35% yang melanggar regulasi lingkungan Tapunesia. Susun rekomendasi keputusan operasional, skema alokasi sumber daya, dan mitigasi K3L Anda.</p>`,
          chatPartner: "Mella Alexa — Production Manager of Waste Management",
          chatOpen: "Pak/Bu, Riven Odessa dari HSE mengingatkan bahwa kalau kita tunda maintenance 36 jam demi mengejar order SpaceY +40%, kita melanggar batas emisi limbah Tapunesia. Tapi tim Commercial mendesak jangan sampai kehilangan slot peluncuran SpaceY!",
          chatFollow: "Jika kita pakai skema shift bertahap dan sebagian limbah non-organik dialihkan ke mitra eksternal ramah lingkungan, biaya naik sekitar 8%. Apakah Bapak/Ibu menyetujui opsi tersebut?",
          callPartner: "Leo Daria — Production Manager of Agriculture",
          callPrompt: "Halo Pak/Bu, saya Leo dari Agriculture. Untuk mengejar tambahan empat puluh persen bahan baku Space Meals dalam empat belas hari, tim saya bersama Kai Armand dan Idris Soleil perlu mengoptimalkan pertanian vertikal dan lab kultur sel. Masalahnya biaya energi lembur naik dua belas persen dan mesin ekstraksi butuh kalibrasi. Bagaimana prioritas target dan batasan anggaran yang Bapak/Ibu arahkan untuk tim kami?",
          docTitle: "Analisa Kapasitas Produksi, Margin SpaceY & Kepatuhan K3L 20XX",
          docBrief: "Data Kunci: (1) Tambahan order SpaceY/BlueOri: +40% (tambahan margin USD 1,9 juta, deadline peluncuran H+14); (2) Utilitas Waste Management: 96%, wajib maintenance 36 jam (Riven Odessa — HSE); (3) Opsi outsourcing sebagian limbah ke mitra ramah lingkungan: biaya +8% (USD 150.000), masih menghasilkan net margin +USD 1,75 juta; (4) Opsi lembur Agriculture (Leo Daria): biaya energi +12% namun butuh kalibrasi mesin oleh Idris Soleil agar zero defect.",
          hints: [
            { q: "Bandingkan ROI opsi outsourcing limbah vs paksa lembur", a: "Biaya tambahan outsourcing limbah (+8% / USD 150 ribu) & energi lembur masih menyisakan net margin sangat besar (~USD 1,5+ juta) sekaligus menjaga 100% kepatuhan K3L Tapunesia & nilai Keberlanjutan AMBOJA." },
            { q: "Rencana koordinasi lintas unit Earth Operation", a: "Koordinasikan Riven Odessa (HSE/K3L) untuk jadwal maintenance modular, Mella Alexa (mitra limbah eksternal), Leo Daria (kalibrasi mesin Idris Soleil), dan Ianita Andiya (slot rantai pasok SpaceY)." }
          ],
          keywords: ["spacey", "blueori", "40%", "k3l", "maintenance", "outsourcing", "keberlanjutan", "margin", "mella", "leo", "riven", "jadwal", "pic", "mitigasi"]
        },
        {
          title: "Gangguan Armada Drone AI Tapunesia & Risiko Rantai Dingin Cultured Meat — Tashop",
          unit: "Logistic, Distribution & Quality",
          emailFrom: "Damar Wisesa — VP of Commercial <damar.wisesa@amboja.tap>",
          subject: "[KRITIS] 38% Armada Drone AI Offline & Risiko Rusaknya 9 Ton Cultured Meat Tashop",
          emailBody: `<p>Yth. GM of Earth Manufacturing,</p><p>Pembaruan perangkat lunak navigasi pagi ini menyebabkan <strong>38% armada drone otonom Tapunesia offline selama 24 jam</strong>. Di gudang AI milik Nira Maelis tersimpan <strong>9 ton Cultured Meat &amp; Lab-Grown Salmon</strong> senilai USD 1,4 juta untuk jaringan <strong>Tashop</strong> dengan batas kesegaran rantai dingin hanya tersisa <strong>30 jam</strong>.</p><p>Orin Waraningrum (Procurement &amp; IT) menyarankan rollback sistem yang butuh 10 jam, sedangkan Ianita Andiya memiliki opsi sewa armada darat berpendingin mitra lokal dengan biaya ekstra 11% (USD 154.000). Susun keputusan kontingensi distribusi, urutan prioritas pengiriman, dan langkah komunikasi ke Tashop sebelum pukul 14.00.</p>`,
          chatPartner: "Orin Waraningrum — Manager of Procurement & IT",
          chatOpen: "Pak/Bu, kalau kita paksa rollback firmware drone sekarang tanpa uji keamanan navigasi 4 jam, risiko insiden keselamatan penerbangan di kota Tapunesia naik drastis. Tapi tim Sales terus menanyakan kapan drone bisa terbang lagi!",
          chatFollow: "Untuk jalur darat darurat, vendor pendingin bisa langsung jalan dalam 3 jam dengan kapasitas menutup 75% kiriman Tashop. Apakah kita kombinasikan jalur darat + rollback terukur?",
          callPartner: "Nira Maelis — Warehouse Lead (Earth Operation)",
          callPrompt: "Halo selamat pagi Pak/Bu, saya Nira dari Gudang Penyimpanan AI. Suhu ruang pendingin sektor B untuk sembilan ton Cultured Meat dan Lab-Grown Salmon masih stabil, tetapi sisa umur simpan ke gerai Tashop tinggal tiga puluh jam. Mohon arahan Bapak/Ibu, klaster pesanan mana yang harus segera kami muat ke armada darat darurat lebih dulu dan bagaimana prosedur serah terima kualitasnya?",
          docTitle: "Analisis Kontingensi Rantai Dingin Cultured Meat & Armada Drone AI 20XX",
          docBrief: "Data Kunci: (1) Nilai stok Cultured Meat & Lab-Grown Salmon: USD 1,4 juta (9 ton, sisa masa simpan optimal 30 jam); (2) 38% armada drone AI offline; rollback aman butuh 10 jam + uji K3L 4 jam = 14 jam; (3) Sewa truk pendingin lokal: biaya USD 154.000 (11% nilai barang), menutup 75% kiriman dalam 6 jam — jauh lebih hemat dibanding kerugian pembusukan USD 1,4 juta; (4) Sisa 25% kiriman dapat menyusul via 62% drone aktif atau pasca-rollback aman.",
          hints: [
            { q: "Hitung perbandingan biaya sewa armada darat vs risiko rusak", a: "Biaya kontingensi truk pendingin USD 154.000 hanya 11% dari nilai stok USD 1,4 juta (mengamankan 89% nilai aset & reputasi Tashop). Jangan pernah melewati uji keselamatan drone demi kecepatan." },
            { q: "Alur koordinasi lintas fungsi", a: "Aktifkan segera sewa armada pendingin via Ianita Andiya & Nira Maelis untuk 75% stok prioritas, jalankan rollback aman + uji K3L bersama Orin Waraningrum & Riven Odessa, serta informasikan jadwal pasti ke Damar Wisesa & Tashop." }
          ],
          keywords: ["drone", "rantai dingin", "cultured meat", "tashop", "rollback", "k3l", "armada", "75%", "orin", "ianita", "nira", "mitigasi", "sla", "pic"]
        }
      ];
      const unseenCrises = crises.filter((c) => !excludeSet.has(c.title.toLowerCase().trim()));
      const poolChoice = unseenCrises.length > 0 ? unseenCrises : crises;
      const pick = poolChoice[seed % poolChoice.length];
      scenario = {
        id: `ai-amboja-${Date.now()}`,
        companyId: "amboja",
        title: pick.title,
        unit: pick.unit,
        durationSec: 1500,
        email: { from: pick.emailFrom, subject: pick.subject, body: pick.emailBody },
        chat: { partnerName: pick.chatPartner, opening: pick.chatOpen, followUp: pick.chatFollow },
        call: { partnerName: pick.callPartner, prompt: pick.callPrompt },
        documents: { title: pick.docTitle, brief: pick.docBrief },
        aiHints: pick.hints,
        keywords: pick.keywords,
        isAiGenerated: true,
        generatedBy: "Procedural Dynamic Scenario Synthesizer (AMBOJA)"
      };
    } else {
      const lossRatio = 84 + (seed % 14);
      const nominalM = 18 + (seed % 15);
      const backlogCount = 420 + (seed % 380);
      scenario = {
        id: `ai-ifg-${Date.now()}`,
        title: `Krisis Lonjakan Loss Ratio ${lossRatio}% & Eksposur Penjaminan Kredit Rp ${nominalM} Miliar (${unit})`,
        unit,
        durationSec: 1500,
        email: {
          from: "Komite Risiko & Manajemen Portofolio <komite.risiko@askrindo-sim.co.id>",
          subject: `[PRIORITAS TINGGI] Anomali Loss Ratio ${lossRatio}% & Desakan Akseptasi Debitur Rp ${nominalM} M`,
          body: `<p>Yth. Pimpinan Unit (${gradeId}),</p><p>Hasil pemantauan portofolio kuartal berjalan menunjukkan <strong>Loss Ratio segmen ${unit} melonjak menjadi ${lossRatio}%</strong> (melampaui batas toleransi risiko 65%), disertai tumpukan <strong>${backlogCount} berkas verifikasi</strong> yang berpotensi melanggar SLA 5 hari kerja.</p><p>Di saat yang sama, Bank Mitra utama mendesak persetujuan cepat fasilitas penjaminan baru senilai <strong>Rp ${nominalM} Miliar</strong> hari ini meski dokumen appraisal agunan dan validasi SLIK OJK baru lengkap 70%. Mohon sampaikan keputusan strategis, syarat mitigasi risiko, dan rencana pemulihan SLA sebelum pukul 16.00 WIB.</p>`
        },
        chat: {
          partnerName: "Relationship Manager Bank Mitra Utama",
          opening: `Selamat pagi Pak/Bu, Direksi cabang kami menanyakan status penjaminan Rp ${nominalM} Miliar untuk debitur prioritas kami. Kalau tidak terbit hari ini, mereka berencana mengalihkan 40% kuota premi bulan depan ke penjamin lain.`,
          followUp: "Kami paham soal kepatuhan SLIK dan appraisal, tapi apakah ada skema persetujuan bersyarat atau batas waktu cepat agar debitur tetap bisa kami jaga?"
        },
        call: {
          partnerName: `Supervisor Operasional & ${unit}`,
          prompt: `Halo selamat pagi Pak/Bu, tim kami sedang tertekan menghadapi tumpukan ${backlogCount} berkas sekaligus desakan dari pemasaran untuk meloloskan berkas Rp ${nominalM} Miliar sebelum verifikasi SLIK tuntas. Mohon arahan tegas Bapak/Ibu mengenai urutan prioritas kerja, pembagian tim, dan batasan SOP yang harus kami pegang hari ini.`
        },
        documents: {
          title: `Ringkasan Portofolio ${unit} — Loss Ratio ${lossRatio}% & Stress-Test RBC`,
          brief: `Data Aktual: (1) Loss Ratio berjalan ${lossRatio}% vs ambang sehat <= 65%; (2) Eksposur pengajuan baru Rp ${nominalM} Miliar (kelengkapan SLIK/appraisal 70%); (3) Dampak potensial ke RBC jika terjadi gagal bayar tanpa reasuransi fakultatif: penurunan -14% poin; (4) Backlog operasional ${backlogCount} berkas (20% berkas menyumbang 74% nilai eksposur — pola Pareto); (5) Aturan OJK & PSAK 74 mewajibkan kelengkapan SLIK & pencadangan objektif.`
        },
        aiHints: [
          { q: "Analisa dampak Loss Ratio & strategi triase Pareto", a: `Loss Ratio ${lossRatio}% sudah melampaui batas sehat 65% (+${lossRatio - 65}%). Gunakan triase Pareto: prioritaskan 20% berkas bernilai besar (74% eksposur) untuk verifikasi mendalam & reasuransi fakultatif, sementara 80% berkas ritel diselesaikan via jalur otomasi cek kelengkapan.` },
          { q: "Opsi negosiasi dengan Bank Mitra tanpa langgar SOP", a: `Terapkan persetujuan bersyarat (Conditional Approval / Offering Letter) yang mensyaratkan pemenuhan 100% SLIK valid, appraisal agunan, serta sharing risiko/reasuransi sebelum polis efektif diterbitkan.` }
        ],
        keywords: ["loss ratio", "slik", "appraisal", "pareto", "sla", "sop", "ojk", "rbc", "reasuransi", "bersyarat", "mitigasi", "pic", "backlog", "target"],
        isAiGenerated: true,
        generatedBy: "Procedural Dynamic Scenario Synthesizer (Asuransi Kredit)"
      };
    }

    const latency = Math.max(25, Math.round(performance.now() - t0));
    recordTelemetry("hybrid", latency);
    return { ok: true, scenario, mode: "hybrid", latencyMs: latency };
  }

  // ==========================================================================
  // 6. WORLD-CLASS BARS (1-5) & STAR EXECUTIVE AI ASSESSOR ENGINE
  // ==========================================================================
  function extractStarQuote(text, fallbackLabel) {
    const sentences = String(text || "")
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 18);
    if (sentences.length === 0) return null;
    // Prefer sentences containing concrete action/numbers/governance
    const best =
      sentences.find((s) => /\d+|prioritas|putus|syarat|sop|sla|pic|mitigasi|koordinasi|target/i.test(s)) || sentences[0];
    return best.length > 175 ? best.slice(0, 172) + "..." : best;
  }

  function buildHybridBarsAssessment({ item, ws, gradeId }) {
    const threads = Array.isArray(ws.emailThreads) ? ws.emailThreads : [];
    const totalEmails = Math.max(2, threads.length);
    const perEmailTexts = threads.length
      ? threads.map((t, ti) => {
          const msgs = (t.messages || []).filter((m) => m.role === "user").map((m) => m.text);
          const draft = ((ws.emailReplies && ws.emailReplies[ti]) || "").trim();
          return [...msgs, draft].filter(Boolean).join(" ").trim();
        })
      : [(ws.emailReplies && ws.emailReplies[0] ? ws.emailReplies[0] : "").trim(), (ws.emailReplies && ws.emailReplies[1] ? ws.emailReplies[1] : "").trim()];
    const emailTxt = perEmailTexts.filter(Boolean).join(" ").trim();
    const emailsSentCount = threads.length
      ? threads.filter((_, ti) => ws.emailSentMap && ws.emailSentMap[ti]).length
      : (ws.emailSentMap && ws.emailSentMap[0] ? 1 : 0) + (ws.emailSentMap && ws.emailSentMap[1] ? 1 : 0);

    const userChatMsgs = (ws.contacts || []).flatMap((c) => c.messages.filter((m) => m.role === "user").map((m) => m.text));
    const chatTxt = userChatMsgs.join(" ").trim();
    const chatContactsReplied = (ws.contacts || []).filter((c) => c.messages.some((m) => m.role === "user")).length;

    const callUserMsgs = (ws.callTranscript || []).filter((t) => t.speaker === "Anda").map((t) => t.text);
    const callTxt = normalizeCorporateMixedTranscript(`${callUserMsgs.join(" ")} ${ws.callResponse || ""}`, item);
    const callHandled = Boolean(ws.callStarted || ws.callEnded || callUserMsgs.length > 0);

    const secExec = (ws.docExecSummary || "").trim();
    const secAnal = (ws.docAnalysis || "").trim();
    const secPlan = (ws.docActionPlan || "").trim();
    const formFilledEntries = Object.values(ws.formValues || {}).filter((v) => String(v || "").trim().length >= 3);
    const formTxt = formFilledEntries.join(" ").trim();
    const docTxt = `${secExec} ${secAnal} ${secPlan} ${formTxt}`.trim();
    const docParts = [secExec, secAnal, secPlan].filter((s) => s.length >= 15).length + (formFilledEntries.length >= 8 ? 3 : formFilledEntries.length >= 4 ? 2 : formFilledEntries.length >= 1 ? 1 : 0);

    const emailPsy = analyzePsycholinguistics(emailTxt);
    const chatPsy = analyzePsycholinguistics(chatTxt);
    const callPsy = analyzePsycholinguistics(callTxt);
    const docPsy = analyzePsycholinguistics(docTxt);
    const allTxt = `${emailTxt} ${chatTxt} ${callTxt} ${docTxt}`.trim();
    const allPsy = analyzePsycholinguistics(allTxt);

    const avgTrust =
      ws.contacts && ws.contacts.length
        ? Math.round(ws.contacts.reduce((a, c) => a + (typeof c.trust === "number" ? c.trust : 50), 0) / ws.contacts.length)
        : 50;
    const callTrust = typeof ws.callTrust === "number" ? ws.callTrust : 50;
    const overallTrust = Math.round((avgTrust + callTrust) / 2);

    const matchedKw = (item.keywords || []).filter((k) => allTxt.toLowerCase().includes(k.toLowerCase()));
    const kwRatio = item.keywords && item.keywords.length ? matchedKw.length / item.keywords.length : 0.4;

    // Score each of the 6 BARS competencies on 1.0 - 5.0 scale
    const clampBars = (v) => {
      if (allPsy.isSpam) return Math.min(2.0, Math.max(1.0, +v.toFixed(1)));
      return Math.min(5.0, Math.max(1.0, +v.toFixed(1)));
    };

    const emailRatio = emailsSentCount / Math.max(1, totalEmails);
    const chatRatio = chatContactsReplied / Math.max(1, (ws.contacts || []).length || 2);

    const sDecision = clampBars(
      1.2 +
        (emailRatio >= 1 ? 1.1 : emailRatio >= 0.5 ? 0.6 : emailRatio > 0 ? 0.35 : 0.1) +
        Math.min(1.1, allPsy.signals.decisiveness * 0.28) +
        Math.min(0.8, allPsy.signals.governance * 0.22) +
        (secExec.length >= 25 || formFilledEntries.length >= 5 ? 0.6 : 0) +
        (kwRatio >= 0.45 ? 0.3 : 0)
    );

    const sAcumen = clampBars(
      1.1 +
        Math.min(1.4, allPsy.entities.metrics.length * 0.38) +
        (secAnal.length >= 30 || formFilledEntries.length >= 6 ? 0.9 : secAnal.length >= 15 || formFilledEntries.length >= 2 ? 0.5 : 0) +
        Math.min(1.0, kwRatio * 1.6) +
        ((ws.openedFilesSet ? Object.keys(ws.openedFilesSet).length : 1) >= 2 ? 0.5 : 0.1)
    );

    const sExecution = clampBars(
      1.1 +
        (emailRatio >= 1 ? 0.8 : emailRatio >= 0.5 ? 0.45 : emailRatio > 0 ? 0.25 : 0) +
        Math.min(1.25, docParts * 0.42) +
        Math.min(0.9, allPsy.signals.execution * 0.25 + allPsy.entities.deadlines.length * 0.25) +
        Math.min(0.9, allPsy.signals.governance * 0.25)
    );

    const sPartnerships = clampBars(
      1.2 +
        (chatRatio >= 1 && chatContactsReplied > 0 ? 1.2 : chatContactsReplied > 0 ? 0.65 : 0) +
        Math.min(1.0, allPsy.signals.empathy * 0.32) +
        (overallTrust >= 72 ? 1.0 : overallTrust >= 58 ? 0.6 : overallTrust >= 45 ? 0.2 : -0.3) +
        (ws.chatFirstReplySec !== null && ws.chatFirstReplySec <= 180 ? 0.5 : 0.1)
    );

    const sCoaching = clampBars(
      1.0 +
        (callHandled ? 1.1 : 0) +
        (callUserMsgs.length >= 2 ? 1.1 : callUserMsgs.length === 1 ? 0.6 : 0) +
        Math.min(1.0, (callPsy.signals.coaching + callPsy.signals.decisiveness + callPsy.signals.empathy) * 0.26) +
        (callPsy.wordCount >= 25 ? 0.7 : callPsy.wordCount >= 12 ? 0.3 : 0)
    );

    const sComm = clampBars(
      1.3 +
        (allPsy.lexicalDiversity >= 0.55 ? 0.9 : allPsy.lexicalDiversity >= 0.42 ? 0.5 : 0) +
        (emailPsy.wordCount >= 35 ? 0.7 : emailPsy.wordCount >= 15 ? 0.3 : 0) +
        (chatPsy.wordCount >= 15 ? 0.6 : 0) +
        (callPsy.wordCount >= 15 ? 0.6 : 0) +
        (docPsy.wordCount >= 40 ? 0.8 : docPsy.wordCount >= 18 ? 0.4 : 0)
    );

    const scoreMap = item && item.isFullInBasket
      ? {
          digital_savvy: clampBars(0.5 * sAcumen + 0.5 * sExecution + (/sync|cloud|platform|sistem|data|it|qa|erp|iot|rekayasa/i.test(allTxt) ? 0.35 : -0.2)),
          business_awareness: clampBars(0.6 * sAcumen + 0.4 * sDecision + (kwRatio >= 0.35 ? 0.3 : 0)),
          building_partnerships: sPartnerships,
          continuous_improvement: clampBars(0.5 * sExecution + 0.5 * sAcumen + (/evaluasi|pilot|sop|perbaikan|survei|fgd/i.test(allTxt) ? 0.3 : 0)),
          adaptability: clampBars(0.5 * sDecision + 0.5 * sComm + (/terpisah|paralel|cc|tahap|alternatif|kendala/i.test(allTxt) ? 0.3 : 0)),
          analysis_judgment: clampBars(0.5 * sDecision + 0.5 * sAcumen),
          managing_work: clampBars(0.55 * sExecution + 0.45 * sDecision + (formFilledEntries.length >= 6 ? 0.3 : 0)),
          coaching: clampBars(0.65 * sCoaching + 0.35 * sComm + (/grow|goal|reality|options|will|coaching|one-on-one|apresiasi/i.test(allTxt) ? 0.35 : 0)),
          customer_orientation: clampBars(0.5 * sPartnerships + 0.5 * sDecision + (/sla|kirim|jadwal|pelanggan|update|3 jam|b2b/i.test(allTxt) ? 0.3 : 0)),
          valuing_differences: clampBars(0.55 * sPartnerships + 0.45 * sCoaching + (/tokoh|masyarakat|komunitas|keberagaman|inklusif|litha|alina|rara/i.test(allTxt) ? 0.3 : 0)),
          work_standards: clampBars(0.55 * sExecution + 0.45 * sDecision + (/sop|hse|audit|rekayasa|valid|standar|mutu/i.test(allTxt) ? 0.35 : 0))
        }
      : {
          decision_making: sDecision,
          business_acumen: sAcumen,
          driving_execution: sExecution,
          partnerships: sPartnerships,
          coaching_leadership: sCoaching,
          exec_communication: sComm
        };

    const targetBench = gradeId === "BOD-3" ? 4.0 : gradeId === "BOD-4" ? 3.6 : 3.2;
    const activeMatrix = item && item.isFullInBasket ? FULL_BOD_COMPETENCIES : BARS_COMPETENCIES;

    const competencies = activeMatrix.map((c) => {
      const val = scoreMap[c.id];
      const anchorLevel = Math.min(5, Math.max(1, Math.round(val)));
      let quote = null;
      let quoteSource = "";
      if (c.id === "coaching_leadership") {
        quote = extractStarQuote(callTxt);
        quoteSource = "Transcript Call";
      } else if (c.id === "partnerships") {
        quote = extractStarQuote(chatTxt) || extractStarQuote(emailTxt);
        quoteSource = chatTxt ? "Chat Stakeholder" : "Email";
      } else if (c.id === "business_acumen") {
        quote = extractStarQuote(secAnal) || extractStarQuote(emailTxt);
        quoteSource = secAnal ? "Dokumen Analisa" : "Email";
      } else if (c.id === "driving_execution") {
        quote = extractStarQuote(secPlan) || extractStarQuote(emailTxt);
        quoteSource = secPlan ? "Dokumen Rencana Aksi" : "Email";
      } else {
        quote = extractStarQuote(emailTxt) || extractStarQuote(docTxt) || extractStarQuote(chatTxt);
        quoteSource = emailTxt ? "Email Keputusan" : docTxt ? "Dokumen Kerja" : "Chat";
      }

      const gap = +(val - targetBench).toFixed(1);
      const rationale =
        val >= targetBench
          ? `Melampaui/memenuhi standar target ${gradeId} (${targetBench.toFixed(1)}). Perilaku teramati konsisten dengan jangkar BARS Level ${anchorLevel}: ${c.anchors[anchorLevel]}`
          : `Berada ${Math.abs(gap).toFixed(1)} poin di bawah target ${gradeId} (${targetBench.toFixed(1)}). Teramati pada BARS Level ${anchorLevel}: ${c.anchors[anchorLevel]}`;

      return {
        id: c.id,
        name: c.name,
        shortName: c.shortName,
        ifgDomain: c.ifgDomain,
        score: val,
        level: anchorLevel,
        target: targetBench,
        anchorText: c.anchors[anchorLevel],
        quote: quote || "Belum ada bukti perilaku eksplisit yang cukup pada modul terkait.",
        quoteSource: quote ? quoteSource : "Tidak Terdeteksi",
        rationale,
        triangulation: {
          email: emailsSentCount > 0 && emailPsy.wordCount >= 18 ? (emailPsy.signals.decisiveness + emailPsy.signals.governance >= 2 ? "strong" : "developing") : "gap",
          chat: chatContactsReplied > 0 ? (overallTrust >= 65 && userChatMsgs.length >= 2 ? "strong" : "developing") : "gap",
          call: callHandled && callPsy.wordCount >= 15 ? (callPsy.signals.coaching + callPsy.signals.decisiveness >= 1 ? "strong" : "developing") : "gap",
          documents: docParts >= 3 ? "strong" : docParts >= 1 ? "developing" : "gap"
        }
      };
    });

    const compositeBars = +(competencies.reduce((a, b) => a + b.score, 0) / competencies.length).toFixed(2);
    const overallScore100 = Math.min(99, Math.max(20, Math.round((compositeBars / 5) * 100)));

    const readinessTier =
      compositeBars >= targetBench + 0.3
        ? { label: "Ready Now — High Potential Executive", color: "#059669", badge: "EXCEEDING BENCHMARK" }
        : compositeBars >= targetBench - 0.15
        ? { label: "Ready Now — Competent Leader", color: "#0077B6", badge: "MEETING BENCHMARK" }
        : compositeBars >= targetBench - 0.75
        ? { label: "Ready with Targeted Development (6–12 Bulan)", color: "#d97706", badge: "DEVELOPING" }
        : { label: "Intensive Development Required", color: "#dc2626", badge: "SIGNIFICANT GAP" };

    // Sort competencies to identify Top Strengths & Priority Development Areas for 30-60-90 Day IDP
    const sorted = [...competencies].sort((a, b) => b.score - a.score);
    const top2 = sorted.slice(0, 2);
    const bottom2 = sorted.slice(-2).reverse();

    const missingKeywords = (item.keywords || []).filter((k) => !allTxt.toLowerCase().includes(k.toLowerCase()));
    const openedRefs = ws.openedFilesSet ? Object.keys(ws.openedFilesSet).length : 0;
    const totalRefs = Array.isArray(item.referenceFiles) ? item.referenceFiles.length : 0;
    const isFullSuite = Boolean(item && item.isFullInBasket);
    const totalDocTarget = isFullSuite ? 2 : 3;

    const channelAudit = [
      {
        channel: "Email Masuk (Executive Decision)",
        icon: "📧",
        status: emailsSentCount >= totalEmails && emailPsy.wordCount >= 40 ? "strong" : emailsSentCount > 0 ? "developing" : "gap",
        metric: `${emailsSentCount}/${totalEmails} terkirim • ${emailPsy.wordCount} kata`,
        summary:
          emailsSentCount > 0
            ? `Menyertakan ${emailPsy.entities.metrics.length} angka/metrik, ${emailPsy.signals.decisiveness} sinyal ketegasan keputusan, dan ${emailPsy.signals.governance} sinyal kepatuhan/risiko.`
            : "Belum ada balasan Email yang dikirim.",
        missed:
          emailsSentCount < totalEmails
            ? `Masih ada ${totalEmails - emailsSentCount} email masuk yang belum dibalas.`
            : emailPsy.wordCount < 55
            ? `Panjang jawaban (${emailPsy.wordCount} kata) masih terlalu ringkas; lengkapi alasan bisnis, PIC, SOP/risiko, dan SLA jam/tanggal.`
            : !emailPsy.entities.metrics.length
            ? "Belum memasukkan angka kuantitatif (Rp, %, SLA hari) pada email keputusan."
            : "Sudah memadai; pertajam alternatif skenario (Plan B) bila target meleset."
      },
      {
        channel: "Chat Stakeholder (Alignment)",
        icon: "💬",
        status: chatContactsReplied >= (ws.contacts || []).length && chatContactsReplied > 0 && avgTrust >= 65 ? "strong" : chatContactsReplied > 0 ? "developing" : "gap",
        metric: `${chatContactsReplied}/${(ws.contacts || []).length} kontak • ${userChatMsgs.length} pesan • Trust ${avgTrust}%`,
        summary:
          chatContactsReplied > 0
            ? `${ws.chatFirstReplySec !== null && ws.chatFirstReplySec !== undefined ? `Respon pertama ${ws.chatFirstReplySec} dtk. ` : ""}Gaya komunikasi mencatat ${chatPsy.signals.empathy} sinyal empati/kolaborasi & ${chatPsy.signals.execution} sinyal eksekusi.`
            : "Belum merespons chat stakeholder internal maupun eksternal.",
        missed:
          chatContactsReplied < (ws.contacts || []).length
            ? `${(ws.contacts || []).length - chatContactsReplied} kontak chat belum ditanggapi.`
            : avgTrust < 68
            ? `Trust Chat masih ${avgTrust}% (<70%) — stakeholder masih membutuhkan kepastian solusi atau nada kolaboratif yang lebih empatik.`
            : ws.chatFirstReplySec !== null && ws.chatFirstReplySec > 180
            ? `Respon pertama (${ws.chatFirstReplySec} dtk) melampaui target ideal ≤ 180 dtk.`
            : "Koordinasi chat baik; pastikan kesepakatan chat sinkron dengan Dokumen Analisa."
      },
      {
        channel: "Telepon Masuk (Live Crisis Call)",
        icon: "📞",
        status: callHandled && callUserMsgs.length >= 2 && callPsy.wordCount >= 25 ? "strong" : callHandled ? "developing" : "gap",
        metric: callHandled
          ? `${callUserMsgs.length} giliran bicara • ${callPsy.wordCount} kata${ws.callPickupDelaySec !== null && ws.callPickupDelaySec !== undefined ? ` • Angkat ${ws.callPickupDelaySec} dtk` : ""}`
          : "Panggilan belum ditangani",
        summary: callHandled
          ? `Kepercayaan pasca-panggilan ${callTrust}%. Sinyal coaching: ${callPsy.signals.coaching}, ketegasan: ${callPsy.signals.decisiveness}.`
          : "Panggilan darurat belum dijawab/diselesaikan.",
        missed: !callHandled
          ? "Live Call belum dijawab — kehilangan bukti utama kompetensi Coaching, Negosiasi Lisan, dan Crisis Leadership."
          : callUserMsgs.length < 2 || callPsy.wordCount < 30
          ? "Dialog telepon terlalu singkat (<2 giliran / <30 kata) sehingga belum menggali akar masalah atau mengunci tindak lanjut."
          : !callPsy.entities.deadlines.length
          ? "Di telepon belum menyebut tenggat waktu spesifik dan jadwal evaluasi lanjutan."
          : "Kontrol panggilan baik; pertahankan teknik rekap komitmen 4-W di akhir percakapan."
      },
      {
        channel: isFullSuite ? "Dokumen Kerja & Formulir In-Basket (Docs)" : "Dokumen Analisa & Data Referensi",
        icon: "📄",
        status: (docParts >= 3 || formFilledEntries.length >= 8) && docPsy.wordCount >= 60 ? "strong" : (docParts > 0 || formFilledEntries.length > 0) ? "developing" : "gap",
        metric: isFullSuite
          ? `${formFilledEntries.length} sel formulir terisi • ${docParts}/3 dokumen • ${docPsy.wordCount} kata`
          : `${docParts}/3 bagian terisi • ${docPsy.wordCount} kata • Ref dibuka ${openedRefs}/${totalRefs}`,
        summary: isFullSuite
          ? `Formulir Template (${formFilledEntries.length} isian) & Dokumen Analisa (${docPsy.wordCount} kata).`
          : `Executive Summary (${secExec.length} kar), Analisa & Risiko (${secAnal.length} kar), Action Plan (${secPlan.length} kar).`,
        missed:
          isFullSuite && formFilledEntries.length < 8
            ? `Baru ${formFilledEntries.length} sel pada 2 Template Formulir (Namatala & Evaluasi CSR) yang terisi; lengkapi semua kolom keputusan & jadwal.`
            : !isFullSuite && docParts < 3
            ? `Bagian dokumen yang masih kosong/terlalu pendek: ${[
                secExec.length < 15 ? "Executive Summary" : "",
                secAnal.length < 15 ? "Analisa Akar Masalah & Risiko" : "",
                secPlan.length < 15 ? "Rencana Aksi (PIC, KPI, Timeline)" : ""
              ]
                .filter(Boolean)
                .join(", ")}.`
            : totalRefs > 0 && openedRefs < totalRefs
            ? `Baru membuka ${openedRefs} dari ${totalRefs} dokumen referensi — ada data/ketentuan kasus yang berisiko terlewat.`
            : "Dokumen & formulir kerja terisi lengkap."
      }
    ];

    const shortcomings = [];
    if (emailsSentCount < totalEmails) {
      shortcomings.push(`<strong>Email belum tuntas (${emailsSentCount}/${totalEmails}):</strong> Masih ada email penting yang belum dibalas sehingga keputusan manajerial Anda tidak tercatat lengkap.`);
    }
    if (chatContactsReplied < (ws.contacts || []).length) {
      shortcomings.push(`<strong>Stakeholder Chat terlewat (${chatContactsReplied}/${(ws.contacts || []).length}):</strong> Mengabaikan salah satu kontak menurunkan skor Partnerships & Trust.`);
    }
    if (!callHandled) {
      shortcomings.push(`<strong>Live Call tidak dijawab:</strong> Kompetensi Coaching & Crisis Communication gagal mendapatkan bukti lisan.`);
    } else if (callUserMsgs.length < 2 || callPsy.wordCount < 35) {
      shortcomings.push(`<strong>Pendalaman Live Call kurang mendalam (${callUserMsgs.length} giliran, ${callPsy.wordCount} kata):</strong> Perlu menggali akar masalah penelepon, menyepakati PIC, dan mengunci SLA.`);
    }
    if (docParts < 3) {
      shortcomings.push(`<strong>Dokumen Analisa Bisnis tidak lengkap (${docParts}/3 bagian):</strong> Strategi eksekutif tampak terputus antara keputusan email dan rencana kerja terstruktur.`);
    }
    if (totalRefs > 0 && openedRefs < 2) {
      shortcomings.push(`<strong>Minim verifikasi Dokumen Referensi (${openedRefs}/${totalRefs} file dibuka):</strong> Keputusan berisiko kurang berbasis angka/ketentuan aktual pada berkas pendukung.`);
    }
    if (allPsy.entities.metrics.length < 2) {
      shortcomings.push(`<strong>Minim bukti kuantitatif (${allPsy.entities.metrics.length} angka terdeteksi):</strong> Level ${gradeId} menuntut argumen berbasis angka nominal (Rp), persentase (%), atau target SLA yang terukur.`);
    }
    if (allPsy.entities.deadlines.length === 0) {
      shortcomings.push(`<strong>Belum ada batas waktu (deadline) spesifik:</strong> Tidak ditemukan penyebutan tanggal, jam, atau SLA pengikat dalam instruksi.`);
    }
    if (allPsy.entities.pics.length === 0) {
      shortcomings.push(`<strong>Pembagian PIC belum eksplisit:</strong> Perlu menyebut unit/jabatan penanggung jawab spesifik agar akuntabilitas tidak kabur.`);
    }
    if (allPsy.signals.governance === 0) {
      shortcomings.push(`<strong>Pagar Tata Kelola & Mitigasi Risiko belum tampak:</strong> Belum mengaitkan keputusan dengan kepatuhan SOP/OJK, kontrol fraud, atau skema mitigasi kerugian.`);
    }
    if (missingKeywords.length > 0) {
      shortcomings.push(`<strong>Konsep/isu kunci skenario yang belum tersentuh:</strong> ${missingKeywords.slice(0, 6).join(", ")}.`);
    }
    if (allPsy.isSpam) {
      shortcomings.push(`<strong>Pola teks repetitif/terlalu pendek:</strong> Kualitas diksi terdeteksi berulang atau tidak substantif sehingga membatasi skor maksimum BARS.`);
    }
    bottom2.forEach((c) => {
      if (c.score < targetBench) {
        shortcomings.push(`<strong>Kompetensi di bawah patokan ${gradeId} (${targetBench.toFixed(1)}):</strong> <em>${c.name}</em> mencatat ${c.score.toFixed(1)}/5.0 (gap ${(targetBench - c.score).toFixed(1)} poin).`);
      }
    });
    if (!shortcomings.length) {
      shortcomings.push("Seluruh kanal terpenuhi dengan baik; peluang naik ke BARS 5.0 ada pada kedalaman skenario mitigasi risiko alternatif (Plan B) & perhitungan ROI finansial.");
    }

    const kwHint = missingKeywords.slice(0, 3).join(", ") || (matchedKw.slice(0, 2).join(", ") || "target SLA & kepatuhan");
    const concreteImprovements = [
      {
        area: `Prioritas #1 — ${bottom2[0].name} (Saat ini ${bottom2[0].score.toFixed(1)}/5.0 → Target ≥ ${targetBench.toFixed(1)})`,
        fix: `Tingkatkan kualitas bukti perilaku di kanal ${bottom2[0].id === "coaching_leadership" ? "Live Call" : bottom2[0].id === "partnerships" ? "Chat Stakeholder" : bottom2[0].id === "business_acumen" || bottom2[0].id === "driving_execution" ? "Dokumen Analisa & Email" : "Email & Dokumen"} dengan menyertakan akar masalah berbasis data, opsi mitigasi (${kwHint}), serta target terukur.`,
        example: `Contoh Level 5 (${item.unit}): "Berdasarkan data referensi, eksposur risiko perlu ditekan maksimal 15% per kuartal. Saya instruksikan Kepala Unit Terkait menyelesaikan audit awal sebelum Jumat 15.00 WIB dengan KPI akurasi ≥ 98% dan eskalasi wajib ke saya tiap Senin pagi."`
      },
      {
        area: `Prioritas #2 — ${bottom2[1].name} (Saat ini ${bottom2[1].score.toFixed(1)}/5.0 → Target ≥ ${targetBench.toFixed(1)})`,
        fix: allPsy.entities.metrics.length < 2 || !allPsy.entities.deadlines.length
          ? "Pastikan setiap instruksi selalu ditutup dengan 4-W: What (keputusan inti), Who (PIC unit), When (tanggal/jam deadline), dan How to Measure (angka % / Rp / SLA)."
          : `Bangun keterhubungan antarkanal: apa yang diputuskan di Email dan Chat harus muncul konsisten pada Rencana Aksi Dokumen dan ditekankan kembali saat Live Call.`,
        example: `"Agar ${kwHint} terkendali tanpa mengorbankan SLA layanan ≤ 3 hari kerja, tim Operasional memverifikasi 100% dokumen prioritas sementara tim Pemasaran menyepakati porsi pembagian risiko tertulis bersama mitra hari ini pukul 16.00 WIB."`
      }
    ];
    if (emailsSentCount < totalEmails || chatContactsReplied < (ws.contacts || []).length || !callHandled || (docParts < 3 && formFilledEntries.length < 6)) {
      concreteImprovements.push({
        area: "Kelengkapan 4 Kanal Simulasi Virtual Office",
        fix: `Selesaikan seluruh modul sebelum finalisasi: Email (${emailsSentCount}/${totalEmails}), Chat (${chatContactsReplied}/${(ws.contacts || []).length}), Call (${callHandled ? "Sudah" : "Belum"}), dan ${isFullSuite ? `Formulir Docs (${formFilledEntries.length} isian)` : `Dokumen (${docParts}/3 bagian)`}.`,
        example: "Gunakan kerangka BLUF (Bottom Line Up Front) di Email: Paragraf 1 Keputusan Inti, Paragraf 2 Data & Risiko + Referensi File, Paragraf 3 PIC + Deadline + Jadwal Review."
      });
    }

    const tipsAndTricks = getGradeTipsData(gradeId, { item, missingKeywords });

    const idp = {
      focusCompetencies: bottom2.map((c) => `${c.name} (Skor ${c.score.toFixed(1)}/5.0)`),
      day30: `Fondasi & Quick Wins (Hari 1–30): Terapkan kerangka terstruktur "Keputusan → Angka Data → Mitigasi SOP → PIC & SLA" pada setiap email dan rapat operasional untuk mengangkat ${bottom2[0].name}.`,
      day60: `Praktik Terpandu & Simulasi (Hari 31–60): Latih sesi coaching & negosiasi pemangku kepentingan pada situasi konflik target vs kepatuhan guna memperkuat ${bottom2[1].name} serta dokumentasikan minimal 3 kasus nyata format STAR.`,
      day90: `Mastery & Kalibrasi Kinerja (Hari 61–90): Lakukan review 360° bersama atasan atas KPI tim, kecepatan eskalasi risiko, dan konsistensi eksekusi lintas unit hingga mencapai standar BARS ≥ ${targetBench.toFixed(1)}/5.0.`
    };

    const starEvidence = {
      situation: `Menghadapi skenario "${item.title}" (${item.unit}) dengan batas waktu terukur dan tekanan lintas pemangku kepentingan.`,
      task: `Menjalankan peran pimpinan level ${gradeId} untuk mengambil keputusan bisnis, menyelaraskan stakeholder di Chat/Call, dan menyusun dokumen analisa.`,
      action:
        extractStarQuote(`${emailTxt} ${callTxt} ${secPlan}`) ||
        "Belum ditemukan tindakan manajerial konkret yang cukup mendalam di seluruh modul.",
      result:
        allPsy.entities.metrics.length > 0
          ? `Menyertakan ${allPsy.entities.metrics.length} metrik kuantitatif (${allPsy.entities.metrics.slice(0, 4).join(", ")}) dengan tingkat kepercayaan stakeholder akhir ${overallTrust}%.`
          : `Menyelesaikan ${[emailsSentCount > 0, chatContactsReplied > 0, callHandled, docParts > 0].filter(Boolean).length}/4 modul kerja dengan tingkat kepercayaan stakeholder akhir ${overallTrust}%.`
    };

    return {
      engineLabel: "Hybrid Psycholinguistic BARS/STAR Assessor",
      mode: "hybrid",
      compositeBars,
      overallScore100,
      targetBench,
      readinessTier,
      competencies,
      starEvidence,
      idp,
      channelAudit,
      matchedKeywords: matchedKw,
      missingKeywords,
      shortcomings,
      concreteImprovements,
      tipsAndTricks,
      executiveSummary: `Peserta mencapai skor komposit BARS ${compositeBars.toFixed(2)}/5.00 (${overallScore100}/100) untuk target level ${gradeId}. Kekuatan paling menonjol terlihat pada ${top2[0].name} (${top2[0].score.toFixed(1)}) dan ${top2[1].name} (${top2[1].score.toFixed(1)}). Prioritas pengembangan utama disarankan pada ${bottom2[0].name} (${bottom2[0].score.toFixed(1)}) serta ${bottom2[1].name} (${bottom2[1].score.toFixed(1)}).`,
      telemetry: {
        metricsCount: allPsy.entities.metrics.length,
        metricsSample: allPsy.entities.metrics.slice(0, 6),
        deadlinesCount: allPsy.entities.deadlines.length,
        picsCount: allPsy.entities.pics.length,
        overallTrust,
        lexicalDiversity: Math.round(allPsy.lexicalDiversity * 100),
        authenticityStatus: allPsy.isSpam ? "⚠ Terdeteksi pola repetitif/kurang substantif" : "✓ Autentik & Beragam",
        toneProfile: allPsy.toneProfile,
        totalWords: allPsy.wordCount,
        emailsSentCount,
        totalEmails,
        chatContactsReplied,
        chatTotalContacts: (ws.contacts || []).length,
        callHandled,
        callTurns: callUserMsgs.length,
        docParts,
        formFilledCount: formFilledEntries.length,
        openedRefs,
        totalRefs,
        chatFirstReplySec: ws.chatFirstReplySec,
        callPickupDelaySec: ws.callPickupDelaySec,
        elapsedSec: Math.max(1, Math.round((Date.now() - (ws.startedAt || Date.now())) / 1000))
      }
    };
  }

  async function evaluatePortraiSession({ item, ws, gradeId }) {
    const baseline = buildHybridBarsAssessment({ item, ws, gradeId });
    if (!isLiveLlmReady()) return baseline;

    const cfg = getConfig();
    const strictNote =
      cfg.strictness === "executive"
        ? "Gunakan kalibrasi SANGAT KETAT setara Panel Direksi & Psikolog Senior (hanya beri 4.5+ jika ada bukti angka, trade-off sistemik, dan eksekusi lengkap)."
        : cfg.strictness === "coaching"
        ? "Gunakan kalibrasi suportif-konstruktif dengan umpan balik pengembangan yang hangat dan sangat rinci."
        : "Gunakan kalibrasi objektif standar Assessment Center.";

    const candidateTranscript = `
[SKENARIO]: ${item.title} (${item.unit}) | Target Level: ${gradeId} (Benchmark BARS: ${baseline.targetBench})
[BRIEF KASUS]: ${item.documents ? item.documents.brief : ""}

[1. EMAIL BALASAN #1 (Terkirim: ${ws.emailSentMap[0] ? "YA" : "DRAFT/BELUM"})]:
${(ws.emailReplies[0] || "(Kosong)").slice(0, 1200)}

[2. EMAIL BALASAN #2 (Terkirim: ${ws.emailSentMap[1] ? "YA" : "DRAFT/BELUM"})]:
${(ws.emailReplies[1] || "(Kosong)").slice(0, 800)}

[3. CHAT STAKEHOLDER]:
${(ws.contacts || [])
  .map((c) => `- ${c.name} (Trust akhir: ${c.trust || 50}%): ${c.messages.filter((m) => m.role === "user").map((m) => m.text).join(" | ") || "(Belum dibalas)"}`)
  .join("\n")}

[4. CALL TRANSCRIPT (Diangkat: ${ws.callStarted || ws.callEnded ? "YA" : "TIDAK"})]:
${(ws.callTranscript || []).filter((t) => t.speaker === "Anda").map((t) => t.text).join(" | ") || ws.callResponse || "(Tidak ada arahan lisan)"}

[5. DOKUMEN KERJA]:
- Ringkasan Eksekutif: ${(ws.docExecSummary || "(Kosong)").slice(0, 600)}
- Analisa Data & Risiko: ${(ws.docAnalysis || "(Kosong)").slice(0, 600)}
- Rencana Aksi & Mitigasi: ${(ws.docActionPlan || "(Kosong)").slice(0, 600)}
`;

    const systemPrompt = `Anda adalah Master Assessor & Psikolog Industri-Organisasi Senior (SIMETA Assessment Center).
Evaluasi hasil simulasi kandidat berdasarkan metodologi BARS (Behaviorally Anchored Rating Scales 1.0 - 5.0) dan STAR (Situation, Task, Action, Result).
${strictNote}
WAJIB mengutip bukti verbatim nyata dari jawaban kandidat. JANGAN memberi skor tinggi jika jawaban kosong/normatif.
Kembalikan STRICT JSON (Bahasa Indonesia eksekutif):
{
  "executiveSummary": "Ringkasan asesmen eksekutif 3-4 kalimat yang sangat tajam dan personal.",
  "competencies": [
    {
      "id": "decision_making | business_acumen | driving_execution | partnerships | coaching_leadership | exec_communication",
      "score": 1.0_to_5.0,
      "quote": "Kutipan verbatim langsung dari tulisan/ucapan kandidat (atau jelaskan jika kosong)",
      "quoteSource": "Email | Chat | Call | Dokumen Kerja",
      "rationale": "Justifikasi objektif mengapa perilaku kandidat cocok dengan level BARS tersebut."
    }
  ],
  "shortcomings": [
    "3 sampai 5 kekurangan konkret berdasarkan teks peserta (kanal terlewat, tanpa angka/PIC/deadline, atau kurang mitigasi risiko)"
  ],
  "concreteImprovements": [
    {
      "area": "Kompetensi / Kanal prioritas yang harus diperbaiki",
      "fix": "Langkah perbaikan operasional yang spesifik dan dapat langsung diterapkan",
      "example": "Contoh kalimat/tindakan konkret standar BARS Level 5 sesuai konteks skenario ini"
    }
  ],
  "starEvidence": {
    "situation": "...",
    "task": "...",
    "action": "...",
    "result": "..."
  },
  "idp": {
    "day30": "Rencana pengembangan konkrit Hari 1-30",
    "day60": "Rencana pengembangan konkrit Hari 31-60",
    "day90": "Rencana pengembangan konkrit Hari 61-90"
  }
}`;

    const res = await callLLM({
      systemPrompt,
      userPrompt: candidateTranscript,
      jsonMode: true,
      temperature: 0.35,
      maxTokens: 2400
    });

    if (res.ok && res.data && Array.isArray(res.data.competencies)) {
      const mergedComps = baseline.competencies.map((bc) => {
        const aiC = res.data.competencies.find((x) => x.id === bc.id);
        if (!aiC) return bc;
        const sc = Math.min(5.0, Math.max(1.0, +(Number(aiC.score) || bc.score).toFixed(1)));
        const lvl = Math.min(5, Math.max(1, Math.round(sc)));
        return {
          ...bc,
          score: sc,
          level: lvl,
          anchorText: (BARS_COMPETENCIES.find((x) => x.id === bc.id) || {}).anchors[lvl] || bc.anchorText,
          quote: aiC.quote || bc.quote,
          quoteSource: aiC.quoteSource || bc.quoteSource,
          rationale: aiC.rationale || bc.rationale
        };
      });

      const compAvg = +(mergedComps.reduce((a, b) => a + b.score, 0) / mergedComps.length).toFixed(2);
      const score100 = Math.min(99, Math.max(20, Math.round((compAvg / 5) * 100)));
      const tb = baseline.targetBench;
      const readinessTier =
        compAvg >= tb + 0.3
          ? { label: "Ready Now — High Potential Executive", color: "#059669", badge: "EXCEEDING BENCHMARK" }
          : compAvg >= tb - 0.15
          ? { label: "Ready Now — Competent Leader", color: "#0077B6", badge: "MEETING BENCHMARK" }
          : compAvg >= tb - 0.75
          ? { label: "Ready with Targeted Development (6–12 Bulan)", color: "#d97706", badge: "DEVELOPING" }
          : { label: "Intensive Development Required", color: "#dc2626", badge: "SIGNIFICANT GAP" };

      const llmShortcomings = Array.isArray(res.data.shortcomings) && res.data.shortcomings.length
        ? res.data.shortcomings.map((s) => String(s))
        : baseline.shortcomings;
      const llmImprovements = Array.isArray(res.data.concreteImprovements) && res.data.concreteImprovements.length
        ? res.data.concreteImprovements.map((im) => ({
            area: im.area || "Perbaikan Prioritas",
            fix: im.fix || String(im),
            example: im.example || ""
          }))
        : baseline.concreteImprovements;

      return {
        ...baseline,
        mode: "llm",
        engineLabel: `Neural LLM BARS/STAR Master Assessor (${res.engine})`,
        compositeBars: compAvg,
        overallScore100: score100,
        readinessTier,
        competencies: mergedComps,
        executiveSummary: res.data.executiveSummary || baseline.executiveSummary,
        starEvidence: res.data.starEvidence || baseline.starEvidence,
        shortcomings: llmShortcomings,
        concreteImprovements: llmImprovements,
        idp: {
          ...baseline.idp,
          ...(res.data.idp || {})
        }
      };
    }

    return baseline;
  }

  // Interactive Executive Coaching Debrief right inside the Evaluation Report!
  async function askAssessorDebrief({ question, dossier, item, gradeId }) {
    const t0 = performance.now();
    if (isLiveLlmReady()) {
      const compSummary = dossier.competencies
        .map((c) => `- ${c.name}: ${c.score}/5.0 (Target ${c.target}) | Bukti: "${c.quote}" | Catatan: ${c.rationale}`)
        .join("\n");
      const systemPrompt = `Anda adalah Executive Coach & Master Assessor SIMETA yang baru saja menilai peserta level ${gradeId} pada simulasi "${item.title}".
Hasil BARS Peserta (Komposit ${dossier.compositeBars}/5.00):
${compSummary}
Ringkasan: ${dossier.executiveSummary}

Jawab pertanyaan debrief peserta dengan sangat spesifik, empatik, dan langsung memberikan contoh konkret (mis. contoh kalimat Email/Chat/Call Level 5 jika diminta). Maksimal 180 kata dalam Bahasa Indonesia.`;

      const res = await callLLM({
        systemPrompt,
        userPrompt: question,
        temperature: 0.55,
        maxTokens: 500
      });
      if (res.ok && res.text) {
        return { text: res.text, mode: "llm", engine: res.engine };
      }
    }

    const qL = String(question || "").toLowerCase();
    const sortedLow = [...dossier.competencies].sort((a, b) => a.score - b.score);
    const matchedComp = dossier.competencies.find(
      (c) => qL.includes(c.shortName.toLowerCase()) || qL.includes(c.name.toLowerCase().split(" ")[0]) || (qL.includes("call") && c.id === "coaching_leadership") || (qL.includes("chat") && c.id === "partnerships") || (qL.includes("email") && c.id === "decision_making")
    );

    let reply = "";
    if (/(contoh|level 5|ideal|template|cara tulis|balas)/.test(qL)) {
      reply = `📌 Contoh Struktur Respon Level 5 (BARS 5.0) untuk "${item.title}":\n1) Keputusan Tegas & Bersyarat: "Saya menetapkan persetujuan bersyarat / prioritas triase Pareto agar layanan utama tetap jalan tanpa melanggar SOP/kepatuhan."\n2) Bukti Data Kuantitatif: Kutip langsung angka %, Rp, kapasitas, dan batas SLA dari dokumen referensi.\n3) Eksekusi & PIC: "PIC [Nama/Unit] menuntaskan tahap 1 sebelum pukul 16.00 hari ini, diikuti laporan progres berkala dan mitigasi risiko bersama divisi Kepatuhan/Legal."`;
    } else if (matchedComp) {
      reply = `📊 Bedah Skor ${matchedComp.name} (${matchedComp.score.toFixed(1)} / 5.0 — Target ${matchedComp.target.toFixed(1)}):\n• Bukti Teramati (${matchedComp.quoteSource}): "${matchedComp.quote}"\n• Analisa Assessor: ${matchedComp.rationale}\n• Langkah Naik ke Level 5: ${BARS_COMPETENCIES.find((x) => x.id === matchedComp.id).anchors[5]}`;
    } else {
      const weakest = sortedLow[0];
      reply = `🎯 Prioritas Coaching Utama Anda adalah "${weakest.name}" (skor ${weakest.score.toFixed(1)}/5.0 vs target ${weakest.target.toFixed(1)}).\n• Catatan: ${weakest.rationale}\n• Rencana 30 Hari: ${dossier.idp.day30}\n\nAnda juga dapat menanyakan: "Beri contoh balasan Email Level 5" atau "Bedah skor Coaching / Partnerships saya".`;
    }
    recordTelemetry("hybrid", Math.max(10, Math.round(performance.now() - t0)));
    return { text: reply, mode: "hybrid", engine: "Hybrid Executive Coach" };
  }

  // Single-exercise AI Assessor (used to upgrade CAP, Case Study, and Self-Presentation in app.js!)
  async function evaluateSingleExercise({ type, prompt, competency, answerText, gradeId = "BOD-4", indicators = [] }) {
    const psy = analyzePsycholinguistics(answerText);
    if (isLiveLlmReady()) {
      const systemPrompt = `Anda adalah Master Assessor SIMETA yang menilai instrumen "${type}" (Kompetensi: ${competency}, Level: ${gradeId}).
Evaluasi jawaban peserta berdasarkan struktur STAR & standar BARS 1.0–5.0.
Indikator target: ${indicators.join("; ") || competency}.
Kembalikan STRICT JSON:
{
  "barsScore": 1.0_to_5.0,
  "score100": 20_to_98,
  "strengthHighlight": "1-2 kalimat kekuatan spesifik berbasis kutipan jawaban peserta.",
  "improvementAdvice": "1-2 kalimat saran perbaikan tajam dan actionable.",
  "level5Example": "1 kalimat contoh perbaikan cara merumuskan aksi/hasil agar mencapai Level 5."
}`;
      const res = await callLLM({
        systemPrompt,
        userPrompt: `PERTANYAAN: ${prompt}\n\nJAWABAN PESERTA:\n${answerText}`,
        jsonMode: true,
        temperature: 0.35,
        maxTokens: 600
      });
      if (res.ok && res.data && res.data.score100) {
        return { ok: true, mode: "llm", engine: res.engine, ...res.data };
      }
    }

    const baseBars = Math.min(
      5.0,
      Math.max(
        1.5,
        +(
          1.8 +
          (psy.wordCount >= 65 ? 0.9 : psy.wordCount >= 35 ? 0.5 : 0.1) +
          Math.min(0.8, psy.entities.metrics.length * 0.35) +
          Math.min(0.8, (psy.signals.decisiveness + psy.signals.governance + psy.signals.execution) * 0.2) +
          (psy.signals.empathy + psy.signals.coaching > 0 ? 0.4 : 0)
        ).toFixed(1)
      )
    );
    return {
      ok: true,
      mode: "hybrid",
      engine: "Hybrid STAR/BARS Psycholinguistic Assessor",
      barsScore: psy.isSpam ? 1.5 : baseBars,
      score100: psy.isSpam ? 32 : Math.round((baseBars / 5) * 100),
      strengthHighlight:
        psy.entities.metrics.length > 0
          ? `Jawaban Anda sudah menyertakan bukti kuantitatif nyata (${psy.entities.metrics.slice(0, 3).join(", ")}) dengan keragaman kosakata ${Math.round(psy.lexicalDiversity * 100)}%.`
          : `Jawaban Anda (${psy.wordCount} kata) sudah memaparkan konteks pengalaman dengan keragaman kosakata ${Math.round(psy.lexicalDiversity * 100)}%.`,
      improvementAdvice:
        psy.entities.metrics.length === 0
          ? "Tambahkan angka dampak terukur (%, Rp, waktu SLA, atau volume) pada bagian Result serta pertegas peran spesifik Anda ('Saya memutuskan/mengarahkan...')."
          : "Perkuat bagian keterkaitan antara tindakan personal Anda dengan mitigasi risiko/keberlanjutan jangka panjang agar menembus BARS Level 4.5–5.0.",
      level5Example: `Rumuskan dampak akhir secara konkret: "Melalui langkah tersebut, tim berhasil menekan backlog/risiko sebesar X% dalam Y hari sambil menjaga 100% kepatuhan SOP."`
    };
  }

  // ==========================================================================
  // 7. SVG 6-AXIS COMPETENCY RADAR CHART GENERATOR
  // ==========================================================================
  function renderBarsRadarSvg(competencies, targetBench = 3.8) {
    const viewW = 390;
    const viewH = 310;
    const cx = viewW / 2;
    const cy = 156;
    const maxR = 94;
    const n = competencies.length;

    const pt = (index, val) => {
      const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
      const r = (Math.max(0, Math.min(6.5, val)) / 5) * maxR;
      return [+(cx + r * Math.cos(angle)).toFixed(1), +(cy + r * Math.sin(angle)).toFixed(1)];
    };

    const gridPolys = [1, 2, 3, 4, 5]
      .map((lvl) => {
        const pts = competencies.map((_, i) => pt(i, lvl).join(",")).join(" ");
        return `<polygon points="${pts}" fill="${lvl % 2 === 0 ? "rgba(0,119,182,0.04)" : "none"}" stroke="var(--ent-border-strong, #cbd5e1)" stroke-width="${lvl === 5 ? 1.3 : 0.8}" stroke-dasharray="${lvl < 5 ? "3,3" : ""}"/>`;
      })
      .join("");

    const axes = competencies
      .map((c, i) => {
        const [x2, y2] = pt(i, 5);
        const [lx, ly] = pt(i, 5.75);
        const anchor = lx < cx - 15 ? "end" : lx > cx + 15 ? "start" : "middle";
        const yAdjust = ly < cy - 70 ? -6 : ly > cy + 70 ? 8 : 0;
        return `
          <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="var(--ent-border-strong, #cbd5e1)" stroke-width="0.9"/>
          <text x="${lx}" y="${ly + yAdjust}" text-anchor="${anchor}" font-size="11" font-weight="800" fill="var(--ent-text, #002B49)">${c.shortName}</text>
          <text x="${lx}" y="${ly + yAdjust + 13}" text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="${c.score >= targetBench ? "#059669" : "#d97706"}">${c.score.toFixed(1)}/5</text>
        `;
      })
      .join("");

    const targetPts = competencies.map((_, i) => pt(i, targetBench).join(",")).join(" ");
    const candPts = competencies.map((c, i) => pt(i, c.score).join(",")).join(" ");
    const dots = competencies
      .map((c, i) => {
        const [x, y] = pt(i, c.score);
        return `<circle cx="${x}" cy="${y}" r="4.5" fill="${c.score >= targetBench ? "#10b981" : "#F37021"}" stroke="#ffffff" stroke-width="1.8"/>`;
      })
      .join("");

    return `
      <svg viewBox="0 0 ${viewW} ${viewH}" width="100%" style="max-width:360px;display:block;margin:0 auto;overflow:visible;">
        ${gridPolys}
        ${axes}
        <polygon points="${targetPts}" fill="rgba(123,63,228,0.08)" stroke="#7b3fe4" stroke-width="1.8" stroke-dasharray="5,4"/>
        <polygon points="${candPts}" fill="rgba(0,119,182,0.24)" stroke="#0077B6" stroke-width="2.5"/>
        ${dots}
      </svg>
    `;
  }

  // ==========================================================================
  // 8. ADMIN-ONLY AI ENGINE CONTROL CENTER (Embedded in Admin Panel & Guarded)
  // ==========================================================================
  function updateTopbarAiBadge() {
    const btn = document.getElementById("btnAiHub");
    if (!btn) return;
    if (!isCurrentUserAdmin()) {
      btn.style.display = "none";
      return;
    }
    const cfg = getConfig();
    const prov = PROVIDERS[cfg.provider] || PROVIDERS.gemini;
    const shortModel = String(cfg.model || "Pro").replace(/-preview$/i, "");
    btn.style.display = "inline-flex";
    if (isLiveLlmReady()) {
      btn.innerHTML = `⚡ AI Pro <span style="display:inline-block;width:7px;height:7px;border-radius:99px;background:#34d399;margin-left:2px;"></span>`;
      btn.className = "btn btn-sm ai-hub-pill active-llm";
      btn.title = `Admin AI Engine • ${prov.name} (${cfg.model})`;
    } else {
      btn.innerHTML = `⚡ AI Setup <span style="display:inline-block;width:7px;height:7px;border-radius:99px;background:#fbbf24;margin-left:2px;"></span>`;
      btn.className = "btn btn-sm ai-hub-pill";
    }
  }

  async function resolveAdminCredentials(adminUser, forcePrompt = false) {
    const nip = adminUser && adminUser.nip;
    if (!nip) return null;
    let hash = !forcePrompt ? getAdminAuthHash() : "";
    if (hash) return { adminNip: nip, adminPasswordHash: hash };

    if (!window.SimetaDialog || typeof window.SimetaDialog.prompt !== "function") return null;
    const pw = await window.SimetaDialog.prompt({
      variant: "primary",
      icon: "key",
      badge: "OTORISASI ADMINISTRATOR",
      title: "Konfirmasi Password Admin",
      message: `Masukkan password akun Administrator (${nip}) untuk menerapkan atau menguji perubahan konfigurasi SIMETA AI Engine di server.`,
      inputType: "password",
      placeholder: "Password Administrator...",
      minLength: 4,
      minLengthMsg: "Masukkan password Administrator Anda.",
      cancelText: "Batal",
      confirmText: "Verifikasi & Lanjutkan"
    });
    if (!pw) return null;
    if (window.SupabaseService && typeof window.SupabaseService.hashPassword === "function") {
      hash = await window.SupabaseService.hashPassword(pw);
      setAdminAuthHash(hash);
      return { adminNip: nip, adminPasswordHash: hash };
    }
    return { adminNip: nip, adminPassword: pw };
  }

  function renderAdminAiSettingsPanel(containerEl, { adminUser, onSaved } = {}) {
    if (!containerEl) return;
    if (!adminUser || adminUser.role !== "admin") {
      containerEl.innerHTML = `<div class="feedback-box warn">🛡️ Akses ditolak. Pengaturan SIMETA AI Engine hanya tersedia untuk akun Administrator.</div>`;
      return;
    }

    let draft = {
      ...getConfig(),
      newApiKey: ""
    };
    let statusBanner = "";
    let statusKind = "info"; // info | ok | err
    let isBusy = false;

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    function render() {
      const prov = PROVIDERS[draft.provider] || PROVIDERS.gemini;
      const liveReady = serverMeta.hasServerKey !== false;
      const updatedTxt = serverMeta.updatedAt
        ? `${new Date(serverMeta.updatedAt).toLocaleString("id-ID")} oleh ${esc(serverMeta.updatedBy || "Admin")}`
        : esc(serverMeta.updatedBy || "System Default (Gemini Pro)");

      containerEl.innerHTML = `
        <div class="ai-admin-wrap">
          <div class="ai-status-strip ${liveReady ? "live" : "hybrid"}" style="margin-bottom:16px;">
            <div>
              <strong>${liveReady ? `🟢 Server AI Proxy Aktif — ${esc(prov.name)} (${esc(draft.model)})` : "🟡 Server AI Proxy Belum Memiliki API Key"}</strong>
              <div style="font-size:12px;opacity:0.92;margin-top:3px;">
                API Key terpasang terenkripsi di server Cloudflare: <code>${esc(serverMeta.keyHint || "Terenkripsi di Server")}</code> ${serverMeta.usingCustomKey ? "(Custom Admin Key)" : "(Default Server Secret)"} • Terakhir diperbarui: <strong>${updatedTxt}</strong>
              </div>
              <div style="font-size:11.5px;opacity:0.86;margin-top:2px;">
                🔒 Peserta otomatis menggunakan mesin ini tanpa melihat maupun memasukkan API Key. Perubahan di sini langsung berlaku untuk seluruh peserta!
              </div>
            </div>
            <div class="ai-stat-pills">
              <span>Inferensi: <b>${runtimeStats.totalCalls}</b></span>
              <span>Latensi: <b>${runtimeStats.avgLatencyMs || 0} ms</b></span>
              ${runtimeStats.lastUsedModel ? `<span>Aktif: <b>${esc(runtimeStats.lastUsedModel)}</b></span>` : ""}
            </div>
          </div>

          <div class="ai-hub-section-label">1. Pilih Provider Neural LLM (Tersimpan di Server Proxy)</div>
          <div class="ai-provider-grid">
            ${Object.entries(PROVIDERS)
              .map(
                ([key, p]) => `
              <button type="button" class="ai-provider-card ${draft.provider === key ? "active" : ""}" data-adm-prov="${key}">
                <div class="ai-prov-top">
                  <strong class="ai-prov-name">${esc(p.name)}</strong>
                  <span class="ai-prov-badge">${esc(p.badge)}</span>
                </div>
                <div class="ai-prov-model">${esc(p.defaultModel)}</div>
              </button>
            `
              )
              .join("")}
          </div>

          <div class="ai-hub-form-grid" style="margin-top:12px;">
            <div>
              <label class="ai-form-label">Model AI Utama (Pro / Frontier)</label>
              <input type="text" id="admAiModelInput" class="select-input ai-eq-control" list="admAiModelSuggestions" value="${esc(draft.model)}" placeholder="${esc(prov.defaultModel)}" />
              <datalist id="admAiModelSuggestions">
                ${prov.models.map((m) => `<option value="${esc(m)}"></option>`).join("")}
              </datalist>
              <div style="font-size:11.5px;color:#64748b;margin-top:4px;">Default Pro: <code>gemini-3.1-pro-preview</code> • Pilihan lain: <code>gemini-4-neon</code>, <code>gemini-4-hydrogen</code>, <code>gemini-3.5-flash</code>.</div>
            </div>
            <div>
              <label class="ai-form-label">Kalibrasi Ketegasan Assessor (BARS 1–5)</label>
              <select id="admAiStrictSelect" class="select-input ai-eq-control">
                <option value="standard" ${draft.strictness === "standard" ? "selected" : ""}>Standar Assessment Center (Seimbang)</option>
                <option value="executive" ${draft.strictness === "executive" ? "selected" : ""}>Ketat — Panel Direksi &amp; Board Calibration</option>
                <option value="coaching" ${draft.strictness === "coaching" ? "selected" : ""}>Coaching Mode — Pengembangan Suportif</option>
              </select>
              <div style="font-size:11.5px;color:#64748b;margin-top:4px;">Mengatur ketajaman feedback STAR, skor BARS, dan gaya tantangan stakeholder.</div>
            </div>
          </div>

          ${
            draft.provider === "custom"
              ? `
            <div style="margin-top:12px;">
              <label class="ai-form-label">Custom Endpoint URL (OpenAI Chat Completions Compatible)</label>
              <input type="url" id="admAiCustomUrl" class="select-input ai-eq-control" placeholder="https://your-endpoint.example.com/v1/chat/completions" value="${esc(draft.customEndpoint || "")}" />
            </div>
          `
              : ""
          }

          <div style="margin-top:12px;">
            <label class="ai-form-label">Ganti API Key Server (${esc(prov.name)}) — <span style="font-weight:500;color:#64748b;">Opsional, kosongkan untuk tetap menggunakan API Key yang sudah terpasang</span></label>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="password" id="admAiApiKeyInput" name="simeta_server_apikey" class="select-input ai-eq-control" style="flex:1;min-width:240px;" placeholder="${esc(prov.keyPlaceholder)}" value="${esc(draft.newApiKey)}" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" />
              <button type="button" class="btn btn-outline-dark ai-eq-btn" id="btnAdmTestAi" ${isBusy ? "disabled" : ""}>🔌 Uji Koneksi Server</button>
            </div>
            <div style="font-size:11.5px;color:#64748b;margin-top:4px;">${esc(prov.helpText)}</div>
          </div>

          ${
            draft.provider === "gemini"
              ? `
            <div class="memo-box" style="margin-top:14px;margin-bottom:0;border-left-color:#6366f1;background:linear-gradient(135deg,#eef2ff 0%,#f8fafc 100%);padding:12px 14px;">
              <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:12.5px;color:#1e293b;">
                <input type="checkbox" id="admAiFallbackToggle" ${draft.enableFallback !== false ? "checked" : ""} style="margin-top:3px;width:16px;height:16px;" />
                <span>
                  <strong>Smart Auto-Fallback Pro → Gemini 4 / 3.5 (Sangat Direkomendasikan)</strong><br/>
                  <span style="color:#475569;">Jika model Pro (<code>gemini-3.1-pro-preview</code> / <code>gemini-4-neon</code>) mengalami batas kuota (HTTP 429 Free Tier) atau overload (503), server otomatis mengalihkan ke <code>gemini-4-hydrogen</code> / <code>gemini-3.5-flash</code> agar peserta tetap mendapat respon AI real-time tanpa error.</span>
                </span>
              </label>
            </div>
          `
              : ""
          }

          ${
            statusBanner
              ? `<div class="ai-test-result" style="margin-top:12px;${
                  statusKind === "ok"
                    ? "background:#ecfdf5;border-color:#6ee7b7;color:#065f46;"
                    : statusKind === "err"
                    ? "background:#fef2f2;border-color:#fca5a5;color:#991b1b;"
                    : ""
                }">${statusBanner}</div>`
              : ""
          }

          <details ${proxyTtsExpanded ? "open" : ""} id="admTtsWorkerDetails" style="margin-top:14px;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;background:#f8fafc;">
            <summary style="cursor:pointer;font-weight:700;font-size:13px;color:#0f172a;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>🎙️ Suara AI Call Natural Studio (Endpoint <code>/tts</code> Cloudflare Worker)</span>
              <span style="font-size:11px;padding:2px 8px;border-radius:999px;${
                proxyTtsProbeState === "ready"
                  ? "background:#dcfce7;color:#166534;border:1px solid #86efac;"
                  : proxyTtsProbeState === "unsupported"
                  ? "background:#fef3c7;color:#92400e;border:1px solid #fcd34d;"
                  : "background:#e2e8f0;color:#475569;border:1px solid #cbd5e1;"
              }">${
                proxyTtsProbeState === "ready"
                  ? "● Studio Voice Aktif"
                  : proxyTtsProbeState === "unsupported"
                  ? "⚠ Belum Terpasang di Worker"
                  : "○ Belum Diuji"
              }</span>
            </summary>
            <div style="margin-top:10px;font-size:12px;color:#475569;line-height:1.55;">
              Endpoint <code>${esc(DEFAULT_PROXY_URL)}/tts</code> opsional untuk suara panggilan telepon ultra-natural (Gemini 2.5 Flash TTS / OpenAI TTS). Jika belum dipasang di Cloudflare Worker, SIMETA otomatis memakai suara Neural OS + Google Bilingual Cadence.
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnAdmTestTts" ${isBusy ? "disabled" : ""}>🔊 Uji Endpoint /tts</button>
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnCopyWorkerTts">📋 Salin Kode Worker /tts</button>
              </div>
              <pre style="margin-top:10px;padding:10px;border-radius:8px;background:#0f172a;color:#e2e8f0;font-size:11px;overflow:auto;max-height:180px;">${esc(WORKER_TTS_SNIPPET)}</pre>
              <div style="font-size:11px;color:#64748b;">Versi lengkap dengan CORS &amp; OpenAI fallback tersedia di file <code>cloudflare-worker-tts-snippet.js</code>.</div>
            </div>
          </details>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid #e2e8f0;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-dark ai-eq-btn" id="btnAdmSyncAi" ${isBusy ? "disabled" : ""}>🔄 Sinkronkan Status Server</button>
              ${
                serverMeta.usingCustomKey
                  ? `<button type="button" class="btn btn-outline-dark ai-eq-btn" id="btnAdmResetKey" ${isBusy ? "disabled" : ""}>↩ Kembalikan API Key Default</button>`
                  : ""
              }
            </div>
            <button type="button" class="btn btn-primary ai-eq-btn" id="btnAdmSaveAi" ${isBusy ? "disabled" : ""}>${isBusy ? "⏳ Menyimpan..." : "✓ Simpan Konfigurasi ke Server"}</button>
          </div>
        </div>
      `;

      const readDraft = () => {
        const mEl = containerEl.querySelector("#admAiModelInput");
        const kEl = containerEl.querySelector("#admAiApiKeyInput");
        const sEl = containerEl.querySelector("#admAiStrictSelect");
        const uEl = containerEl.querySelector("#admAiCustomUrl");
        const fEl = containerEl.querySelector("#admAiFallbackToggle");
        if (mEl) draft.model = mEl.value.trim() || PROVIDERS[draft.provider].defaultModel;
        if (kEl) draft.newApiKey = kEl.value.trim();
        if (sEl) draft.strictness = sEl.value;
        if (uEl) draft.customEndpoint = uEl.value.trim();
        if (fEl) draft.enableFallback = fEl.checked;
      };

      containerEl.querySelectorAll("[data-adm-prov]").forEach((btn) => {
        btn.addEventListener("click", () => {
          readDraft();
          const pKey = btn.getAttribute("data-adm-prov");
          draft.provider = pKey;
          draft.model = PROVIDERS[pKey].defaultModel;
          statusBanner = "";
          render();
        });
      });

      const syncBtn = containerEl.querySelector("#btnAdmSyncAi");
      if (syncBtn) {
        syncBtn.addEventListener("click", async () => {
          isBusy = true;
          statusKind = "info";
          statusBanner = "⏳ Mengambil status terbaru dari SIMETA AI Proxy Server...";
          render();
          const res = await syncServerConfig();
          isBusy = false;
          if (res.ok) {
            draft = { ...res.config, newApiKey: "" };
            statusKind = "ok";
            statusBanner = `🟢 Sinkronisasi berhasil! Model aktif di server: <strong>${esc(draft.model)}</strong> (${esc((PROVIDERS[draft.provider] || PROVIDERS.gemini).name)}).`;
          } else {
            statusKind = "err";
            statusBanner = `🔴 Gagal sinkronisasi: ${esc(res.reason)}`;
          }
          render();
        });
      }

      const executeWithAuth = async (fn) => {
        let creds = await resolveAdminCredentials(adminUser, false);
        if (!creds) return;
        let out = await fn(creds);
        if (out && out.status === 403) {
          clearAdminAuthHash();
          creds = await resolveAdminCredentials(adminUser, true);
          if (!creds) return;
          out = await fn(creds);
        }
        return out;
      };

      const testBtn = containerEl.querySelector("#btnAdmTestAi");
      if (testBtn) {
        testBtn.addEventListener("click", async () => {
          readDraft();
          isBusy = true;
          statusKind = "info";
          statusBanner = `⏳ Menguji koneksi ke ${esc((PROVIDERS[draft.provider] || PROVIDERS.gemini).name)} (${esc(draft.model)}) melalui Server Proxy...`;
          render();

          const ping = await executeWithAuth((creds) =>
            testAdminServerConnection({
              ...creds,
              provider: draft.provider,
              model: draft.model,
              customEndpoint: draft.customEndpoint,
              enableFallback: draft.enableFallback,
              apiKey: draft.newApiKey || undefined
            })
          );

          isBusy = false;
          if (!ping) {
            statusBanner = "";
            render();
            return;
          }
          if (ping.ok) {
            statusKind = "ok";
            const fbNote = ping.fallbackUsed
              ? `<br/><span style="font-size:12px;color:#b45309;">ℹ️ Catatan: Model <code>${esc(ping.requestedModel)}</code> mengembalikan batas kuota Free Tier, sehingga Auto-Fallback otomatis melayani via <code>${esc(ping.usedModel)}</code> agar peserta tetap lancar.</span>`
              : "";
            statusBanner = `🟢 Koneksi Berhasil dalam <strong>${ping.latencyMs} ms</strong> (Model aktif: <code>${esc(ping.usedModel)}</code>)!<br/>Respon: "${esc(ping.text)}"${fbNote}`;
          } else {
            statusKind = "err";
            statusBanner = `🔴 Gagal terhubung: ${esc(ping.error || ping.reason || "Error tidak diketahui")}`;
          }
          render();
        });
      }

      const saveBtn = containerEl.querySelector("#btnAdmSaveAi");
      if (saveBtn) {
        saveBtn.addEventListener("click", async () => {
          readDraft();
          isBusy = true;
          statusKind = "info";
          statusBanner = "⏳ Menyimpan konfigurasi terpusat ke Cloudflare Server...";
          render();

          const res = await executeWithAuth((creds) =>
            saveAdminServerConfig({
              ...creds,
              provider: draft.provider,
              model: draft.model,
              strictness: draft.strictness,
              enableFallback: draft.enableFallback,
              customEndpoint: draft.customEndpoint,
              apiKey: draft.newApiKey || undefined
            })
          );

          isBusy = false;
          if (!res) {
            statusBanner = "";
            render();
            return;
          }
          if (res.ok) {
            draft = { ...res.config, newApiKey: "" };
            statusKind = "ok";
            statusBanner = `✓ Konfigurasi tersimpan di Server! Seluruh peserta kini otomatis menggunakan <strong>${esc((PROVIDERS[draft.provider] || PROVIDERS.gemini).name)} — ${esc(draft.model)}</strong>.`;
            updateTopbarAiBadge();
            if (typeof onSaved === "function") onSaved(res.config);
          } else {
            statusKind = "err";
            statusBanner = `🔴 Gagal menyimpan: ${esc(res.reason)}`;
          }
          render();
        });
      }

      const resetKeyBtn = containerEl.querySelector("#btnAdmResetKey");
      if (resetKeyBtn) {
        resetKeyBtn.addEventListener("click", async () => {
          readDraft();
          isBusy = true;
          statusKind = "info";
          statusBanner = "⏳ Mengembalikan ke API Key Gemini Default Server...";
          render();

          const res = await executeWithAuth((creds) =>
            saveAdminServerConfig({
              ...creds,
              provider: "gemini",
              model: "gemini-3.1-pro-preview",
              strictness: draft.strictness,
              enableFallback: true,
              customEndpoint: "",
              resetToDefaultKey: true
            })
          );

          isBusy = false;
          if (res && res.ok) {
            draft = { ...res.config, newApiKey: "" };
            statusKind = "ok";
            statusBanner = "✓ API Key dikembalikan ke Gemini Default Server (terenkripsi) dengan model Pro.";
            updateTopbarAiBadge();
          } else if (res) {
            statusKind = "err";
            statusBanner = `🔴 Gagal mereset API Key: ${esc(res.reason)}`;
          }
          render();
        });
      }

      const ttsDetails = containerEl.querySelector("#admTtsWorkerDetails");
      if (ttsDetails) {
        ttsDetails.addEventListener("toggle", () => {
          proxyTtsExpanded = ttsDetails.open;
        });
      }

      const testTtsBtn = containerEl.querySelector("#btnAdmTestTts");
      if (testTtsBtn) {
        testTtsBtn.addEventListener("click", async () => {
          proxyTtsExpanded = true;
          isBusy = true;
          statusKind = "info";
          statusBanner = "⏳ Menguji endpoint Studio Neural Voice `/tts` di Cloudflare Worker...";
          render();
          const probe = await synthesizeHumanSpeech({
            text: "Halo, ini pengujian suara natural Studio Voice SIMETA.",
            gender: "female",
            partnerName: "Admin",
            force: true
          });
          isBusy = false;
          if (probe.ok) {
            statusKind = "ok";
            statusBanner = "🟢 Endpoint `/tts` aktif! Panggilan telepon peserta kini memakai suara Studio Neural.";
            if (probe.isObjectUrl && probe.audioUrl) {
              try { URL.revokeObjectURL(probe.audioUrl); } catch (_) {}
            }
          } else {
            statusKind = "err";
            statusBanner = `⚠ Endpoint <code>/tts</code> merespons: <strong>${esc(probe.reason || "unsupported")}</strong>. Tempelkan kode di bawah ke Cloudflare Worker jika ingin mengaktifkan Studio Voice.`;
          }
          render();
        });
      }

      const copyTtsBtn = containerEl.querySelector("#btnCopyWorkerTts");
      if (copyTtsBtn) {
        copyTtsBtn.addEventListener("click", async () => {
          proxyTtsExpanded = true;
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(WORKER_TTS_SNIPPET);
              statusKind = "ok";
              statusBanner = "📋 Potongan kode <code>/tts</code> berhasil disalin ke clipboard!";
            } else {
              statusKind = "info";
              statusBanner = "Silakan blok &amp; salin kode Worker <code>/tts</code> dari kotak hitam di bawah.";
            }
          } catch (_) {
            statusKind = "info";
            statusBanner = "Silakan blok &amp; salin kode Worker <code>/tts</code> dari kotak hitam di bawah.";
          }
          render();
        });
      }
    }

    render();
    syncServerConfig().then((res) => {
      if (res && res.ok && document.body.contains(containerEl)) {
        draft = { ...res.config, newApiKey: draft.newApiKey };
        render();
      }
    });
  }

  function openAiControlCenter() {
    if (!isCurrentUserAdmin()) {
      if (window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
        window.SimetaDialog.alert({
          variant: "info",
          icon: "shield",
          badge: "KHUSUS ADMINISTRATOR",
          title: "Pengaturan AI Terkelola Pusat",
          message: "SIMETA AI Engine sudah dikonfigurasi otomatis oleh Administrator. Perubahan provider, model, atau API Key hanya dapat dilakukan melalui Panel Admin."
        });
      }
      return;
    }

    const existing = document.getElementById("simetaAiHubOverlay");
    if (existing) existing.remove();

    let adminUser = null;
    try {
      adminUser = JSON.parse(localStorage.getItem("askrindo_session_v1") || "null");
    } catch {}

    const overlay = document.createElement("div");
    overlay.id = "simetaAiHubOverlay";
    overlay.className = "pb-modal-overlay";
    overlay.innerHTML = `
      <div class="ai-hub-dialog" role="dialog" aria-modal="true" aria-label="SIMETA AI Engine Control Center (Admin)">
        <div class="ai-hub-head">
          <div>
            <div class="ai-hub-kicker">ADMIN-ONLY NEURAL CORE CONTROL</div>
            <h3>⚡ Pengaturan SIMETA AI Engine (Server Terpusat)</h3>
            <p>Konfigurasi provider, model Gemini Pro, kalibrasi BARS, dan API Key terenkripsi untuk seluruh peserta asesmen.</p>
          </div>
          <button type="button" class="ai-hub-close-btn" id="aiHubClose">✕ Tutup</button>
        </div>
        <div class="ai-hub-body" id="aiHubAdminMount"></div>
      </div>
    `;
    overlay.querySelector("#aiHubClose").addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });
    document.body.appendChild(overlay);
    renderAdminAiSettingsPanel(overlay.querySelector("#aiHubAdminMount"), { adminUser });
  }

  // ==========================================================================
  // 9. DYNAMIC AI SCENARIO GENERATOR MODAL LAUNCHER
  // ==========================================================================
  function openScenarioGeneratorModal({ gradeId = "BOD-3", onLaunchScenario }) {
    const existing = document.getElementById("simetaGenOverlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "simetaGenOverlay";
    overlay.className = "pb-modal-overlay";
    overlay.innerHTML = `
      <div class="ai-hub-dialog" style="max-width:620px;">
        <div class="ai-hub-head">
          <div>
            <div class="ai-hub-kicker">ZERO-HARDCODE SCENARIO SYNTHESIZER</div>
            <h3>✨ Generate Skenario Assessment Dinamis (AI)</h3>
            <p>Ciptakan kasus simulasi Virtual Office baru secara real-time (Email, Chat, Telepon, Dokumen Data &amp; Rubrik BARS) — tidak mengulang soal statis!</p>
          </div>
          <button type="button" class="pb-modal-close" id="genCloseBtn">✕ Tutup</button>
        </div>
        <div class="ai-hub-body">
          <div class="ai-hub-form-grid">
            <div>
              <label class="ai-form-label">Semesta Perusahaan Simulasi</label>
              <select id="genUniverse" class="select-input" style="width:100%;">
                <option value="amboja">🌱 AMBOJA — Teknologi Pangan Bumi &amp; Antariksa</option>
                <option value="nusaenerga">⚡ NUSAENERGA — Energi Bersih, Smart Grid &amp; Baterai EV</option>
                <option value="vitalis">🧬 VITALIS MEDIKA — Biofarma, Diagnostik AI &amp; RS Pintar</option>
                <option value="samudra">⚓ SAMUDRA LOGISTIK — Pelabuhan Otomatis &amp; Maritim AI</option>
                <option value="ifg">🛡️ Asuransi Kredit &amp; Penjaminan (IFG / Askrindo)</option>
              </select>
            </div>
            <div>
              <label class="ai-form-label">Level Jabatan Target</label>
              <select id="genGrade" class="select-input" style="width:100%;">
                <option value="BOD-3" ${gradeId === "BOD-3" ? "selected" : ""}>BOD-3 (Grade 15–16 • GM / Pinca Utama)</option>
                <option value="BOD-4" ${gradeId === "BOD-4" ? "selected" : ""}>BOD-4 (Grade 12–14 • AVP / Kasi)</option>
              </select>
            </div>
          </div>

          <div class="ai-hub-form-grid" style="margin-top:12px;">
            <div>
              <label class="ai-form-label">Fokus Unit / Masalah</label>
              <select id="genUnit" class="select-input" style="width:100%;">
                <option value="Operasional & Kualitas Produksi">Operasional &amp; Kualitas Produksi</option>
                <option value="Underwriting & Mitigasi Risiko">Underwriting &amp; Mitigasi Risiko</option>
                <option value="Klaim & Layanan Mitra Strategis">Klaim &amp; Layanan Mitra Strategis</option>
                <option value="Subrogasi, Keuangan & Tata Kelola">Subrogasi, Keuangan &amp; Tata Kelola</option>
                <option value="Transformasi Digital & SDM">Transformasi Digital &amp; SDM</option>
              </select>
            </div>
            <div>
              <label class="ai-form-label">Tingkat Tekanan Krisis</label>
              <select id="genDiff" class="select-input" style="width:100%;">
                <option value="high-stakes">🔥 High-Stakes Crisis (Standar Assessment Center)</option>
                <option value="board-dilemma">💎 Board-Level Dilemma (Sangat Menantang)</option>
                <option value="normal">📘 Normal Operational Challenge</option>
              </select>
            </div>
          </div>

          <div id="genStatusBox" style="margin-top:14px;display:none;" class="ai-test-result"></div>

          <div class="ai-hub-footer">
            <span style="font-size:12px;color:#64748b;">Engine: <strong>${isLiveLlmReady() ? "🟢 Live Neural LLM" : "🟣 Procedural AI Synthesizer"}</strong></span>
            <button type="button" class="btn btn-primary" id="btnRunScenarioGen">⚡ Generate &amp; Mulai Simulasi</button>
          </div>
        </div>
      </div>
    `;

    overlay.querySelector("#genCloseBtn").addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });

    overlay.querySelector("#btnRunScenarioGen").addEventListener("click", async () => {
      const btn = overlay.querySelector("#btnRunScenarioGen");
      const statusBox = overlay.querySelector("#genStatusBox");
      const universe = overlay.querySelector("#genUniverse").value;
      const gId = overlay.querySelector("#genGrade").value;
      const unit = overlay.querySelector("#genUnit").value;
      const difficulty = overlay.querySelector("#genDiff").value;

      btn.disabled = true;
      btn.textContent = "⏳ Merancang Kasus & Stakeholder...";
      statusBox.style.display = "block";
      statusBox.textContent = "🧠 AI sedang menyusun dilema eksekutif, data kuantitatif, 2 email, 2 stakeholder chat, 1 krisis telepon, dan dokumen referensi...";

      const res = await generateDynamicScenario({ gradeId: gId, unit, universe, difficulty });
      if (res.ok && res.scenario) {
        overlay.remove();
        if (typeof onLaunchScenario === "function") {
          onLaunchScenario(gId, res.scenario);
        }
      } else {
        btn.disabled = false;
        btn.textContent = "⚡ Generate & Mulai Simulasi";
        statusBox.textContent = "⚠ Gagal menghasilkan skenario. Silakan coba lagi.";
      }
    });

    document.body.appendChild(overlay);
  }

  // ==========================================================================
  // 10. SHARED DETAILED FEEDBACK HELPERS & SAVED FEEDBACK MODAL
  // ==========================================================================
  function safeRichHtml(raw) {
    return String(raw || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/&lt;(\/?(?:strong|em|code|br\s*\/?))&gt;/gi, "<$1>");
  }

  function getGradeTipsData(gradeId, ctx = {}) {
    const isBod5 = String(gradeId || "").toUpperCase() === "BOD-5";
    const missingKw = Array.isArray(ctx.missingKeywords) ? ctx.missingKeywords : [];

    if (isBod5) {
      return {
        gradeLabel: "BOD-5 (Officer / Analyst / Supervisor)",
        rules: [
          {
            title: "1. CAP Interview (STAR) — Gunakan Porsi 15% S • 15% T • 50% A ('Saya') • 20% R (Angka)",
            badExample: "“Kami di tim pemasaran bekerja keras memperbaiki layanan sehingga mitra senang.” (Terlalu 'kami', tanpa aksi teknis pribadi & tanpa angka).",
            goodExample: "“Saya memetakan 12 akun bermasalah, memimpin kunjungan negosiasi ke 6 mitra utama, dan menyusun SOP SLA 3 hari. Hasilnya NPL turun dari 4,4% ke 2,3% dan premi naik +18% (Rp 4,2 M) dalam 1 kuartal.”",
            tip: "Selalu sebut angka Before → After dan jangan biarkan timer 60 menit habis dalam kondisi idle."
          },
          {
            title: "2. Tes Kognitif & MOVE SJT — Prioritaskan Keputusan Etis, Cepat & Kolaboratif",
            badExample: "Langsung melempar masalah ke atasan tanpa analisis awal, atau melanggar SOP demi target jangka pendek.",
            goodExample: "Validasi fakta/data dalam batas kewenangan, koordinasikan dengan unit terkait secara konstruktif, dan tetapkan mitigasi sesuai tata kelola (GCG/OJK).",
            tip: "Pada tes kognitif berwaktu, kerjakan soal cepat lebih dulu dan pakai metode eliminasi agar tidak kehabisan waktu."
          },
          {
            title: "3. Analisa Kasus Bisnis — Wajib 4 Blok Terstruktur",
            badExample: "Menulis 1 paragraf opini umum seperti 'perlu efisiensi dan koordinasi lebih baik'.",
            goodExample: "Blok 1: Akar masalah + angka; Blok 2: Opsi solusi & trade-off biaya-risiko; Blok 3: Mitigasi kepatuhan; Blok 4: PIC + Target KPI + Deadline pasti.",
            tip: "Sertakan minimal 2 angka dari soal dan 1 rencana cadangan (Plan B) bila asumsi bisnis meleset."
          },
          {
            title: "4. SIMETA-5P (OCEAN) & Presentasi Video 60–120 Detik",
            badExample: "Berbicara berputar-putar di video tanpa struktur atau menekan suara terlalu pelan.",
            goodExample: "Struktur Video: 15 detik pembuka (peran & proposisi nilai) → 45 detik 2–3 bukti pencapaian berangka → 20 detik visi kontribusi BOD-5. Pastikan kamera jelas & suara tegas.",
            tip: "Pada OCEAN, jawab konsisten mencerminkan perilaku kerja nyata; jadikan dimensi terendah sebagai pengingat agar lebih aktif terlihat saat simulasi."
          }
        ]
      };
    }

    const contextualTip = missingKw.length
      ? [
          {
            title: "5. Sisipkan Isu Kunci Skenario yang Sempat Terlewat",
            badExample: "Hanya menjawab normatif tanpa menyinggung terminologi & data spesifik dari brief/referensi kasus.",
            goodExample: `Integrasikan konsep kunci seperti ${missingKw.slice(0, 4).join(", ")} ke dalam keputusan Email, negosiasi Call, dan Action Plan Dokumen.`,
            tip: "Gunakan daftar kata kunci pada Dokumen Referensi & Booklet sebelum mengirim respons resmi."
          }
        ]
      : [];

    return {
      gradeLabel: `${gradeId || "BOD-3 / BOD-4"} (Executive Virtual Office)`,
      rules: [
        {
          title: "1. Menit 1–4: Gali Angka dari Dokumen Referensi & Company Booklet",
          badExample: "Langsung membalas Email tanpa membuka berkas PDF/referensi pendukung.",
          goodExample: "Catat 3–5 angka penting (NPL, RBC, batas anggaran, KPI target, SLA) lalu kutip langsung saat membalas Email, Chat, Call, dan Dokumen Analisa.",
          tip: "Sistem menilai apakah keputusan Anda berbasis bukti faktual kasus."
        },
        {
          title: "2. Email Masuk: Gunakan Pola BLUF (Bottom Line Up Front)",
          badExample: "Menulis 2 kalimat singkat: 'Baik saya setujui, silakan tim koordinasi dan lapor ke saya.'",
          goodExample: "Paragraf 1: Keputusan inti + angka batasan; Paragraf 2: Analisa risiko/SOP & mitigasi; Paragraf 3: Penunjukan PIC per unit + deadline hari & jam + jadwal review mingguan.",
          tip: "Wajib balas kedua Email (masing-masing ≥ 60 kata) agar BARS Decision Making & Driving Execution maksimal."
        },
        {
          title: "3. Chat & Live Call: Kunci Komitmen 4-W & Jaga Trust ≥ 75%",
          badExample: "Menyalahkan staf secara defensif atau hanya memberi 1 jawaban pendek lalu menutup telepon.",
          goodExample: "Angkat telepon ≤ 10 detik, bangun 3+ putaran dialog (empati → gali kendala → arahkan opsi komersial & SOP → rekap 4-W: What, Who, When, Measure).",
          tip: "Jangan biarkan salah satu kontak Chat tidak dibalas."
        },
        {
          title: "4. Dokumen Analisa 3 Bagian & Wajib Finalisasi Hingga Selesai",
          badExample: "Hanya menjawab telepon lalu menutup browser tanpa mengisi Dokumen atau menekan 'Selesaikan Assessment'.",
          goodExample: "Isi lengkap Executive Summary, Analisa Akar Masalah & Risiko, dan Action Plan (PIC/KPI/Timeline) secara sinkron, lalu tekan tombol 'Selesaikan Assessment' hingga Dossier 6-BARS muncul.",
          tip: "Tanpa menekan tombol Finalisasi, Cloud hanya menyimpan rekaman suara parsial bukan Dossier utuh."
        },
        ...contextualTip
      ]
    };
  }

  function renderChannelAuditHtml(channelAudit, matchedKw = [], missingKw = []) {
    if (!Array.isArray(channelAudit) || !channelAudit.length) return "";
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const statusLabel = (st) =>
      st === "strong" ? "Kuat" : st === "developing" ? "Cukup / Perlu Pendalaman" : "Kosong / Gap";
    const statusCls = (st) =>
      st === "strong" ? "strong" : st === "developing" ? "developing" : "gap";

    return `
      <div class="ai-panel-card" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="color:#002B49;margin:0;">📋 Rincian Hasil yang Sudah Dikerjakan (Audit 4 Kanal Simulasi)</h4>
          <span style="font-size:11.5px;color:#64748b;">Dihitung langsung dari jawaban aktual Email, Chat, Call &amp; Docs Anda</span>
        </div>
        <div class="ai-audit-grid">
          ${channelAudit
            .map(
              (c) => `
            <div class="ai-audit-card ${statusCls(c.status)}">
              <div class="ai-audit-head">
                <div class="ai-audit-title">${esc(c.icon || "📌")} ${esc(c.channel)}</div>
                <span class="ai-audit-badge ${statusCls(c.status)}">${statusLabel(c.status)}</span>
              </div>
              <div class="ai-audit-metric">${esc(c.metric)}</div>
              <div class="ai-audit-summary">${esc(c.summary)}</div>
              <div class="ai-audit-missed"><strong>Celah / Catatan:</strong> ${esc(c.missed)}</div>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          matchedKw.length || missingKw.length
            ? `<div class="ai-kw-strip">
                 ${matchedKw.length ? `<div><strong>✓ Kata Kunci Skenario Terpenuhi:</strong> ${matchedKw.slice(0, 8).map((k) => `<span class="ai-kw-chip ok">${esc(k)}</span>`).join("")}</div>` : ""}
                 ${missingKw.length ? `<div style="margin-top:6px;"><strong>⚠ Belum Tersentuh dalam Jawaban:</strong> ${missingKw.slice(0, 8).map((k) => `<span class="ai-kw-chip miss">${esc(k)}</span>`).join("")}</div>` : ""}
               </div>`
            : ""
        }
      </div>
    `;
  }

  function renderOceanRadarSvg(dims) {
    if (!dims || typeof dims !== "object") return "";
    const keys = Object.keys(dims);
    const n = keys.length;
    if (n < 3) return "";
    const cx = 175, cy = 138, rMax = 88;
    const pts = keys.map((k, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const val = Math.max(0, Math.min(100, Number(dims[k]) || 0)) / 100;
      const x = cx + Math.cos(ang) * rMax * val;
      const y = cy + Math.sin(ang) * rMax * val;
      const lx = cx + Math.cos(ang) * (rMax + 26);
      const ly = cy + Math.sin(ang) * (rMax + 22);
      const ax = cx + Math.cos(ang) * rMax;
      const ay = cy + Math.sin(ang) * rMax;
      return { k, val: Math.round(val * 100), x, y, lx, ly, ax, ay };
    });
    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const gridRings = [0.25, 0.5, 0.75, 1]
      .map((s) => {
        const ringPts = keys
          .map((_, i) => {
            const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
            return `${(cx + Math.cos(ang) * rMax * s).toFixed(1)},${(cy + Math.sin(ang) * rMax * s).toFixed(1)}`;
          })
          .join(" ");
        return `<polygon points="${ringPts}" fill="none" stroke="#dbeafe" stroke-width="1"/>`;
      })
      .join("");
    return `
      <svg viewBox="0 0 350 280" style="width:100%;max-width:330px;display:block;margin:0 auto;">
        ${gridRings}
        ${pts.map((p) => `<line x1="${cx}" y1="${cy}" x2="${p.ax.toFixed(1)}" y2="${p.ay.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
        <polygon points="${poly}" fill="rgba(0, 119, 182, 0.22)" stroke="#002B49" stroke-width="2.2"/>
        ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#F37021"/>`).join("")}
        ${pts
          .map(
            (p) => `
          <text x="${p.lx.toFixed(1)}" y="${p.ly.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#002B49">
            ${p.k === "Emotional Stability" ? "Emot. Stab" : p.k}
          </text>
          <text x="${p.lx.toFixed(1)}" y="${(p.ly + 12).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#0077B6">${p.val}%</text>
        `
          )
          .join("")}
      </svg>
    `;
  }

  function renderPersonalityProfileHtml(personality, gradeId = "BOD-4") {
    const dims = personality && (personality.dimensions || (typeof personality === "object" && !personality.overall ? personality : null));
    if (!dims || typeof dims !== "object") return "";
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const entries = Object.entries(dims).sort((a, b) => Number(b[1]) - Number(a[1]));
    if (!entries.length) return "";
    const overall =
      typeof personality.overall === "number"
        ? personality.overall
        : Math.round(entries.reduce((acc, [, v]) => acc + (Number(v) || 0), 0) / entries.length);
    const topDim = entries[0];
    const lowDim = entries[entries.length - 1];

    const dimMeta = {
      Openness: {
        role: "Inovasi, Digital Savvy & Keterbukaan Strategi",
        high: "Proaktif menggagas solusi baru, terbuka pada transformasi digital (AmbojaSync/AI), dan fleksibel menghadapi perubahan.",
        mid: "Cukup terbuka terhadap perbaikan proses sambil tetap menjaga stabilitas SOP yang berjalan.",
        low: "Cenderung memilih metode konvensional — perlu mendorong diri mengusulkan opsi inovatif di Virtual Office.",
        bridge: "Diukur nyata di Virtual Office pada kasus adopsi teknologi & opsi proyek baru."
      },
      Conscientiousness: {
        role: "Managing Work, Work Standards & Disiplin Eksekusi",
        high: "Sangat terstruktur, taat SLA, memverifikasi data kuantitatif, dan menuntaskan rencana aksi hingga detail PIC/timeline.",
        mid: "Menjaga keteraturan tugas inti namun perlu pengawasan ekstra saat tekanan beban mendadak meningkat.",
        low: "Berisiko melewatkan detail SOP/angka saat krisis — gunakan Matriks Eisenhower agar tidak ada email/dokumen terlewat.",
        bridge: "Diukur nyata pada prioritas 6 Case Email & ketuntasan pengisian Template Formulir."
      },
      Extraversion: {
        role: "Coaching, Pengarahan Lisan & Inisiatif Pemangku Kepentingan",
        high: "Percaya diri memimpin rapat krisis, proaktif menyelaraskan lintas divisi di Chat, dan asertif saat Live Call.",
        mid: "Komunikatif secara situasional; mampu berinteraksi baik ketika peran kepemimpinan menuntut kejelasan.",
        low: "Lebih nyaman bekerja di balik layar — latih ketegasan di 15 detik awal Live Call & inisiatif coaching tim.",
        bridge: "Diukur nyata pada sesi Live Call (Voice) & Chat Coaching bersama tim."
      },
      Agreeableness: {
        role: "Building Partnerships, Valuing Differences & Customer Focus",
        high: "Empatik, menjaga kepercayaan mitra, inklusif terhadap keberagaman tim, serta lihai menegosiasikan kesepakatan win-win.",
        mid: "Mampu menyeimbangkan ketegasan aturan dengan hubungan baik pemangku kepentingan.",
        low: "Nada komunikasi berisiko terdengar terlalu kaku/defensif saat mitra menekan — jaga empati tanpa mengorbankan prinsip.",
        bridge: "Diukur nyata pada skor Kepercayaan (Trust %) Chat & Customer Orientation."
      },
      "Emotional Stability": {
        role: "Adaptability & Ketahanan di Bawah Tekanan Krisis",
        high: "Tetap tenang, objektif, dan jernih mengambil keputusan meski menerima komplain mendesak & kendala teknis bersamaan.",
        mid: "Cukup stabil dalam situasi normal namun tetap membutuhkan jeda terstruktur saat eskalasi memuncak.",
        low: "Rentan terburu-buru saat batas waktu menipis — ikuti urutan Kuadran I–IV agar fokus tetap terjaga.",
        bridge: "Diukur nyata saat merespon panggilan darurat & batas waktu Virtual Office."
      }
    };

    return `
      <div class="ai-panel-card simeta-ocean-card" style="margin-bottom:14px;">
        <div class="ai-panel-head">
          <h4>🧠 Tahap 1 — Profil Kepribadian Kerja 5 Dimensi (SIMETA-5P / OCEAN)</h4>
          <span class="pill pill-green" style="font-size:11.5px;">Skor Keseimbangan: ${overall}/100${personality.itemsAnswered ? ` • ${personality.itemsAnswered} Pernyataan` : ""}</span>
        </div>
        <div class="ai-analytics-grid" style="align-items:center;">
          <div>
            ${renderOceanRadarSvg(dims)}
            <div style="text-align:center;font-size:12px;color:#475569;margin-top:4px;">
              Kekuatan Alami: <strong style="color:#059669;">${esc(topDim[0])} (${topDim[1]}%)</strong> • Area Observasi: <strong style="color:#d97706;">${esc(lowDim[0])} (${lowDim[1]}%)</strong>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${entries
              .map(([k, rawVal]) => {
                const v = Number(rawVal) || 0;
                const info = dimMeta[k] || { role: "Kecenderungan Perilaku Kerja", high: "Cenderung kuat.", mid: "Cenderung seimbang.", low: "Perlu penguatan perilaku tampak.", bridge: "" };
                const desc = v >= 78 ? info.high : v >= 62 ? info.mid : info.low;
                const tierColor = v >= 78 ? "#059669" : v >= 62 ? "#0077B6" : "#d97706";
                const tierText = v >= 78 ? "Dominan / Kuat" : v >= 62 ? "Seimbang / Adaptif" : "Area Observasi";
                return `
                  <div class="simeta-ocean-row">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px;">
                      <div>
                        <strong style="font-size:13px;color:#0f172a;">${esc(k)}</strong>
                        <span style="font-size:11px;color:#64748b;margin-left:6px;">(${esc(info.role)})</span>
                      </div>
                      <span class="pill" style="background:${tierColor}18;color:${tierColor};font-size:11px;font-weight:800;">${v}/100 • ${tierText}</span>
                    </div>
                    <div style="height:7px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-bottom:4px;">
                      <div style="height:100%;width:${Math.min(100, Math.max(4, v))}%;background:${tierColor};border-radius:99px;"></div>
                    </div>
                    <div style="font-size:11.5px;color:#334155;line-height:1.45;">${esc(desc)} <span style="color:#0369a1;font-weight:600;">${esc(info.bridge)}</span></div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderCapDetailHtml(capScore, capTelemetry, gradeId = "BOD-4") {
    const items = Array.isArray(capTelemetry) ? capTelemetry.filter(Boolean) : [];
    if (!items.length) return "";
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const avg = typeof capScore === "number" ? Math.round(capScore) : Math.round(items.reduce((a, b) => a + (Number(b.score) || 0), 0) / items.length);
    const avgBars = Math.min(5.0, Math.max(1.0, +(1 + (avg / 100) * 4).toFixed(2)));
    const sitOk = items.filter((x) => x.hasSituation).length;
    const fpOk = items.filter((x) => x.hasFirstPerson).length;
    const actOk = items.filter((x) => x.hasAction).length;
    const numOk = items.filter((x) => x.hasNumbers).length;
    const resOk = items.filter((x) => x.hasResultWord).length;

    return `
      <div class="ai-panel-card" style="margin-bottom:14px;">
        <div class="ai-panel-head">
          <h4>📑 Tahap 2 — Evaluasi Rinci Career Achievement Portfolio (CAP — STAR)</h4>
          <span class="pill ${avg >= 78 ? "pill-green" : avg >= 65 ? "pill-amber" : "pill-red"}" style="font-size:11.5px;">Rata-rata CAP: ${avg}/100 (≈ ${avgBars.toFixed(1)}/5.0 BARS) • ${items.length} Kompetensi</span>
        </div>
        <div class="simeta-star-pills">
          <span class="pill ${sitOk >= items.length ? "pill-green" : "pill-amber"}">Situation: ${sitOk}/${items.length}</span>
          <span class="pill ${fpOk >= items.length ? "pill-green" : "pill-amber"}">Peran "Saya": ${fpOk}/${items.length}</span>
          <span class="pill ${actOk >= items.length ? "pill-green" : "pill-amber"}">Action Jelas: ${actOk}/${items.length}</span>
          <span class="pill ${numOk >= items.length ? "pill-green" : "pill-amber"}">Metrik Angka: ${numOk}/${items.length}</span>
          <span class="pill ${resOk >= items.length ? "pill-green" : "pill-amber"}">Result Dampak: ${resOk}/${items.length}</span>
        </div>
        <div class="simeta-cap-grid">
          ${items
            .map((c, idx) => {
              const sc = Number(c.score) || 0;
              const bars = c.barsLevel || +(1 + (sc / 100) * 4).toFixed(1);
              const met = sc >= 78;
              const notes = Array.isArray(c.probingList) && c.probingList.length
                ? c.probingList[0]
                : sc >= 80
                ? "Cerita STAR kuat & terukur; pastikan perilaku yang sama terbukti langsung saat simulasi Virtual Office."
                : "Perkuat peran pribadi ('Saya'), metrik Before→After, dan hasil kuantitatif saat verifikasi di Virtual Office.";
              return `
                <div class="simeta-cap-card ${met ? "met" : "gap"}">
                  <div class="simeta-cap-top">
                    <div>
                      <div style="font-size:11px;font-weight:800;color:#64748b;">SOAL ${idx + 1} • ${esc(gradeId)}</div>
                      <strong style="font-size:13.5px;color:#002B49;">${esc(c.competency)}</strong>
                    </div>
                    <div style="text-align:right;">
                      <span class="pill ${sc === 0 ? "pill-red" : met ? "pill-green" : "pill-amber"}" style="font-size:11.5px;">${sc}/100</span>
                      <div style="font-size:10.5px;color:#64748b;margin-top:2px;">BARS ≈ ${Number(bars).toFixed(1)}/5.0</div>
                    </div>
                  </div>
                  <div class="simeta-cap-tags">
                    <span>${c.words || 0} kata</span>
                    <span class="${c.hasFirstPerson ? "ok" : "miss"}">${c.hasFirstPerson ? "✓" : "✗"} "Saya"</span>
                    <span class="${c.hasNumbers ? "ok" : "miss"}">${c.hasNumbers ? "✓" : "✗"} Angka</span>
                    <span class="${c.hasResultWord ? "ok" : "miss"}">${c.hasResultWord ? "✓" : "✗"} Hasil</span>
                    ${c.totalIndCount ? `<span>Indikator ${c.matchedIndCount || 0}/${c.totalIndCount}</span>` : ""}
                  </div>
                  ${c.answerExcerpt ? `<div class="simeta-cap-excerpt">“${esc(c.answerExcerpt)}”</div>` : ""}
                  <div class="simeta-cap-note"><strong>Probing &amp; Catatan Asesor:</strong> ${esc(c.aiFeedback || notes)}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderContinuitySynthesisHtml({ personality = null, cap = null, capTelemetry = null, potraiTelemetry = null, gradeId = "BOD-4" } = {}) {
    const dims = personality && (personality.dimensions || (typeof personality === "object" && !personality.overall ? personality : null));
    const capItems = Array.isArray(capTelemetry) ? capTelemetry.filter(Boolean) : [];
    const voList = Array.isArray(potraiTelemetry) ? potraiTelemetry.filter(Boolean) : [];
    if (!dims && !capItems.length && !voList.length) return "";
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Stage 1 metrics
    const dimEntries = dims ? Object.entries(dims).sort((a, b) => Number(b[1]) - Number(a[1])) : [];
    const oceanOverall = dims
      ? typeof personality.overall === "number"
        ? personality.overall
        : Math.round(dimEntries.reduce((a, [, v]) => a + (Number(v) || 0), 0) / Math.max(1, dimEntries.length))
      : null;
    const oceanTop = dimEntries[0];
    const oceanLow = dimEntries[dimEntries.length - 1];

    // Stage 2 metrics
    const capAvg =
      typeof cap === "number"
        ? Math.round(cap)
        : capItems.length
        ? Math.round(capItems.reduce((a, b) => a + (Number(b.score) || 0), 0) / capItems.length)
        : null;
    const capSorted = [...capItems].sort((a, b) => (b.score || 0) - (a.score || 0));
    const capTop = capSorted[0];
    const capLow = capSorted[capSorted.length - 1];

    // Stage 3 metrics
    const voLatest = voList.length ? voList[voList.length - 1] : null;
    const voAvg = voList.length ? Math.round(voList.reduce((a, v) => a + (Number(v.score) || 0), 0) / voList.length) : null;
    const voBars = voLatest && voLatest.compositeBars ? Number(voLatest.compositeBars) : voAvg ? +(1 + (voAvg / 100) * 4).toFixed(2) : null;
    const voComps = voLatest && Array.isArray(voLatest.competencies) ? [...voLatest.competencies].sort((a, b) => b.score - a.score) : [];
    const voTop = voComps[0];
    const voLow = voComps[voComps.length - 1];

    // Cross-Stage Triangulation Insights
    const insights = [];
    if (dims && voLatest) {
      const voT = voLatest.telemetry || {};
      const lowName = oceanLow ? oceanLow[0] : "";
      const lowScore = oceanLow ? Number(oceanLow[1]) : 0;
      if (lowName === "Extraversion" && lowScore < 72) {
        const callOk = Boolean(voT.callHandled) && (voT.callTurns || 0) >= 2;
        insights.push({
          tag: callOk ? "TERATASI DI SIMULASI" : "TERKONFIRMASI DI SIMULASI",
          color: callOk ? "#059669" : "#d97706",
          title: `Personality (${lowName} ${lowScore}%) → Interaksi Call & Chat`,
          text: callOk
            ? `Meskipun kecenderungan alami Extraversion Anda moderat (${lowScore}%), Anda tetap aktif menangani Live Call (${voT.callTurns || 1} giliran) dan merespons ${voT.chatContactsReplied || 0}/${voT.chatTotalContacts || 2} channel Chat.`
            : `Skor Extraversion moderat (${lowScore}%) tampak selaras dengan minimnya interaksi lisan/chat (${voT.chatContactsReplied || 0}/${voT.chatTotalContacts || 2} Chat, ${voT.callHandled ? "Call singkat" : "Call belum ditangani"}).`
        });
      } else if (oceanTop) {
        insights.push({
          tag: "SINKRONISASI KEPRIBADIAN",
          color: "#0077B6",
          title: `Kekuatan ${oceanTop[0]} (${oceanTop[1]}%) → Perilaku Kerja Nyata`,
          text: `Trait dominan ${oceanTop[0]} (${oceanTop[1]}%) menjadi penopang utama gaya kerja Anda${voTop ? `, tercermin pada kompetensi simulasi tertinggi "${voTop.name}" (${Number(voTop.score).toFixed(1)}/5.0)` : ""}.`
        });
      }
    } else if (dims && capAvg !== null) {
      insights.push({
        tag: "JEMBATAN PRA-ASESMEN",
        color: "#0077B6",
        title: `OCEAN (${oceanOverall}/100) → Persiapan Pembuktian Virtual Office`,
        text: `Area observasi kepribadian pada "${oceanLow ? oceanLow[0] : "-"}" dan kompetensi CAP "${capLow ? capLow.competency : "-"}" (${capLow ? capLow.score : "-"}/100) perlu dibuktikan secara aktif melalui keputusan Email, koordinasi Chat, Live Call, dan pengisian Dokumen di Virtual Office.`
      });
    }

    if (capAvg !== null && voAvg !== null) {
      const gap = capAvg - voAvg;
      if (gap >= 10) {
        insights.push({
          tag: "SAY–DO GAP TERDETEKSI",
          color: "#dc2626",
          title: `Konsistensi CAP Masa Lalu (${capAvg}/100) vs Eksekusi Simulasi (${voAvg}/100)`,
          text: `Skor narasi pengalaman masa lalu (CAP ${capAvg}/100) lebih tinggi ${gap} poin dibanding performa simulasi real-time Virtual Office (${voAvg}/100). Fokuskan latihan pada ketuntasan kanal kerja di bawah tekanan batas waktu.`
        });
      } else if (gap <= -10) {
        insights.push({
          tag: "UNGGUL DI PRAKTIK LANGSUNG",
          color: "#059669",
          title: `Eksekusi Simulasi (${voAvg}/100) Melampaui Narasi CAP (${capAvg}/100)`,
          text: `Anda mengeksekusi simulasi Virtual Office lebih kuat (+${Math.abs(gap)} poin) dibanding skor tulisan CAP Anda. Tingkatkan dokumentasi angka dampak & peran "Saya" saat menulis portofolio STAR.`
        });
      } else {
        insights.push({
          tag: "KONSISTENSI TERVERIFIKASI",
          color: "#059669",
          title: `Keselarasan Rekam Jejak CAP (${capAvg}/100) & Simulasi (${voAvg}/100)`,
          text: `Kompetensi yang Anda paparkan di CAP masa lalu terbukti konsisten saat dieksekusi langsung pada tekanan kasus Virtual Office${voLow ? ` (area lanjut yang tetap perlu dipoles: ${voLow.name})` : ""}.`
        });
      }
    }

    return `
      <div class="simeta-continuity-card">
        <div class="ai-panel-head" style="margin-bottom:12px;">
          <div>
            <span class="pill" style="background:#002B49;color:#fff;font-size:10.5px;margin-bottom:4px;display:inline-block;">CONTINUOUS ASSESSMENT THREAD • ${esc(gradeId)}</span>
            <h4 style="margin:0;color:#002B49;font-size:16px;">🔗 Peta Kesinambungan Hasil: Personality Test → CAP → Virtual Office</h4>
          </div>
          ${voAvg !== null || capAvg !== null ? `<span class="pill pill-green">${[dims ? "1. OCEAN ✓" : "1. OCEAN -", capAvg !== null ? "2. CAP ✓" : "2. CAP -", voAvg !== null ? "3. Virtual Office ✓" : "3. Virtual Office (Berikutnya)"].join(" → ")}</span>` : ""}
        </div>

        <div class="simeta-stage-grid">
          <div class="simeta-stage-box ${dims ? "done" : "pending"}">
            <div class="simeta-stage-kicker">TAHAP 1 • PRE-ASSESSMENT</div>
            <div class="simeta-stage-title">Personality Test (OCEAN)</div>
            ${
              dims
                ? `<div class="simeta-stage-score">${oceanOverall}<span>/100</span></div>
                   <div class="simeta-stage-meta">Kuat: <strong>${esc(oceanTop[0])}</strong> (${oceanTop[1]}%)<br/>Fokus: <strong>${esc(oceanLow[0])}</strong> (${oceanLow[1]}%)</div>`
                : `<div class="simeta-stage-empty">Belum dikerjakan pada sesi ini.</div>`
            }
          </div>

          <div class="simeta-stage-box ${capAvg !== null ? "done" : "pending"}">
            <div class="simeta-stage-kicker">TAHAP 2 • REKAM JEJAK STAR</div>
            <div class="simeta-stage-title">Career Achievement Portfolio</div>
            ${
              capAvg !== null
                ? `<div class="simeta-stage-score">${capAvg}<span>/100</span></div>
                   <div class="simeta-stage-meta">${capItems.length} Kompetensi • Kuat: <strong>${esc(capTop ? capTop.competency : "-")}</strong> (${capTop ? capTop.score : "-"})<br/>Probing: <strong>${esc(capLow ? capLow.competency : "-")}</strong> (${capLow ? capLow.score : "-"})</div>`
                : `<div class="simeta-stage-empty">Belum dikerjakan pada sesi ini.</div>`
            }
          </div>

          <div class="simeta-stage-box ${voAvg !== null ? "done" : "pending"}">
            <div class="simeta-stage-kicker">TAHAP 3 • SIMULASI EKSEKUTIF</div>
            <div class="simeta-stage-title">SIMETA Virtual Office</div>
            ${
              voAvg !== null
                ? `<div class="simeta-stage-score">${voAvg}<span>/100</span> <small>(BARS ${voBars.toFixed(2)})</small></div>
                   <div class="simeta-stage-meta">Kuat: <strong>${esc(voTop ? voTop.shortName : "-")}</strong> (${voTop ? Number(voTop.score).toFixed(1) : "-"}/5)<br/>Gap: <strong>${esc(voLow ? voLow.shortName : "-")}</strong> (${voLow ? Number(voLow.score).toFixed(1) : "-"}/5)</div>`
                : `<div class="simeta-stage-empty">Tahap berikutnya: buktikan fokus observasi di simulasi Virtual Office.</div>`
            }
          </div>
        </div>

        ${
          insights.length
            ? `<div class="simeta-tri-list">
                ${insights
                  .map(
                    (ins) => `
                  <div class="simeta-tri-item" style="border-left-color:${ins.color};">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
                      <span class="pill" style="background:${ins.color}1a;color:${ins.color};font-size:10px;font-weight:800;">${esc(ins.tag)}</span>
                      <strong style="font-size:13px;color:#0f172a;">${esc(ins.title)}</strong>
                    </div>
                    <div style="font-size:12.5px;color:#334155;line-height:1.5;">${esc(ins.text)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderWorkBreakdownHtml(items) {
    if (!Array.isArray(items) || !items.length) return "";
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `
      <div class="ai-panel-card" style="margin-bottom:14px;">
        <h4 style="color:#002B49;margin-bottom:10px;">📋 Rincian Detail Hasil yang Sudah Dikerjakan</h4>
        <div class="ai-work-list">
          ${items
            .map((w) => {
              const sc = typeof w.score === "number" ? w.score : null;
              const pillCls = sc === null ? "pill-blue" : sc >= 80 ? "pill-green" : sc >= 65 ? "pill-amber" : "pill-red";
              return `
                <div class="ai-work-row">
                  <div class="ai-work-main">
                    <div class="ai-work-title">${esc(w.item)}</div>
                    <div class="ai-work-detail">${esc(w.detail)}</div>
                  </div>
                  <div class="ai-work-meta">
                    ${sc !== null ? `<span class="pill ${pillCls}">${sc}/100</span>` : ""}
                    ${w.status ? `<span class="ai-work-status">${esc(w.status)}</span>` : ""}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderGapAndImproveHtml({ strengths = [], shortcomings = [], concreteImprovements = [], legacyImprovements = [] }) {
    const normalizeImprove = concreteImprovements.length
      ? concreteImprovements
      : legacyImprovements.map((im) => (typeof im === "string" ? { area: "Langkah Perbaikan", fix: im, example: "" } : im));

    return `
      <div class="ai-gap-grid" style="margin-top:14px;">
        ${
          strengths && strengths.length
            ? `<div class="ai-panel-card ai-card-strength">
                 <h4 style="color:#047857;margin-bottom:8px;">✅ Kekuatan Nyata yang Tercatat</h4>
                 <ul class="ai-bullet-list">${strengths.map((s) => `<li>${safeRichHtml(s)}</li>`).join("")}</ul>
               </div>`
            : ""
        }
        <div class="ai-panel-card ai-card-shortcoming">
          <h4 style="color:#b45309;margin-bottom:8px;">⚠️ Kekurangan Spesifik yang Ditemukan (Gap)</h4>
          <ul class="ai-bullet-list">
            ${
              shortcomings.length
                ? shortcomings.map((s) => `<li>${safeRichHtml(s)}</li>`).join("")
                : `<li>Tidak ditemukan kekurangan struktural besar; tingkatkan ketajaman metrik finansial &amp; mitigasi cadangan.</li>`
            }
          </ul>
        </div>
      </div>
      <div class="ai-panel-card" style="margin-top:14px;">
        <h4 style="color:#1e40af;margin-bottom:10px;">🛠️ Yang Harus Di-Improve + Contoh Penerapan Standar Tinggi</h4>
        <div class="ai-improve-stack">
          ${
            normalizeImprove.length
              ? normalizeImprove
                  .map(
                    (im) => `
                <div class="ai-improve-item">
                  <div class="ai-improve-area">${safeRichHtml(im.area || "Perbaikan Prioritas")}</div>
                  <div class="ai-improve-fix">${safeRichHtml(im.fix || im)}</div>
                  ${im.example ? `<div class="ai-improve-example">💡 ${safeRichHtml(im.example)}</div>` : ""}
                </div>
              `
                  )
                  .join("")
              : `<div class="ai-improve-item"><div class="ai-improve-fix">Pertahankan penggunaan data kuantitatif (%, Rp, SLA), PIC spesifik, dan jadwal evaluasi berkala pada seluruh modul.</div></div>`
          }
        </div>
      </div>
    `;
  }

  function renderTipsAndTricksHtml(gradeId, extraTips = null) {
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const data = getGradeTipsData(gradeId);
    const customList = Array.isArray(extraTips) ? extraTips : [];

    return `
      <div class="ai-panel-card ai-tips-panel" style="margin-top:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h4 style="color:#002B49;margin:0;">🎯 Tips &amp; Trik Cara Mengerjakan yang Benar</h4>
          <span class="pill pill-blue">${esc(data.gradeLabel)}</span>
        </div>
        ${
          customList.length
            ? `<div class="ai-custom-tips">
                 ${customList
                   .map(
                     (t) => `<div class="ai-tip-banner"><strong>${esc(t.title)}:</strong> ${esc(t.tip)}</div>`
                   )
                   .join("")}
               </div>`
            : ""
        }
        <div class="ai-tips-grid">
          ${data.rules
            .map(
              (r) => `
            <div class="ai-tip-card">
              <div class="ai-tip-title">${esc(r.title)}</div>
              <div class="ai-compare-pair">
                <div class="ai-compare-bad"><strong>❌ Hindari:</strong> ${esc(r.badExample)}</div>
                <div class="ai-compare-good"><strong>✅ Standar Skor Tinggi:</strong> ${esc(r.goodExample)}</div>
              </div>
              <div class="ai-tip-note">🔑 <strong>Kunci:</strong> ${esc(r.tip)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderSimulationDisclaimerHtml(variant = "compact") {
    if (variant === "full") {
      return `
        <div class="simeta-disclaimer simeta-disclaimer-full" role="note" aria-label="Disclaimer Simulasi">
          <div class="sd-icon" aria-hidden="true">ℹ️</div>
          <div class="sd-body">
            <div class="sd-title">Disclaimer — Sifat Simulasi &amp; Pembelajaran</div>
            <p class="sd-text">
              Aplikasi <strong>SIMETA</strong> disediakan semata-mata sebagai sarana simulasi dan latihan mandiri untuk membantu peserta memahami alur kerja serta pendekatan <em>Assessment Center</em>. Seluruh studi kasus, perusahaan fiktif, skenario interaksi, skor BARS, maupun umpan balik AI di dalam platform ini <strong>bersifat simulatif</strong> dan bukan merupakan soal ataupun hasil penilaian resmi. Format, tingkat kesulitan, instrumen, serta kriteria penilaian pada <strong>asesmen sesungguhnya dapat berbeda</strong> sesuai kebijakan penyelenggara dan lembaga asesmen resmi.
            </p>
          </div>
        </div>
      `;
    }
    return `
      <div class="simeta-disclaimer simeta-disclaimer-compact" role="note" aria-label="Disclaimer Simulasi">
        <div class="sd-icon" aria-hidden="true">ℹ️</div>
        <div class="sd-body">
          <p class="sd-text">
            <strong>Disclaimer Simulasi:</strong> Aplikasi ini hanya bersifat simulasi &amp; latihan mandiri. Format soal, studi kasus, skenario, maupun penilaian pada <strong>asesmen sesungguhnya dapat berbeda</strong> sesuai ketentuan penyelenggara dan lembaga asesmen resmi.
          </p>
        </div>
      </div>
    `;
  }

  function openSavedFeedbackModal(entry) {
    const existing = document.getElementById("simetaSavedFeedbackOverlay");
    if (existing) existing.remove();

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const d = entry && entry.details && !Array.isArray(entry.details) ? entry.details : null;
    const legacyScores = Array.isArray(entry && entry.details) ? entry.details : (d && Array.isArray(d.scores) ? d.scores : []);

    let bodyHtml = "";
    if (d && Array.isArray(d.competencies) && d.competencies.length > 0) {
      const radarSvg = renderBarsRadarSvg(d.competencies, d.targetBench || 3.6);
      const t = d.telemetry || {};
      const fallbackAudit = Array.isArray(d.channelAudit) && d.channelAudit.length
        ? d.channelAudit
        : t && typeof t.totalWords === "number"
        ? [
            {
              channel: "Email Masuk",
              icon: "📧",
              status: (t.emailsSentCount || 0) >= (t.totalEmails || 2) ? "strong" : (t.emailsSentCount || 0) > 0 ? "developing" : "gap",
              metric: `${t.emailsSentCount || 0}/${t.totalEmails || 2} terkirim`,
              summary: `Terekam ${(t.metricsCount || 0)} metrik & ${t.deadlinesCount || 0} deadline di seluruh sesi.`,
              missed: (t.emailsSentCount || 0) < (t.totalEmails || 2) ? "Ada email belum terbalas." : "Terkirim semua."
            },
            {
              channel: "Chat Stakeholder",
              icon: "💬",
              status: (t.chatContactsReplied || 0) >= (t.chatTotalContacts || 1) ? "strong" : (t.chatContactsReplied || 0) > 0 ? "developing" : "gap",
              metric: `${t.chatContactsReplied || 0}/${t.chatTotalContacts || "-"} kontak • Trust ${t.overallTrust || "-"}%`,
              summary: `Kepercayaan stakeholder akhir ${t.overallTrust || "-"}%.`,
              missed: (t.chatContactsReplied || 0) < (t.chatTotalContacts || 0) ? "Ada kontak chat terlewat." : "Kontak direspons."
            },
            {
              channel: "Telepon Masuk (Call)",
              icon: "📞",
              status: t.callHandled && (t.callTurns || 0) >= 2 ? "strong" : t.callHandled ? "developing" : "gap",
              metric: t.callHandled ? `${t.callTurns || 1} giliran bicara` : "Belum ditangani",
              summary: t.callPickupDelaySec !== null && t.callPickupDelaySec !== undefined ? `Diangkat dalam ${t.callPickupDelaySec} dtk.` : "Rekaman interaksi panggilan.",
              missed: !t.callHandled ? "Panggilan belum ditangani." : "Pertahankan rekap PIC & tenggat di akhir panggilan."
            },
            {
              channel: "Dokumen Analisa Bisnis",
              icon: "📄",
              status: (t.docParts || 0) >= 3 ? "strong" : (t.docParts || 0) > 0 ? "developing" : "gap",
              metric: `${t.docParts || 0}/3 bagian terisi • ${t.totalWords || 0} kata total`,
              summary: `Diversitas diksi ${t.lexicalDiversity || 0}% (${t.authenticityStatus || "-"})`,
              missed: (t.docParts || 0) < 3 ? "Ada bagian dokumen yang masih kosong." : "3 bagian dokumen terisi."
            }
          ]
        : [];

      const derivedShortcomings = Array.isArray(d.shortcomings) && d.shortcomings.length
        ? d.shortcomings
        : d.competencies
            .filter((c) => c.score < (d.targetBench || 3.6))
            .map((c) => `<strong>${c.name} (${Number(c.score).toFixed(1)}/5.0):</strong> Berada di bawah benchmark ${(d.targetBench || 3.6).toFixed(1)} — ${c.rationale || ""}`);

      const derivedImproves = Array.isArray(d.concreteImprovements) && d.concreteImprovements.length
        ? d.concreteImprovements
        : d.idp
        ? [
            { area: "Prioritas 30 Hari Pertama", fix: d.idp.day30, example: "" },
            { area: "Praktik & Simulasi 60 Hari", fix: d.idp.day60, example: "" }
          ]
        : [];

      bodyHtml = `
        <div class="ai-dossier-hero" style="margin-bottom:14px;">
          <div>
            <div class="ai-dossier-kicker">
              <span class="ai-engine-chip ${d.mode === "llm" ? "llm" : "hybrid"}">${d.mode === "llm" ? "⚡" : "🧠"} ${esc(d.engineLabel || "SIMETA AI Assessor")}</span>
              <span class="pill pill-green">${esc(entry.grade || "-")}</span>
            </div>
            <h3 style="font-size:19px;color:#002B49;margin:4px 0;">${esc(d.scenarioTitle || entry.scenarioTitle || entry.unit || "Simulasi Assessment")}</h3>
            <div style="font-size:12.5px;color:#475569;">Waktu: ${esc(entry.date)} • Peserta: <strong>${esc(entry.participantName)}</strong> (${esc(entry.participantNip)})</div>
            <p class="ai-exec-summary" style="margin-top:8px;">${esc(d.executiveSummary || "")}</p>
          </div>
          <div class="ai-dossier-score-box">
            <div class="ai-bars-ring" style="--ring-color:${(d.readinessTier && d.readinessTier.color) || "#0077B6"};--ring-pct:${Math.round(((d.compositeBars || (entry.score / 20)) / 5) * 100)}%;">
              <div class="ai-bars-ring-inner">
                <div class="ai-bars-val">${Number(d.compositeBars || entry.score / 20).toFixed(2)}</div>
                <div class="ai-bars-max">dari 5.00 BARS</div>
              </div>
            </div>
            <div class="ai-score-meta"><strong>${entry.score}/100</strong> • ${esc(entry.status)}</div>
          </div>
        </div>

        ${renderContinuitySynthesisHtml({
          personality: d.personality || (d.oceanDimensions ? { overall: d.personalityOverall, dimensions: d.oceanDimensions } : null),
          cap: d.capScore,
          capTelemetry: d.capTelemetry,
          potraiTelemetry: [{ score: entry.score, compositeBars: d.compositeBars, competencies: d.competencies, telemetry: d.telemetry }],
          gradeId: entry.grade
        })}
        ${renderPersonalityProfileHtml(d.personality || (d.oceanDimensions ? { overall: d.personalityOverall, dimensions: d.oceanDimensions } : null), entry.grade)}
        ${renderCapDetailHtml(d.capScore, d.capTelemetry, entry.grade)}
        ${renderChannelAuditHtml(fallbackAudit, d.matchedKeywords || [], d.missingKeywords || [])}

        <div class="ai-analytics-grid" style="margin-top:14px;">
          <div class="ai-panel-card">
            <h4 style="color:#002B49;margin-bottom:8px;">🕸️ Peta Kompetensi BARS</h4>
            ${radarSvg}
          </div>
          <div class="ai-panel-card">
            <h4 style="color:#002B49;margin-bottom:8px;">📋 Ringkasan Bukti STAR &amp; IDP</h4>
            ${
              d.starEvidence
                ? `<div class="ai-star-summary" style="margin-top:0;margin-bottom:12px;">
                     <div class="ai-star-item"><span class="star-tag s">S</span><div><strong>Situation:</strong> ${esc(d.starEvidence.situation)}</div></div>
                     <div class="ai-star-item"><span class="star-tag t">T</span><div><strong>Task:</strong> ${esc(d.starEvidence.task)}</div></div>
                     <div class="ai-star-item"><span class="star-tag a">A</span><div><strong>Action:</strong> "${esc(d.starEvidence.action)}"</div></div>
                     <div class="ai-star-item"><span class="star-tag r">R</span><div><strong>Result:</strong> ${esc(d.starEvidence.result)}</div></div>
                   </div>`
                : ""
            }
            ${
              d.idp
                ? `<div style="font-size:12.5px;line-height:1.55;">
                     <div style="font-weight:800;color:#6d28d9;margin-bottom:4px;">🚀 Rencana Pengembangan 30–60–90 Hari</div>
                     <p style="margin-bottom:4px;"><strong>Hari 1–30:</strong> ${esc(d.idp.day30)}</p>
                     <p style="margin-bottom:4px;"><strong>Hari 31–60:</strong> ${esc(d.idp.day60)}</p>
                     <p><strong>Hari 61–90:</strong> ${esc(d.idp.day90)}</p>
                   </div>`
                : ""
            }
          </div>
        </div>

        ${renderGapAndImproveHtml({
          shortcomings: derivedShortcomings,
          concreteImprovements: derivedImproves
        })}

        <div class="ai-panel-card" style="margin-top:14px;">
          <h4 style="color:#002B49;margin-bottom:10px;">🔍 Detail Bukti Perilaku &amp; Feedback per Kompetensi</h4>
          <div class="ai-evidence-grid">
            ${d.competencies
              .map(
                (c) => `
              <div class="ai-evidence-card ${c.score >= (d.targetBench || 3.6) ? "met" : "gap"}">
                <div class="ai-ev-top">
                  <div>
                    <strong>${esc(c.name)}</strong>
                    <div style="font-size:11px;color:#64748b;">BARS Level ${c.level || Math.round(c.score)} • ${esc(c.quoteSource || "-")}</div>
                  </div>
                  <div class="ai-ev-score">${Number(c.score).toFixed(1)}<span>/5.0</span></div>
                </div>
                <div class="ai-ev-quote">“${esc(c.quote || "-")}”</div>
                <div class="ai-ev-rationale">${esc(c.rationale || "")}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        ${renderTipsAndTricksHtml(entry.grade, d.tipsAndTricks)}
      `;
    } else {
      const strengths = d && Array.isArray(d.strengths) ? d.strengths : [];
      const shortcomings = d && Array.isArray(d.shortcomings) ? d.shortcomings : [];
      const improvements = d && Array.isArray(d.improvements) ? d.improvements : [];
      const concreteImprovements = d && Array.isArray(d.concreteImprovements) ? d.concreteImprovements : [];
      const scenarios = d && Array.isArray(d.scenariosCompleted) ? d.scenariosCompleted : [];

      let workItems = d && Array.isArray(d.workBreakdown) ? d.workBreakdown : [];
      if (!workItems.length && d && Array.isArray(d.capTelemetry) && d.capTelemetry.length) {
        workItems = d.capTelemetry.map((c, idx) => ({
          item: `Soal ${idx + 1}: ${c.competency}`,
          score: c.score,
          detail: `${c.words || 0} kata • Kepemilikan 'Saya': ${c.hasFirstPerson ? "Ya" : "Tidak"} • Angka/Metrik: ${c.hasNumbers ? "Ya" : "Tidak"} • Dampak: ${c.hasResultWord ? "Ya" : "Tidak"}`,
          status: (c.score || 0) >= 80 ? "Kuat" : "Perlu Penguatan"
        }));
      }

      bodyHtml = `
        <div class="ai-dossier-hero" style="margin-bottom:14px;">
          <div>
            <span class="pill pill-green">${esc(entry.grade || "-")}</span>
            <h3 style="font-size:19px;color:#002B49;margin:6px 0 4px;">${esc(entry.scenarioTitle || (scenarios[0] && scenarios[0].title) || entry.unit || "Laporan Simulasi Asesmen")}</h3>
            <div style="font-size:12.5px;color:#475569;">Waktu: ${esc(entry.date)} • Peserta: <strong>${esc(entry.participantName)}</strong> (${esc(entry.participantNip)})</div>
          </div>
          <div style="text-align:right;">
            <div class="score-big">${entry.score}<span style="font-size:15px;color:#64748b;">/100</span></div>
            <div style="font-size:12px;font-weight:700;color:#0077B6;">${esc(entry.status)}</div>
          </div>
        </div>
        ${renderContinuitySynthesisHtml({
          personality: (d && d.personality) || (d && d.oceanDimensions ? { dimensions: d.oceanDimensions } : null),
          cap: d && typeof d.capScore === "number" ? d.capScore : null,
          capTelemetry: d && d.capTelemetry ? d.capTelemetry : null,
          potraiTelemetry: d && Array.isArray(d.potraiTelemetry) ? d.potraiTelemetry : null,
          gradeId: entry.grade
        })}
        ${d && d.oceanDimensions ? renderPersonalityProfileHtml((d.personality || { dimensions: d.oceanDimensions }), entry.grade) : ""}
        ${d && Array.isArray(d.capTelemetry) && d.capTelemetry.length ? renderCapDetailHtml(d.capScore, d.capTelemetry, entry.grade) : ""}
        ${renderWorkBreakdownHtml(workItems)}
        ${
          d && d.oceanDimensions && typeof d.oceanDimensions === "object" && false
            ? `<div class="ai-panel-card" style="margin-bottom:12px;">
                 <h4 style="color:#002B49;margin-bottom:10px;">🧠 Profil 5 Dimensi Kepribadian Kerja (OCEAN)</h4>
                 <div style="display:flex;flex-direction:column;gap:9px;">
                   ${Object.entries(d.oceanDimensions)
                     .map(
                       ([k, v]) => `
                     <div>
                       <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;">
                         <strong>${esc(k)}</strong>
                         <span style="font-weight:800;color:${v >= 75 ? "#059669" : "#d97706"};">${v}/100</span>
                       </div>
                       <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
                         <div style="height:100%;width:${Math.min(100, Math.max(4, Number(v) || 0))}%;background:${v >= 75 ? "linear-gradient(90deg,#059669,#0077B6)" : "linear-gradient(90deg,#f59e0b,#f37021)"};border-radius:99px;"></div>
                       </div>
                     </div>
                   `
                     )
                     .join("")}
                 </div>
               </div>`
            : ""
        }
        ${
          d && d.transcript
            ? `<div class="ai-panel-card" style="margin-bottom:12px;">
                 <h4 style="color:#002B49;margin-bottom:8px;">🎙️ Transkrip Panggilan Suara Tersimpan ${d.durationSec ? `(${d.durationSec} detik${d.pickupDelaySec !== null && d.pickupDelaySec !== undefined ? ` • Diangkat dalam ${d.pickupDelaySec} dtk` : ""})` : ""}</h4>
                 <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;font-size:13px;line-height:1.65;color:#1e293b;white-space:pre-wrap;">“${esc(d.transcript)}”</div>
                 ${d.mediaUrl ? `<div style="margin-top:10px;"><audio controls src="${esc(d.mediaUrl)}" style="width:100%;"></audio></div>` : ""}
               </div>`
            : ""
        }
        ${
          legacyScores.length > 0 && !(d && d.oceanDimensions) && !workItems.length
            ? `<div class="ai-panel-card" style="margin-bottom:12px;">
                 <h4 style="color:#002B49;margin-bottom:8px;">Rincian Skor Instrumen</h4>
                 <ul class="method-list">${legacyScores.map((s) => `<li><strong>${esc(s.label)}</strong><span class="pill pill-green">${s.score}/100</span></li>`).join("")}</ul>
               </div>`
            : ""
        }
        ${renderGapAndImproveHtml({
          strengths: strengths.length ? strengths : ["Sesi ini telah tersimpan di basis data asesmen."],
          shortcomings: shortcomings.length ? shortcomings : improvements,
          concreteImprovements,
          legacyImprovements: improvements
        })}
        ${renderTipsAndTricksHtml(entry.grade, d && d.tipsAndTricks)}
      `;
    }

    const overlay = document.createElement("div");
    overlay.id = "simetaSavedFeedbackOverlay";
    overlay.className = "pb-modal-overlay";
    overlay.innerHTML = `
      <div class="pb-modal-dialog" style="max-width:1080px;">
        <div class="pb-modal-top-tabs">
          <div style="color:#ffffff;font-weight:800;font-size:15px;">📋 Arsip Hasil &amp; Feedback Asesmen Tersimpan</div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" id="savedFbPrintBtn" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.25);">🖨️ Cetak / PDF</button>
            <button type="button" class="pb-modal-close" id="savedFbCloseBtn">✕ Tutup</button>
          </div>
        </div>
        <div class="pb-modal-content">${bodyHtml}${renderSimulationDisclaimerHtml("full")}</div>
      </div>
    `;
    overlay.querySelector("#savedFbCloseBtn").addEventListener("click", () => overlay.remove());
    overlay.querySelector("#savedFbPrintBtn").addEventListener("click", () => window.print());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });
    document.body.appendChild(overlay);
  }

  // ==========================================================================
  // 11. STUDIO NEURAL VOICE SYNTHESIS HOOK & NATURAL IDLE REMINDER GENERATOR
  // ==========================================================================
  let proxyTtsProbeState = "unknown"; // unknown | ready | unsupported
  let proxyTtsExpanded = false;

  const WORKER_TTS_SNIPPET = [
    '// Tambahkan di Cloudflare Worker (`simeta-ai-proxy`) sebelum 404 fallback:',
    'if (request.method === "POST" && new URL(request.url).pathname === "/tts") {',
    '  const { text = "", gender = "female" } = await request.json().catch(() => ({}));',
    '  const clean = String(text).trim().slice(0, 1200);',
    '  if (!clean) return new Response(JSON.stringify({ ok: false }), { status: 400, headers: corsHeaders });',
    '  const voiceName = gender === "male" ? "Charon" : "Kore";',
    '  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${env.GEMINI_API_KEY}`, {',
    '    method: "POST",',
    '    headers: { "Content-Type": "application/json" },',
    '    body: JSON.stringify({',
    '      contents: [{ parts: [{ text: `Ucapkan alami seperti rekan kerja Indonesia di telepon: ${clean}` }] }],',
    '      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } } }',
    '    })',
    '  });',
    '  const data = await res.json().catch(() => null);',
    '  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);',
    '  if (!part) return new Response(JSON.stringify({ ok: false }), { status: 502, headers: corsHeaders });',
    '  return new Response(JSON.stringify({ ok: true, audioBase64: part.inlineData.data, mimeType: part.inlineData.mimeType || "audio/L16;rate=24000" }), {',
    '    headers: { ...corsHeaders, "Content-Type": "application/json" }',
    '  });',
    '}'
  ].join("\n");

  function resetProxyTtsProbe() {
    proxyTtsProbeState = "unknown";
  }

  function getProxyTtsStatus() {
    return proxyTtsProbeState;
  }

  function pcmL16Base64ToWavUrl(b64, sampleRate = 24000) {
    const bin = atob(b64);
    const pcmLen = bin.length;
    const buf = new ArrayBuffer(44 + pcmLen);
    const v = new DataView(buf);
    const wrStr = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
    wrStr(0, "RIFF");
    v.setUint32(4, 36 + pcmLen, true);
    wrStr(8, "WAVE");
    wrStr(12, "fmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, sampleRate, true);
    v.setUint32(28, sampleRate * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    wrStr(36, "data");
    v.setUint32(40, pcmLen, true);
    const out = new Uint8Array(buf, 44);
    for (let i = 0; i < pcmLen; i++) out[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
  }

  async function synthesizeHumanSpeech({ text, gender = "female", partnerName = "", lang = "id-ID", force = false } = {}) {
    if (force) proxyTtsProbeState = "unknown";
    const clean = String(text || "").trim();
    if (!clean || proxyTtsProbeState === "unsupported") {
      return { ok: false, reason: proxyTtsProbeState };
    }
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutMs = force ? 14000 : 9500;
    const timer = controller ? setTimeout(() => controller.abort(new Error("Timeout /tts (> " + (timeoutMs / 1000) + "s)")), timeoutMs) : null;
    try {
      const res = await fetch(`${DEFAULT_PROXY_URL}/tts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Simeta-Client": "web"
        },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          text: clean,
          lang: lang === "en" || lang === "en-US" ? "en" : "id-ID",
          gender: gender === "male" ? "male" : "female",
          partnerName
        })
      });
      if (timer) clearTimeout(timer);
      if (res.status === 404 || res.status === 405 || res.status === 501) {
        proxyTtsProbeState = "unsupported";
        return { ok: false, reason: "unsupported" };
      }
      if (!res.ok) return { ok: false, reason: `HTTP ${res.status}` };

      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (ct.includes("audio/")) {
        const blob = await res.blob();
        if (!blob || blob.size < 120) return { ok: false, reason: "empty_audio" };
        proxyTtsProbeState = "ready";
        return { ok: true, audioUrl: URL.createObjectURL(blob), isObjectUrl: true };
      }
      const data = await res.json().catch(() => null);
      if (data && data.audioBase64) {
        proxyTtsProbeState = "ready";
        const mime = String(data.mimeType || "audio/mpeg");
        if (/audio\/l16|pcm/i.test(mime)) {
          const rateMatch = mime.match(/rate=(\d+)/i);
          const sr = rateMatch ? Number(rateMatch[1]) : 24000;
          return { ok: true, audioUrl: pcmL16Base64ToWavUrl(data.audioBase64, sr), isObjectUrl: true };
        }
        return { ok: true, audioUrl: `data:${mime};base64,${data.audioBase64}`, isObjectUrl: false };
      }
      if (data && data.audioUrl) {
        proxyTtsProbeState = "ready";
        return { ok: true, audioUrl: data.audioUrl, isObjectUrl: false };
      }
      return { ok: false, reason: "invalid_payload" };
    } catch (err) {
      if (timer) clearTimeout(timer);
      return { ok: false, reason: err && err.message ? err.message : "network_err" };
    }
  }

  function buildCallIdleReminder({ stage = 1, partnerName = "", roleTitle = "", userTurnCount = 0, item = null } = {}) {
    const firstTopic = item && item.keywords && item.keywords[0] ? item.keywords[0] : "tindak lanjut tim";
    if (stage <= 1) {
      if (userTurnCount === 0) {
        return `Halo, permisi Bapak atau Ibu, suara saya terdengar jelas ya? Kami sedang menunggu arahan awal dari Bapak atau Ibu terkait ${firstTopic} ini supaya tim bisa langsung bergerak.`;
      }
      return `Halo Bapak atau Ibu, masih tersambung ya? Mohon konfirmasinya untuk langkah ${firstTopic} serta siapa penanggung jawab dan tenggat waktunya.`;
    }
    return `Maaf mengingatkan kembali Bapak atau Ibu. Jika mikrofon sedang terkendala, silakan klik aktifkan mic untuk berbicara atau ketik singkat arahan di kolom transkrip ya, karena tim masih menunggu keputusan.`;
  }

  // ==========================================================================
  // 12. BILINGUAL & CORPORATE MEETING SPEECH INTELLIGENCE (STT + TTS ROUTING)
  // ==========================================================================
  const CORPORATE_STT_RECOVERY_RULES = [
    // PIC variants often misheard by Indonesian SpeechRecognition (e.g. "ps-nya", "pi ai si", "fisi")
    [/\b(?:pi[\s-]*ai[\s-]*si|pi[\s-]*ay[\s-]*si|pi[\s-]*ei[\s-]*si|pi[\s-]*a[\s-]*i[\s-]*c|p[\s.]*i[\s.]*c|pisi|fisi|vic)\b(?=-?nya\b|\b)/gi, "PIC"],
    [/\b(?:ps|p\.?s\.?)(?=\s*-?\s*nya\b)/gi, "PIC"],
    [/\b(tugaskan|tunjuk|pegang|kawal|sebagai|menjadi|untuk)\s+(?:ps|fisi|p\.?s\.?)\b/gi, "$1 PIC"],
    [/(kepala\s+tim\b[^.,;]{0,36}\bmenjadi\s+)VIP\b/gi, "$1PIC"],

    // Timeline, Deadline, Schedule, Milestone
    [/\b(?:taim[\s-]*lain|time[\s-]*line|tem[\s-]*lain|tam[\s-]*lain|taimlen|temline|tailen|timline)\b/gi, "timeline"],
    [/\b(atur|buat|cek|sesuai|ikut|kejar|revisi|kirim|pantau|update|apdet|susun|target|ubah|molor|melewati|terkait|on)\s+tim\s+lain\b/gi, "$1 timeline"],
    [/\btim\s+lain(?=\s+(?:nya|proyek|project|kerja|rilis|launching|peluncuran|eksekusi|minggu|bulan|tersebut)\b)/gi, "timeline"],
    [/\b(?:ded[\s-]*lain|dead[\s-]*line|det[\s-]*lain|dedlen)\b/gi, "deadline"],
    [/\b(?:ske[\s-]*jul|skedjul|sce[\s-]*dul)\b/gi, "schedule"],
    [/\b(?:mail[\s-]*ston|mile[\s-]*stone)\b/gi, "milestone"],

    // Corporate & Regulatory Acronyms (also uppercases bare lowercase STT output like "pic", "sla", "kpi")
    [/\b(?:pic|sla|kpi|sop|ojk|rbc|npl|gcg|nda|roi|bod|psak)\b/gi, (m) => m.toUpperCase()],
    [/\bmou\b/gi, "MoU"],
    [/\b(?:es[\s-]*el[\s-]*(?:a|ei)|esela|esella|s\.l\.a)\b/gi, "SLA"],
    [/\b(?:ka[\s-]*pe[\s-]*i|kepi[\s-]*ai|ke[\s-]*pi[\s-]*ai|k\.p\.i)\b/gi, "KPI"],
    [/\b(?:es[\s-]*o[\s-]*pe|esope|s\.o\.p)\b/gi, "SOP"],
    [/\b(?:o[\s-]*je[\s-]*ka|ojeka|o\.j\.k)\b/gi, "OJK"],
    [/\b(?:er[\s-]*be[\s-]*ce|erbece|air[\s-]*bisi|r\.b\.c)\b/gi, "RBC"],
    [/\b(?:en[\s-]*pi[\s-]*el|enpiel|n\.p\.l)\b/gi, "NPL"],
    [/\b(?:ji[\s-]*si[\s-]*ji|g\.c\.g)\b/gi, "GCG"],
    [/\b(?:em[\s-]*o[\s-]*(?:yu|u)|m\.o\.u)\b/gi, "MoU"],
    [/\b(?:en[\s-]*di[\s-]*(?:ei|a)|n\.d\.a)\b/gi, "NDA"],
    [/\b(?:ar[\s-]*o[\s-]*ai|r\.o\.i)\b/gi, "ROI"],
    [/\b(?:bi[\s-]*o[\s-]*di|b\.o\.d)\b/gi, "BOD"],
    [/\b(?:pe[\s-]*es[\s-]*a[\s-]*ka)\b/gi, "PSAK"],

    // Common Corporate English Meeting & Insurance Terms
    [/\b(?:mi[\s-]*ting)\b/gi, "meeting"],
    [/\b(?:bri[\s-]*fing)\b/gi, "briefing"],
    [/\b(?:folo[\s-]*ap|polo[\s-]*ap|follow[\s-]+up)\b/gi, "follow up"],
    [/\b(?:fid[\s-]*bek|fit[\s-]*bek|feed[\s-]+back)\b/gi, "feedback"],
    [/\b(?:ri[\s-]*(?:piu|vyu|viu))\b/gi, "review"],
    [/\b(?:ko[\s-]*cing|co[\s-]*ching)\b/gi, "coaching"],
    [/\b(?:stek[\s-]*holder|stik[\s-]*holder|stake[\s-]+holder)\b/gi, "stakeholder"],
    [/\b(?:syer[\s-]*holder|share[\s-]+holder)\b/gi, "shareholder"],
    [/\b(?:bek[\s-]*lok|bek[\s-]*log|back[\s-]+log)\b/gi, "backlog"],
    [/\b(?:wok[\s-]*lod|work[\s-]+load)\b/gi, "workload"],
    [/\bupload(?=\s+(?:kerja|tim|beban|harian|masing|dari\s+masing))/gi, "workload"],
    [/\blonceng(?=\s+(?:produk|layanan|program|sistem|aplikasi|baru))/gi, "launching"],
    [/\b(?:lon[\s-]*cing)\b/gi, "launching"],
    [/\b(?:paip[\s-]*lain|pipe[\s-]+line)\b/gi, "pipeline"],
    [/\bbajet\b/gi, "budget"],
    [/\b(?:kes[\s-]*flo|cash[\s-]+flow)\b/gi, "cashflow"],
    [/\bapdet\b/gi, "update"],
    [/\b(?:apruval|epruval)\b/gi, "approval"],
    [/\bkomplayens\b/gi, "compliance"],
    [/\b(?:ek[\s-]*sy?en\s*plen|action[\s-]+plan)\b/gi, "action plan"],
    [/\b(?:bre?in[\s-]*stor[\s-]*ming)\b/gi, "brainstorming"],
    [/\b(?:an|un)der[\s-]*rai[\s-]*ting\b/gi, "underwriting"],
    [/\blos[\s-]*(?:re|ra)s?io\b/gi, "loss ratio"],
    [/\bpai[\s-]*lot\s*pro[\s-]*jek\b/gi, "pilot project"],
    [/\bsering\s+(profit|fee|komisi|mitra|porsi|hasil)\b/gi, "sharing $1"],
    [/\bkros[\s-]*cek\b/gi, "cross-check"],
    [/\bkwik[\s-]*win\b/gi, "quick win"],
    [/\bbenc[\s-]*mark\b/gi, "benchmark"],
    [/\b(?:rod[\s-]*mep|road[\s-]+map)\b/gi, "roadmap"],
    [/\b(?:for[\s-]*kes|fore[\s-]+cast)\b/gi, "forecast"]
  ];

  function normalizeCorporateMixedTranscript(rawText, item = null) {
    let txt = String(rawText || "").trim();
    if (!txt) return "";
    CORPORATE_STT_RECOVERY_RULES.forEach(([pattern, replacement]) => {
      txt = txt.replace(pattern, replacement);
    });
    // Also recover exact scenario-specific keyword casing when matched cleanly
    if (item && Array.isArray(item.keywords)) {
      item.keywords.forEach((kw) => {
        const cleanKw = String(kw || "").trim();
        if (cleanKw.length >= 2 && /^[A-Z0-9-]+$/.test(cleanKw)) {
          const re = new RegExp(`\\b${cleanKw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
          txt = txt.replace(re, cleanKw);
        }
      });
    }
    return txt.replace(/\s+/g, " ").trim();
  }

  const ID_LANG_TOKENS = new Set([
    "yang", "dan", "di", "ke", "dari", "untuk", "dengan", "kita", "kami", "saya", "anda", "bapak", "ibu",
    "pak", "bu", "sudah", "belum", "akan", "bisa", "harus", "tidak", "jangan", "bukan", "ini", "itu",
    "pada", "juga", "atau", "agar", "supaya", "kalau", "jika", "nanti", "hari", "besok", "minggu",
    "segera", "mohon", "baik", "siap", "terima", "kasih", "tolong", "perlu", "masih", "ada", "karena",
    "sehingga", "terkait", "mengenai", "terhadap", "masing", "secara", "bersama", "selamat", "pagi", "siang", "sore"
  ]);

  const EN_LANG_TOKENS = new Set([
    "the", "is", "are", "was", "were", "we", "our", "you", "your", "will", "should", "must", "need",
    "have", "has", "please", "make", "sure", "before", "after", "by", "for", "with", "this", "that",
    "from", "about", "today", "tomorrow", "friday", "monday", "week", "team", "ensure", "confirm",
    "timeline", "deadline", "meeting", "briefing", "follow", "feedback", "review", "update", "budget",
    "workload", "backlog", "launching", "pipeline", "stakeholder", "shareholder", "milestone", "approval",
    "schedule", "compliance", "governance", "action", "plan", "deliverables", "deliverable", "issue",
    "report", "priority", "revenue", "margin", "profit", "cashflow", "underwriting", "claim",
    "settlement", "ratio", "loss", "benchmark", "roadmap", "forecast", "brainstorming", "onboarding",
    "coaching", "mentoring", "support", "handle", "alignment", "assessment", "sharing", "quick", "win",
    "cross", "check", "mindset", "teamwork", "pilot", "project"
  ]);

  const CORP_ACRONYM_RE = /\b(?:PIC|SLA|SOP|KPI|OJK|RBC|PSAK|NPL|GCG|ROI|MoU|NDA|BOD|VIP|B2B|B2C|KUR|SLIK|HR|HRD|IT|AI|CEO|CFO|COO)\b/g;

  function detectLanguageProfile(text) {
    const raw = String(text || "").trim();
    const tokens = raw.toLowerCase().match(/[a-z0-9]+/g) || [];
    let idCount = 0;
    let enCount = 0;
    tokens.forEach((tok) => {
      if (ID_LANG_TOKENS.has(tok)) idCount++;
      if (EN_LANG_TOKENS.has(tok)) enCount++;
    });
    const corpMatches = raw.match(CORP_ACRONYM_RE) || [];
    const corpCount = corpMatches.length;

    if (enCount >= 2 && enCount > idCount * 1.4 && idCount <= 1) {
      return { code: "EN", ttsLang: "en", label: "English", shortLabel: "EN", counts: { id: idCount, en: enCount, corp: corpCount } };
    }
    if (enCount >= 1 && corpCount >= 1 && (idCount >= 1 || tokens.length > enCount + corpCount)) {
      return { code: "MIXED_CORP", ttsLang: "id", label: "Campuran ID–EN • Korporat Meeting", shortLabel: "ID+EN+Korporat", counts: { id: idCount, en: enCount, corp: corpCount } };
    }
    if (enCount >= 1 && (idCount >= 1 || tokens.length > enCount)) {
      return { code: "MIXED", ttsLang: "id", label: "Campuran ID–EN", shortLabel: "ID+EN", counts: { id: idCount, en: enCount, corp: corpCount } };
    }
    if (corpCount >= 1) {
      return { code: "CORP", ttsLang: "id", label: "Korporat Indonesia (Rapat)", shortLabel: "Korporat", counts: { id: idCount, en: enCount, corp: corpCount } };
    }
    return { code: "ID", ttsLang: "id", label: "Bahasa Indonesia", shortLabel: "ID", counts: { id: idCount, en: enCount, corp: corpCount } };
  }

  const ID_CORP_TTS_PHONETIC_RULES = [
    [/\bexecutive\s+summary\b/gi, "eksekutif sameri"],
    [/\baction\s+plan\b/gi, "eksen plen"],
    [/\bpilot\s+project\b/gi, "pailot projek"],
    [/\bloss\s+ratio\b/gi, "los resio"],
    [/\bfollow[\s-]+up\b/gi, "folo ap"],
    [/\bcross[\s-]+check\b/gi, "kros cek"],
    [/\bquick\s+wins?\b/gi, "kwik win"],
    [/\bcash\s*flow\b/gi, "kesflo"],
    [/\btimeline\b/gi, "taimlain"],
    [/\bdeadline\b/gi, "dedlain"],
    [/\bfeedback\b/gi, "fitbek"],
    [/\bworkload\b/gi, "woklod"],
    [/\bbacklog\b/gi, "beklok"],
    [/\bmeeting\b/gi, "miting"],
    [/\bbriefing\b/gi, "brifing"],
    [/\bcoaching\b/gi, "kocing"],
    [/\breview\b/gi, "riviu"],
    [/\bupdate\b/gi, "apdet"],
    [/\bissue\b/gi, "isyu"],
    [/\bbudget\b/gi, "bajet"],
    [/\brevenue\b/gi, "refenyu"],
    [/\bmargin\b/gi, "marjin"],
    [/\bstakeholders?\b/gi, "stekholder"],
    [/\bshareholders?\b/gi, "syerholder"],
    [/\bmilestones?\b/gi, "mailston"],
    [/\bpipeline\b/gi, "paiplain"],
    [/\blaunching\b/gi, "loncing"],
    [/\bbrainstorming\b/gi, "breinstorming"],
    [/\bbrainstorm\b/gi, "breinstorm"],
    [/\bcompliance\b/gi, "komplayens"],
    [/\bgovernance\b/gi, "gavernens"],
    [/\bunderwriting\b/gi, "anderraiting"],
    [/\bsharing\b/gi, "syering"],
    [/\bapproval\b/gi, "epruval"],
    [/\bschedule\b/gi, "skejul"],
    [/\bdeliverables?\b/gi, "diliverebel"],
    [/\bsettlement\b/gi, "setelmen"],
    [/\bonboarding\b/gi, "onbording"],
    [/\breporting\b/gi, "riporting"],
    [/\balignment\b/gi, "elainmen"],
    [/\bassessment\b/gi, "esesmen"],
    [/\badjuster\b/gi, "ajaster"],
    [/\bchecklist\b/gi, "ceklis"],
    [/\broadmap\b/gi, "rodmep"],
    [/\bbenchmark\b/gi, "bencmark"],
    [/\bforecast\b/gi, "forkes"],
    [/\bmindset\b/gi, "maindset"],
    [/\bteamwork\b/gi, "timwek"],
    [/\bhighlight\b/gi, "hailait"],
    [/\binsight\b/gi, "insait"],
    [/\bhandle\b/gi, "hendel"],
    [/\bsupport\b/gi, "suport"],
    [/\bpriority\b/gi, "prai-oriti"],
    [/\bclaim\b/gi, "klaim"],
    [/\bdraft\b/gi, "draf"],
    [/\bPIC\s*-?\s*nya\b/gi, "pi ai si nya"],
    [/\bPIC\b/g, "pi ai si"],
    [/\bSLA\b/g, "es el a"],
    [/\bSOP\b/g, "es o pe"],
    [/\bOJK\b/g, "o je ka"],
    [/\bKPI\b/g, "ka pe i"],
    [/\bRBC\b/g, "er be ce"],
    [/\bPSAK\b/g, "pe es a ka"],
    [/\bNPL\b/g, "en pe el"],
    [/\bGCG\b/g, "ji si ji"],
    [/\bROI\b/g, "ar o ai"],
    [/\bMoU\b/gi, "em o yu"],
    [/\bNDA\b/g, "en di ei"],
    [/\bBOD\b/g, "bi o di"],
    [/\bVIP\b/g, "vi ai pi"],
    [/\bB2B\b/gi, "bi tu bi"],
    [/\bB2C\b/gi, "bi tu si"],
    [/\bHRD\b/g, "ha er de"],
    [/\bHR\b/g, "ha er"],
    [/\bIT\b/g, "ai ti"],
    [/\bKUR\b/g, "kur"],
    [/\bSLIK\b/g, "slik"]
  ];

  function humanizeBilingualTextForSpeech(text, targetLang = "id") {
    let s = String(text || "")
      .replace(/[*_`#]/g, "")
      .replace(/\(([^)]+)\)/g, ", $1,")
      .replace(/\s*[—–;]+\s*/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
    if (!s) return "";

    if (targetLang === "en") {
      return s
        .replace(/\b(\d+)\s*[:/]\s*(\d+)\b/g, "$1 to $2")
        .replace(/%/g, " percent")
        .replace(/\s*&\s*/g, " and ")
        .replace(/\bPIC\b/g, "P I C")
        .replace(/\bSLA\b/g, "S L A")
        .replace(/\bSOP\b/g, "S O P")
        .replace(/\bKPI\b/g, "K P I")
        .replace(/\s+/g, " ")
        .trim();
    }

    s = s
      .replace(/(\d+)\s*[:/]\s*(\d+)/g, "$1 banding $2")
      .replace(/(\d+)\s*-\s*(\d+)/g, "$1 sampai $2")
      .replace(/Rp\s*(\d+[.,]?\d*)\s*Miliar/gi, "$1 miliar rupiah")
      .replace(/Rp\s*(\d+[.,]?\d*)\s*Juta/gi, "$1 juta rupiah")
      .replace(/Rp\s*(\d+[.,]?\d*)/gi, "$1 rupiah")
      .replace(/(\d)\.(\d{3})\b/g, "$1$2")
      .replace(/\bPak\/Bu\b/gi, "Bapak atau Ibu")
      .replace(/\bBapak\/Ibu\b/gi, "Bapak atau Ibu")
      .replace(/\s*&\s*/g, " dan ")
      .replace(/\s*\/\s*/g, " atau ")
      .replace(/%/g, " persen");

    ID_CORP_TTS_PHONETIC_RULES.forEach(([pattern, replacement]) => {
      s = s.replace(pattern, replacement);
    });
    return s.replace(/\s+/g, " ").trim();
  }

  function prepareSpeechSegments(rawText) {
    const clean = String(rawText || "").trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    const segments = [];
    sentences.forEach((sent) => {
      const trimmed = sent.trim();
      if (!trimmed) return;
      const profile = detectLanguageProfile(trimmed);
      const lang = profile.ttsLang === "en" ? "en" : "id";
      const spoken = humanizeBilingualTextForSpeech(trimmed, lang);
      if (!spoken) return;
      if (spoken.length <= 180) {
        segments.push({ lang, raw: trimmed, spoken, profile });
      } else {
        const parts = spoken.split(/,\s*/);
        let buf = "";
        parts.forEach((p) => {
          if ((buf + ", " + p).length > 175 && buf) {
            segments.push({ lang, raw: trimmed, spoken: buf, profile });
            buf = p;
          } else {
            buf = buf ? buf + ", " + p : p;
          }
        });
        if (buf) segments.push({ lang, raw: trimmed, spoken: buf, profile });
      }
    });
    return segments;
  }

  window.SimetaAI = {
    PROVIDERS,
    BARS_COMPETENCIES,
    DEFAULT_PROXY_URL,
    getConfig,
    saveConfig,
    syncServerConfig,
    saveAdminServerConfig,
    testAdminServerConnection,
    setAdminAuthHash,
    clearAdminAuthHash,
    isLiveLlmReady,
    getStats: () => ({ ...runtimeStats }),
    getServerMeta: () => ({ ...serverMeta }),
    askCopilot,
    generateStakeholderReply,
    synthesizeHumanSpeech,
    resetProxyTtsProbe,
    getProxyTtsStatus,
    buildCallIdleReminder,
    normalizeCorporateMixedTranscript,
    detectLanguageProfile,
    humanizeBilingualTextForSpeech,
    prepareSpeechSegments,
    generateDynamicScenario,
    evaluatePortraiSession,
    evaluateSingleExercise,
    askAssessorDebrief,
    renderBarsRadarSvg,
    getGradeTipsData,
    renderChannelAuditHtml,
    renderWorkBreakdownHtml,
    renderGapAndImproveHtml,
    renderTipsAndTricksHtml,
    renderSimulationDisclaimerHtml,
    renderPersonalityProfileHtml,
    renderCapDetailHtml,
    renderContinuitySynthesisHtml,
    updateTopbarAiBadge,
    renderAdminAiSettingsPanel,
    openAiControlCenter,
    openScenarioGeneratorModal,
    openSavedFeedbackModal
  };
})();
