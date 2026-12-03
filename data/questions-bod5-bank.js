/* ============================================================================
   SIMETA — EXPANDED BOD-5 MULTI-ATTEMPT QUESTION BANK
   Memperkaya seluruh 6 modul BOD-5 agar peserta dapat berlatih berkali-kali
   dengan variasi soal berbeda (anti-repeat otomatis per NIP):
   - CAP        : +20 variasi (total 30 prompt — 3 paket x 10 kompetensi)
   - CORE       : +60 soal (total 80 soal — 20 soal x 4 bagian kognitif)
   - DIVE OCEAN : +30 pernyataan (total 45 pernyataan — 9 per dimensi)
   - MOVE       : +24 pasang pilihan wajib (total 36 pasang — 3 paket)
   - Case Study : +8 kasus baru (total 18 kasus lintas unit & simulasi)
   - Presentasi : 12 topik variasi Self-Presentation
   ============================================================================ */
(function () {
  if (!window.DATA_BOD5) return;
  const B5 = window.DATA_BOD5;

  // --------------------------------------------------------------------------
  // 1. CAP VARIANTS (+20 prompt alternatif -> total 30 prompt untuk 10 kompetensi)
  // --------------------------------------------------------------------------
  B5.capVariants = {
    "bod5-cap1": [
      {
        id: "bod5-cap1-v2",
        prompt: "Ceritakan pengalaman Anda saat memanfaatkan aplikasi, dashboard data, atau fitur otomatisasi kerja untuk memangkas proses manual yang sebelumnya memakan waktu lama. Bagaimana Anda mempelajari fitur tersebut, mengujinya di pekerjaan nyata, dan memastikan rekan tim ikut merasakan manfaatnya?",
        bullets: [
          "Proses kerja manual sebelumnya yang lambat atau rawan kesalahan data",
          "Langkah konkret Anda mempelajari fitur digital/otomatisasi secara mandiri maupun lewat pelatihan",
          "Uji coba, perbaikan kendala teknis, serta cara Anda membagikan panduan penggunaannya ke rekan kerja",
          "Dampak terukur (pengurangan jam kerja, peningkatan kecepatan laporan, atau penurunan error)"
        ]
      },
      {
        id: "bod5-cap1-v3",
        prompt: "Pernahkah Anda menghadapi kendala transisi sistem digital atau perangkat kerja baru di unit Anda? Ceritakan bagaimana Anda menguasai perangkat tersebut dengan cepat dan menggunakannya untuk meningkatkan kualitas output pekerjaan Anda.",
        bullets: [
          "Situasi peralihan sistem/aplikasi baru serta hambatan adaptasi awal yang dihadapi",
          "Cara Anda mengeksplorasi fitur penting dan menyusun cara kerja praktis agar tidak menghambat SLA",
          "Tindakan pribadi ('Saya...') membantu alur kerja tim beradaptasi dengan perangkat digital tersebut",
          "Hasil konkret terhadap akurasi, transparansi data, dan kelancaran operasional harian"
        ]
      }
    ],
    "bod5-cap2": [
      {
        id: "bod5-cap2-v2",
        prompt: "Ceritakan pengalaman ketika Anda menemukan pemborosan biaya, waktu proses, atau potensi pendapatan yang belum optimal di area kerja Anda. Bagaimana Anda menganalisis angka/biayanya, mengusulkan inisiatif perbaikan, dan membuktikan nilai tambahnya bagi perusahaan?",
        bullets: [
          "Temuan inefisiensi biaya/waktu atau celah peluang bisnis yang Anda amati dari data kerja",
          "Perhitungan sederhana biaya vs manfaat (cost-benefit) dan pemanfaatan sumber daya internal",
          "Cara Anda meyakinkan atasan/rekan terkait dan mengawal pelaksanaan inisiatif tersebut",
          "Kontribusi terukur terhadap penghematan anggaran, pertumbuhan layanan, atau produktivitas unit"
        ]
      },
      {
        id: "bod5-cap2-v3",
        prompt: "Berikan contoh keputusan kerja atau usulan operasional yang pernah Anda buat dengan mempertimbangkan keseimbangan antara target kinerja, efisiensi biaya, dan kepatuhan aturan. Apa dasar pertimbangan bisnis Anda dan bagaimana dampaknya?",
        bullets: [
          "Konteks target unit dan keterbatasan biaya/sumber daya yang dihadapi saat itu",
          "Opsi-opsi yang Anda bandingkan beserta pertimbangan risiko, biaya, dan dampak ke pelanggan/organisasi",
          "Langkah konkret eksekusi keputusan yang Anda lakukan secara pribadi",
          "Hasil nyata yang dicapai bagi efisiensi operasional maupun kinerja tim/cabang"
        ]
      }
    ],
    "bod5-cap3": [
      {
        id: "bod5-cap3-v2",
        prompt: "Ceritakan situasi saat Anda menangani keluhan keras atau permintaan mendesak dari pelanggan/mitra (eksternal maupun internal) yang sulit dipenuhi secara langsung. Bagaimana Anda menjaga empati, merumuskan solusi alternatif yang tetap patuh prosedur, dan memulihkan kepercayaan mereka?",
        bullets: [
          "Latar belakang keluhan/permintaan mendesak pelanggan dan mengapa prosedur standar belum langsung mencukupinya",
          "Cara Anda mendengarkan keluhan dengan tenang, memetakan kebutuhan inti, dan mencari alternatif solusi aman",
          "Koordinasi dengan atasan/unit terkait untuk memastikan solusi tidak melanggar SOP maupun regulasi",
          "Respon pelanggan serta dampak pada kepuasan layanan dan reputasi unit/perusahaan"
        ]
      },
      {
        id: "bod5-cap3-v3",
        prompt: "Pernahkah Anda secara proaktif mengidentifikasi kebutuhan tersembunyi pelanggan atau unit pengguna layanan Anda sebelum keluhan muncul? Ceritakan langkah yang Anda lakukan untuk meningkatkan pengalaman layanan mereka tanpa mengorbankan kepentingan perusahaan.",
        bullets: [
          "Sinyal atau pola kendala berulang yang Anda tangkap dari interaksi pelanggan/unit lain",
          "Inisiatif perbaikan layanan atau edukasi prosedur yang Anda rancang secara solutif",
          "Komunikasi transparan dan tindak lanjut (follow-up) yang Anda lakukan hingga tuntas",
          "Dampak terukur (penurunan komplain berulang, percepatan SLA layanan, atau peningkatan kepuasan)"
        ]
      }
    ],
    "bod5-cap4": [
      {
        id: "bod5-cap4-v2",
        prompt: "Ceritakan pengalaman ketika Anda harus berkoordinasi dengan unit kerja lain yang sedang sibuk atau memiliki target KPI berbeda dari unit Anda. Bagaimana Anda menjembatani perbedaan prioritas tersebut agar proyek atau pekerjaan bersama selesai tepat waktu?",
        bullets: [
          "Konteks pekerjaan lintas unit dan perbedaan prioritas/KPI yang sempat memicu hambatan",
          "Langkah komunikasi persuasif yang Anda ambil untuk menyelaraskan tujuan bersama",
          "Kesepakatan pembagian peran, jadwal (timeline), dan mekanisme pemantauan yang Anda bangun",
          "Hasil pencapaian target bersama serta dampak pada hubungan kerja antarbagian"
        ]
      },
      {
        id: "bod5-cap4-v3",
        prompt: "Pernahkah terjadi miskomunikasi atau ketegangan antar rekan kerja yang menghambat target tim? Ceritakan peran aktif Anda dalam membangun kembali kolaborasi sehingga tim dapat bergerak selaras mencapai hasil terbaik.",
        bullets: [
          "Situasi ketegangan/miskomunikasi dan dampaknya terhadap tenggat kerja tim",
          "Cara Anda membuka ruang dialog objektif tanpa menyalahkan salah satu pihak",
          "Kontribusi konkret Anda menyusun ulang alur koordinasi dan saling dukung tugas",
          "Pencapaian target akhir dan membaiknya iklim kolaborasi di dalam tim"
        ]
      }
    ],
    "bod5-cap5": [
      {
        id: "bod5-cap5-v2",
        prompt: "Ceritakan pengalaman ketika Anda menemukan kejanggalan data, penurunan kinerja, atau error operasional yang penyebabnya tidak langsung terlihat. Bagaimana Anda mengumpulkan bukti, mengurai akar penyebabnya, dan menetapkan keputusan penyelesaiannya?",
        bullets: [
          "Gejala anomali atau masalah kerja yang muncul dan ketidakpastian penyebab awalnya",
          "Sumber data, fakta historis, dan klarifikasi lapangan yang Anda himpun secara objektif",
          "Proses analisis sistematis (mis. perbandingan data, 5 Whys, pemetaan alur) untuk menemukan akar masalah",
          "Dasar keputusan korektif yang dipilih (risiko, efektivitas, kewenangan) dan hasil penyelesaiannya"
        ]
      },
      {
        id: "bod5-cap5-v3",
        prompt: "Berikan contoh saat Anda harus memilih satu di antara beberapa opsi solusi yang masing-masing memiliki konsekuensi atau risiko berbeda di bawah tekanan waktu. Informasi apa yang Anda pakai dan mengapa Anda memilih keputusan tersebut?",
        bullets: [
          "Situasi dilematis dan keterbatasan informasi/waktu yang dihadapi",
          "Data kunci dan kriteria perbandingan (dampak, biaya, risiko, kepatuhan) yang Anda susun",
          "Proses validasi keputusan dengan pihak terkait serta langkah eksekusi pribadi Anda",
          "Hasil nyata dari keputusan tersebut dan pelajaran evaluasi yang diperoleh"
        ]
      }
    ],
    "bod5-cap6": [
      {
        id: "bod5-cap6-v2",
        prompt: "Ceritakan pengalaman ketika Anda menangani banyak tugas mendesak secara bersamaan sementara jumlah personel atau waktu sangat terbatas. Bagaimana Anda menyusun prioritas, memantau progres, dan memastikan tidak ada tenggat penting yang terlewat?",
        bullets: [
          "Daftar beban kerja bertumpuk dan keterbatasan waktu/personel yang terjadi saat itu",
          "Metode penetapan skala prioritas (urgensi vs dampak) dan penjadwalan kerja yang Anda buat",
          "Pemanfaatan checklist/alat bantu monitoring serta komunikasi pembagian tugas dengan rekan/atasan",
          "Tingkat ketepatan penyelesaian SLA/deadline dan kualitas hasil kerja yang tetap terjaga"
        ]
      },
      {
        id: "bod5-cap6-v3",
        prompt: "Pernahkah jadwal proyek atau target kerja harian Anda terganggu oleh tugas tambahan mendadak dengan sumber daya terbatas? Ceritakan cara Anda menata ulang alokasi waktu, energi, dan koordinasi agar seluruh target utama tetap tuntas.",
        bullets: [
          "Kondisi awal rencana kerja dan gangguan tugas mendadak yang muncul",
          "Cara Anda menegosiasikan ulang prioritas atau menyederhanakan tahapan kerja agar tetap realistis",
          "Langkah disiplin eksekusi dan pengendalian progres dari awal hingga selesai",
          "Hasil akhir terhadap ketepatan waktu dan tidak terjadinya kelelahan/backlog berkepanjangan"
        ]
      }
    ],
    "bod5-cap7": [
      {
        id: "bod5-cap7-v2",
        prompt: "Ceritakan pengalaman Anda mengusulkan atau mengubah cara kerja rutin (template, alur administrasi, atau mekanisme pelaporan) yang sudah lama dipakai tetapi kurang efisien. Bagaimana Anda menguji dan mengevaluasi efektivitas perubahan tersebut?",
        bullets: [
          "Kelemahan atau titik lambat (bottleneck) pada metode kerja lama yang Anda temukan",
          "Desain perbaikan konkret yang Anda buat (simplifikasi langkah, standar format, atau otomatisasi)",
          "Cara Anda menyosialisasikan dan memastikan tim bersedia menerapkan metode baru tersebut",
          "Bukti evaluasi sebelum vs sesudah perbaikan (penghematan waktu, penurunan revisi, akurasi)"
        ]
      },
      {
        id: "bod5-cap7-v3",
        prompt: "Berikan contoh perbaikan kecil maupun besar yang Anda lakukan secara inisiatif sendiri karena melihat celah kualitas atau pemborosan waktu pada pekerjaan sehari-hari. Bagaimana proses penerapan hingga hasilnya diakui tim?",
        bullets: [
          "Latar belakang mengapa Anda merasa proses yang ada masih bisa dibuat jauh lebih baik",
          "Langkah merancang, menguji coba, dan menyempurnakan ide perbaikan tersebut",
          "Koordinasi dengan atasan/rekan agar perbaikan menjadi standar kerja baru",
          "Manfaat berkelanjutan yang masih dirasakan tim setelah perbaikan diterapkan"
        ]
      }
    ],
    "bod5-cap8": [
      {
        id: "bod5-cap8-v2",
        prompt: "Ceritakan pengalaman ketika perusahaan atau unit Anda memberlakukan kebijakan baru, target baru, atau perpindahan peran/penugasan mendadak. Bagaimana Anda mengelola reaksi diri, mempelajari tuntutan baru, dan menjaga performa tetap optimal?",
        bullets: [
          "Perubahan aturan, target, atau penugasan baru yang berdampak langsung pada pekerjaan Anda",
          "Cara Anda memahami latar belakang perubahan dan memetakan keterampilan/penyesuaian yang dibutuhkan",
          "Tindakan adaptif konkret (belajar cepat, ubah pola kerja, minta umpan balik) selama masa transisi",
          "Capaian target yang tetap konsisten bahkan meningkat pasca perubahan tersebut"
        ]
      },
      {
        id: "bod5-cap8-v3",
        prompt: "Pernahkah rencana kerja yang sudah Anda susun matang terpaksa berubah total di tengah jalan karena kondisi eksternal atau arahan pimpinan? Jelaskan bagaimana Anda menyesuaikan strategi kerja dengan cepat agar target tetap tercapai.",
        bullets: [
          "Rencana awal dan pemicu perubahan mendadak yang membuat strategi lama tidak relevan",
          "Langkah cepat Anda mengevaluasi ulang opsi, sumber daya, dan prioritas eksekusi",
          "Komunikasi dengan pihak terdampak agar penyesuaian berjalan lancar tanpa kepanikan",
          "Hasil akhir pencapaian target di tengah ketidakpastian tersebut"
        ]
      }
    ],
    "bod5-cap9": [
      {
        id: "bod5-cap9-v2",
        prompt: "Ceritakan pengalaman Anda bekerja dalam tim yang terdiri dari rekan lintas generasi, latar belakang pendidikan, atau gaya komunikasi yang sangat berbeda. Bagaimana Anda merangkul perbedaan tersebut menjadi kekuatan untuk menyelesaikan pekerjaan?",
        bullets: [
          "Keragaman profil/gaya kerja rekan dalam tim dan potensi gesekan yang sempat muncul",
          "Sikap terbuka dan cara Anda memahami kekuatan unik tiap individu tanpa prasangka",
          "Langkah konkret menyinergikan peran (mis. menggabungkan ketelitian senior & kecepatan digital junior)",
          "Hasil kualitas pekerjaan yang lebih kaya dan suasana tim yang saling menghargai"
        ]
      },
      {
        id: "bod5-cap9-v3",
        prompt: "Pernahkah Anda bekerja sama dengan rekan atau mitra yang memiliki sudut pandang bertolak belakang dengan cara kerja Anda? Ceritakan bagaimana Anda menghargai masukannya dan memadukannya untuk mencapai solusi terbaik.",
        bullets: [
          "Situasi perbedaan pendapat/pendekatan kerja antara Anda dengan rekan tersebut",
          "Cara Anda mendengarkan secara aktif dan menggali nilai positif dari sudut pandang berbeda itu",
          "Proses kompromi kreatif/integrasi gagasan yang Anda dorong secara konstruktif",
          "Dampak positif solusi gabungan tersebut terhadap target tim dan relasi kerja"
        ]
      }
    ],
    "bod5-cap10": [
      {
        id: "bod5-cap10-v2",
        prompt: "Ceritakan pengalaman ketika Anda mendeteksi ketidaksesuaian angka, dokumen, atau prosedur pada pekerjaan yang hampir dikirim ke klien/manajemen. Bagaimana Anda menangani koreksinya di bawah tenggat ketat dan membangun mekanisme pencegahan jangka panjang?",
        bullets: [
          "Kesalahan/cacat mutu yang berhasil Anda temukan serta risikonya jika sampai lolos",
          "Langkah koreksi cepat namun teliti agar hasil tetap memenuhi standar mutu sebelum tenggat",
          "Investigasi penyebab kesalahan dan pembuatan alat kontrol (checklist, validasi rumus, double-check)",
          "Hasil pemulihan akurasi dan penurunan/nol kesalahan serupa pada periode berikutnya"
        ]
      },
      {
        id: "bod5-cap10-v3",
        prompt: "Pernahkah hasil kerja Anda atau tim dikembalikan karena belum memenuhi standar kualitas yang ditetapkan? Ceritakan sikap Anda menerima koreksi tersebut, cara memperbaikinya secara tuntas, dan langkah agar hal sama tidak terulang.",
        bullets: [
          "Konteks temuan ketidaksesuaian standar mutu dan dampaknya pada alur kerja",
          "Sikap objektif Anda menelaah akar penyebab kesalahan tanpa mencari alasan",
          "Perbaikan menyeluruh (rework) diikuti pembaruan panduan/templat kerja untuk seluruh tim",
          "Peningkatan konsistensi kualitas dan kepercayaan atasan/pemangku kepentingan sesudahnya"
        ]
      }
    ]
  };

  // --------------------------------------------------------------------------
  // 2. CORE COGNITIVE EXPANSION (+15 soal x 4 bagian = +60 soal -> total 80 soal)
  // --------------------------------------------------------------------------
  const extraCore = {
    bagian1: [
      {
        id: "cog1-6",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah kode polis yang 100% IDENTIK dengan referensi: `ASK-KRD-2026-77409-B`?",
        options: ["ASK-KRD-2026-77409-B", "ASK-KRD-2026-77490-B", "ASK-KDR-2026-77409-B", "ASK-KRD-2026-77409-D"],
        answer: 0,
        explanation: "Perhatikan urutan huruf `KRD`, angka `77409`, dan akhiran `-B` yang identik hanya pada opsi pertama."
      },
      {
        id: "cog1-7",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah nomor NPWP referensi yang SAMA PERSIS dengan: `01.842.619.4-093.000`?",
        options: ["01.842.619.4-093.000", "01.842.691.4-093.000", "01.824.619.4-093.000", "01.842.619.4-039.000"],
        answer: 0,
        explanation: "Hanya opsi pertama yang memiliki urutan tepat `842.619.4-093.000`."
      },
      {
        id: "cog1-8",
        aspect: "Kecepatan Daya Pikir",
        question: "Berapa banyak pasangan data di bawah ini yang IDENTIK? (1) `Rp 128.450.000` vs `Rp 128.450.000` | (2) `Rp 94.610.500` vs `Rp 94.160.500` | (3) `Rp 305.000.250` vs `Rp 305.000.250` | (4) `Rp 77.880.100` vs `Rp 77.880.100`",
        options: ["3 pasangan identik", "2 pasangan identik", "1 pasangan identik", "4 pasangan identik"],
        answer: 0,
        explanation: "Pasangan (1), (3), dan (4) identik. Hanya pasangan (2) yang berbeda (`610` vs `160`)."
      },
      {
        id: "cog1-9",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah baris data nasabah yang 100% IDENTIK dengan referensi: `CV Mitra Sejahtera Abadi | Cab. Semarang | SLA-03`?",
        options: [
          "CV Mitra Sejahtera Abadi | Cab. Semarang | SLA-03",
          "CV Mitra Sejahtra Abadi | Cab. Semarang | SLA-03",
          "PT Mitra Sejahtera Abadi | Cab. Semarang | SLA-03",
          "CV Mitra Sejahtera Abadi | Cab. Semarang | SLA-30"
        ],
        answer: 0,
        explanation: "Perhatikan badan usaha `CV`, ejaan `Sejahtera`, dan kode `SLA-03`."
      },
      {
        id: "cog1-10",
        aspect: "Kecepatan Daya Pikir",
        question: "Dari daftar kode batch berikut: `BCH-412`, `BCH-421`, `BCH-412`, `BCH-142`, `BCH-412`, berapa kali kode `BCH-412` muncul?",
        options: ["3 kali", "2 kali", "4 kali", "1 kali"],
        answer: 0,
        explanation: "`BCH-412` muncul pada posisi ke-1, ke-3, dan ke-5 (total 3 kali)."
      },
      {
        id: "cog1-11",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah nomor surat keputusan yang SAMA PERSIS dengan referensi: `SK-DIR/048/SDM-XI/2026`?",
        options: ["SK-DIR/048/SDM-XI/2026", "SK-DIR/084/SDM-XI/2026", "SK-DIR/048/SDM-IX/2026", "SK-DRI/048/SDM-XI/2026"],
        answer: 0,
        explanation: "Perhatikan nomor `048`, angka Romawi `XI` (bukan `IX`), dan singkatan `DIR`."
      },
      {
        id: "cog1-12",
        aspect: "Kecepatan Daya Pikir",
        question: "Temukan satu kode transaksi yang BERBEDA dari yang lain: `TXN-8819K`, `TXN-8819K`, `TXN-8891K`, `TXN-8819K`.",
        options: ["TXN-8891K", "TXN-8819K", "Semua sama", "TXN-8819K (urutan pertama)"],
        answer: 0,
        explanation: "`TXN-8891K` memiliki angka `91` yang tertukar dari `19` pada ketiga kode lainnya."
      },
      {
        id: "cog1-13",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah nomor kontrak yang 100% IDENTIK dengan referensi: `PKS/UW-09/2026/00315-REV2`?",
        options: ["PKS/UW-09/2026/00315-REV2", "PKS/UW-09/2026/00351-REV2", "PKS/UW-90/2026/00315-REV2", "PKS/UW-09/2026/00315-REV3"],
        answer: 0,
        explanation: "Hanya opsi pertama yang cocok pada `UW-09`, `00315`, dan `REV2`."
      },
      {
        id: "cog1-14",
        aspect: "Kecepatan Daya Pikir",
        question: "Berapa banyak pasangan kode yang BERBEDA? (1) `A77-PQ` vs `A77-QP` | (2) `M19-ZX` vs `M19-ZX` | (3) `K04-LM` vs `KO4-LM` | (4) `R55-TN` vs `R55-TN`",
        options: ["2 pasangan berbeda", "1 pasangan berbeda", "3 pasangan berbeda", "Tidak ada yang berbeda"],
        answer: 0,
        explanation: "Pasangan (1) berbeda (`PQ` vs `QP`) dan pasangan (3) berbeda (angka `0` vs huruf `O`). Total 2 berbeda."
      },
      {
        id: "cog1-15",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah referensi tanggal dan kode jam yang PERSIS sama dengan: `2026-11-09 | 14:35:08 WIB | ID-602`?",
        options: [
          "2026-11-09 | 14:35:08 WIB | ID-602",
          "2026-11-09 | 14:53:08 WIB | ID-602",
          "2026-09-11 | 14:35:08 WIB | ID-602",
          "2026-11-09 | 14:35:08 WIT | ID-602"
        ],
        answer: 0,
        explanation: "Perhatikan urutan bulan-hari `11-09`, menit `35`, dan zona `WIB`."
      },
      {
        id: "cog1-16",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah nomor Virtual Account yang IDENTIK dengan referensi: `88019-2204-7718-009`?",
        options: ["88019-2204-7718-009", "88019-2240-7718-009", "88091-2204-7718-009", "88019-2204-7178-009"],
        answer: 0,
        explanation: "Blok digit `88019`, `2204`, `7718`, dan `009` tepat hanya pada opsi pertama."
      },
      {
        id: "cog1-17",
        aspect: "Kecepatan Daya Pikir",
        question: "Dari 5 kode dokumen berikut: `DOC-11A`, `DOC-11B`, `DOC-11A`, `DOC-11C`, `DOC-11B`, manakah kode yang HANYA MUNCUL SATU KALI?",
        options: ["DOC-11C", "DOC-11A", "DOC-11B", "Tidak ada"],
        answer: 0,
        explanation: "`DOC-11A` muncul 2 kali, `DOC-11B` muncul 2 kali, sedangkan `DOC-11C` hanya muncul 1 kali."
      },
      {
        id: "cog1-18",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah URL portal yang 100% IDENTIK dengan referensi: `https://portal-klaim.askrindo-sim.co.id/v2/batch`?",
        options: [
          "https://portal-klaim.askrindo-sim.co.id/v2/batch",
          "https://portal_klaim.askrindo-sim.co.id/v2/batch",
          "https://portal-klaim.askrindo-sim.co.id/v3/batch",
          "http://portal-klaim.askrindo-sim.co.id/v2/batch"
        ],
        answer: 0,
        explanation: "Perhatikan protokol `https://`, tanda hubung `portal-klaim`, dan versi `/v2/batch`."
      },
      {
        id: "cog1-19",
        aspect: "Kecepatan Daya Pikir",
        question: "Berapa total perbedaan karakter antara `GL-2026-9041-AK` dan `GL-2026-9401-KA`?",
        options: ["4 karakter berbeda", "2 karakter berbeda", "3 karakter berbeda", "1 karakter berbeda"],
        answer: 0,
        explanation: "Posisi yang berbeda: `0` vs `4`, `4` vs `0`, `A` vs `K`, dan `K` vs `A` = 4 posisi karakter."
      },
      {
        id: "cog1-20",
        aspect: "Kecepatan Daya Pikir",
        question: "Manakah kode klaim yang SAMA PERSIS dengan referensi: `CLM-SBY-2026-00871/P3`?",
        options: ["CLM-SBY-2026-00871/P3", "CLM-SBY-2026-00817/P3", "CLM-SYB-2026-00871/P3", "CLM-SBY-2026-00871/P8"],
        answer: 0,
        explanation: "Urutan cabang `SBY`, nomor `00871`, dan sufiks `/P3` hanya persis pada opsi pertama."
      }
    ],
    bagian2: [
      {
        id: "cog2-6",
        aspect: "Kemampuan Verbal",
        question: "Semua berkas klaim yang tidak melampirkan kronologi tertulis dikembalikan ke mitra. Berkas #402 dikembalikan ke mitra. Kesimpulan yang paling tepat:",
        options: [
          "Belum tentu berkas #402 tidak melampirkan kronologi, karena mungkin ada syarat lain yang kurang.",
          "Berkas #402 pasti tidak melampirkan kronologi tertulis.",
          "Berkas #402 pasti sudah disetujui pembayarannya.",
          "Semua berkas yang dikembalikan pasti palsu."
        ],
        answer: 0,
        explanation: "Dalam logika deduktif (menghindari fallacy affirming the consequent), dikembalikannya berkas bisa disebabkan syarat lain di luar kronologi."
      },
      {
        id: "cog2-7",
        aspect: "Kemampuan Verbal",
        question: "Tidak ada dokumen rahasia perusahaan yang boleh dikirim melalui email pribadi. Laporan Audit Q3 adalah dokumen rahasia perusahaan. Kesimpulan yang pasti benar:",
        options: [
          "Laporan Audit Q3 tidak boleh dikirim melalui email pribadi.",
          "Laporan Audit Q3 boleh dikirim lewat email pribadi jika terenkripsi.",
          "Sebagian dokumen rahasia boleh dikirim melalui email pribadi.",
          "Email pribadi hanya dipakai untuk Laporan Audit Q3."
        ],
        answer: 0,
        explanation: "Karena seluruh dokumen rahasia dilarang dikirim via email pribadi dan Laporan Audit Q3 termasuk dokumen rahasia, maka ia dilarang dikirim via email pribadi."
      },
      {
        id: "cog2-8",
        aspect: "Kemampuan Verbal",
        question: "Hubungan analogi kata: `DIAGNOSIS : PENYEMBUHAN = ANALISIS AKAR MASALAH : ...`",
        options: ["Solusi Tepat Sasaran", "Penundaan Kerja", "Keluhan Pelanggan", "Anggaran Tambahan"],
        answer: 0,
        explanation: "Diagnosis yang tepat menjadi dasar penyembuhan, sebagaimana analisis akar masalah menjadi dasar solusi tepat sasaran."
      },
      {
        id: "cog2-9",
        aspect: "Kemampuan Verbal",
        question: "Jika sistem server utama mengalami gangguan, maka tim operasional beralih ke prosedur cadangan (BCP). Hari ini tim operasional tidak beralih ke BCP. Kesimpulan yang pasti benar:",
        options: [
          "Sistem server utama tidak sedang mengalami gangguan.",
          "Sistem server utama mengalami gangguan ringan.",
          "Prosedur BCP sudah dihapus perusahaan.",
          "Tim operasional sedang libur."
        ],
        answer: 0,
        explanation: "Berdasarkan modus tollens (Jika P maka Q; tidak Q → maka tidak P), tidak beralih ke BCP berarti server utama tidak mengalami gangguan."
      },
      {
        id: "cog2-10",
        aspect: "Kemampuan Verbal",
        question: "Di ruang rapat, posisi duduk 4 staf sejajar: Rani duduk di sebelah kiri Budi, Sinta duduk di sebelah kanan Budi, dan Doni duduk di ujung paling kiri di sebelah kiri Rani. Siapakah yang duduk tepat di urutan ke-3 dari kiri?",
        options: ["Budi", "Rani", "Sinta", "Doni"],
        answer: 0,
        explanation: "Urutan dari kiri ke kanan: (1) Doni, (2) Rani, (3) Budi, (4) Sinta. Posisi ke-3 dari kiri adalah Budi."
      },
      {
        id: "cog2-11",
        aspect: "Kemampuan Verbal",
        question: "Manakah kalimat yang paling efektif, objektif, dan bebas asumsi untuk laporan operasional?",
        options: [
          "Keterlambatan 14% berkas minggu ini disebabkan ketidaksesuaian format unggahan mitra baru.",
          "Mitra baru kelihatannya tidak peduli dan malas membaca panduan pengiriman berkas.",
          "Sepertinya tim kita terlalu santai sehingga banyak berkas terlambat diproses.",
          "Semua masalah sistem pasti akan langsung beres sendiri di bulan depan."
        ],
        answer: 0,
        explanation: "Opsi pertama menyajikan data terukur (14%) dan penyebab faktual tanpa menyalahkan atau berasumsi."
      },
      {
        id: "cog2-12",
        aspect: "Kemampuan Verbal",
        question: "Semua analis senior menguasai Excel lanjutan. Sebagian peserta pelatihan hari ini adalah analis senior. Kesimpulan yang pasti benar:",
        options: [
          "Sebagian peserta pelatihan hari ini menguasai Excel lanjutan.",
          "Seluruh peserta pelatihan hari ini adalah analis senior.",
          "Tidak ada peserta pelatihan yang menguasai Excel lanjutan.",
          "Semua yang menguasai Excel lanjutan hadir dalam pelatihan."
        ],
        answer: 0,
        explanation: "Sebagian peserta adalah analis senior, dan semua analis senior menguasai Excel lanjutan → sebagian peserta pasti menguasai Excel lanjutan."
      },
      {
        id: "cog2-13",
        aspect: "Kemampuan Verbal",
        question: "Hubungan analogi kata: `MITIGASI : RISIKO = VAKSIN : ...`",
        options: ["Penyakit", "Rumah Sakit", "Dokter", "Suhu Tubuh"],
        answer: 0,
        explanation: "Mitigasi bertujuan mencegah/mengurangi dampak risiko, sebagaimana vaksin mencegah/mengurangi dampak penyakit."
      },
      {
        id: "cog2-14",
        aspect: "Kemampuan Verbal",
        question: "Cabang A mencapai target lebih tinggi daripada Cabang B. Cabang C mencapai target lebih rendah daripada Cabang B, namun lebih tinggi daripada Cabang D. Cabang manakah yang capaiannya di urutan KEDUA TERTINGGI?",
        options: ["Cabang B", "Cabang A", "Cabang C", "Cabang D"],
        answer: 0,
        explanation: "Urutan dari tertinggi ke terendah: A > B > C > D. Urutan kedua tertinggi adalah Cabang B."
      },
      {
        id: "cog2-15",
        aspect: "Kemampuan Verbal",
        question: "Suatu proyek dinyatakan lolos audit jika memenuhi syarat kelengkapan dokumen ATAU mendapat dispensasi tertulis dari Direksi. Proyek M tidak lengkap dokumennya dan tidak memiliki dispensasi Direksi. Kesimpulan:",
        options: [
          "Proyek M tidak lolos audit.",
          "Proyek M tetap lolos audit dengan catatan.",
          "Proyek M hanya perlu melengkapi 1 dokumen.",
          "Direksi wajib memberi dispensasi untuk Proyek M."
        ],
        answer: 0,
        explanation: "Karena kedua syarat alternatif (kelengkapan dokumen maupun dispensasi Direksi) tidak terpenuhi, maka Proyek M tidak lolos audit."
      },
      {
        id: "cog2-16",
        aspect: "Kemampuan Verbal",
        question: "Sinonim yang paling tepat untuk istilah `ESKALASI` dalam manajemen layanan operasional adalah:",
        options: [
          "Peningkatan penanganan masalah ke jenjang kewenangan lebih tinggi",
          "Penghapusan data keluhan pelanggan dari sistem",
          "Penundaan penyelesaian tugas hingga periode berikutnya",
          "Pengurangan jumlah staf di lini pelayanan"
        ],
        answer: 0,
        explanation: "Eskalasi berarti menaikkan status penanganan isu/keputusan ke tingkat otoritas atau unit spesialis yang lebih tinggi."
      },
      {
        id: "cog2-17",
        aspect: "Kemampuan Verbal",
        question: "Hanya pegawai yang lulus sertifikasi manajemen risiko yang boleh menandatangani persetujuan batas risiko Tier-2. Hendra menandatangani persetujuan batas risiko Tier-2. Kesimpulan yang pasti benar:",
        options: [
          "Hendra telah lulus sertifikasi manajemen risiko.",
          "Hendra adalah kepala divisi kepatuhan.",
          "Semua pegawai yang lulus sertifikasi bekerja di Tier-2.",
          "Hendra tidak pernah menangani risiko Tier-1."
        ],
        answer: 0,
        explanation: "Kata 'Hanya' menyatakan syarat perlu: jika Hendra boleh menandatangani Tier-2, maka ia pasti lulus sertifikasi manajemen risiko."
      },
      {
        id: "cog2-18",
        aspect: "Kemampuan Verbal",
        question: "Sebuah kebijakan menyebutkan: 'Pengajuan lembur harus disetujui atasan minimal H-1 sebelum pelaksanaan, kecuali untuk penanganan gangguan sistem darurat.' Pada hari H pukul 16.00 terjadi gangguan server darurat. Pernyataan yang tepat:",
        options: [
          "Tim IT dapat mengajukan lembur pada hari H karena termasuk pengecualian gangguan sistem darurat.",
          "Tim IT dilarang lembur karena belum mengajukan izin sejak H-1.",
          "Gangguan server harus ditunggu hingga besok agar izin H-1 terpenuhi.",
          "Semua unit lain otomatis boleh lembur tanpa izin atasan."
        ],
        answer: 0,
        explanation: "Kondisi gangguan server darurat secara eksplisit masuk klausul pengecualian dari syarat H-1."
      },
      {
        id: "cog2-19",
        aspect: "Kemampuan Verbal",
        question: "Hubungan analogi kata: `BOTTLENECK : KELANCARAN = KOROSI : ...`",
        options: ["Kekuatan Logam", "Kecepatan Mesin", "Biaya Cat", "Suhu Udara"],
        answer: 0,
        explanation: "Bottleneck menghambat/merusak kelancaran proses, sebagaimana korosi merusak kekuatan logam."
      },
      {
        id: "cog2-20",
        aspect: "Kemampuan Verbal",
        question: "Jika suatu tim memiliki komunikasi transparan dan pembagian peran jelas, maka konflik prioritas menurun. Tim Alpha memiliki pembagian peran jelas, tetapi komunikasinya tidak transparan. Kesimpulan yang tepat:",
        options: [
          "Syarat kecukupan pada aturan tersebut belum terpenuhi seluruhnya untuk menjamin penurunan konflik.",
          "Konflik prioritas Tim Alpha pasti langsung nol.",
          "Tim Alpha pasti akan dibubarkan manajemen.",
          "Pembagian peran yang jelas tidak ada gunanya."
        ],
        answer: 0,
        explanation: "Premis mensyaratkan keduanya (komunikasi transparan DAN pembagian peran jelas), sehingga syarat tersebut belum terpenuhi lengkap."
      }
    ],
    bagian3: [
      {
        id: "cog3-6",
        aspect: "Kemampuan Numerik",
        question: "Dari 250 berkas klaim yang masuk bulan ini, 84% selesai sesuai SLA. Berapa jumlah berkas yang MELEWATI SLA?",
        options: ["40 berkas", "36 berkas", "42 berkas", "50 berkas"],
        answer: 0,
        explanation: "Melewati SLA = (100% - 84%) = 16%. 16% × 250 = 40 berkas."
      },
      {
        id: "cog3-7",
        aspect: "Kemampuan Numerik",
        question: "Biaya lembur tim pada bulan Januari Rp 18.000.000. Setelah standardisasi template, pada bulan Februari biaya lembur turun 35%. Berapakah biaya lembur di bulan Februari?",
        options: ["Rp 11.700.000", "Rp 12.600.000", "Rp 6.300.000", "Rp 11.300.000"],
        answer: 0,
        explanation: "Pengurangan = 35% × Rp 18.000.000 = Rp 6.300.000. Sisa biaya = Rp 18.000.000 - Rp 6.300.000 = Rp 11.700.000."
      },
      {
        id: "cog3-8",
        aspect: "Kemampuan Numerik",
        question: "Seorang officer dapat memverifikasi 15 polis per jam dengan cara manual. Setelah memakai macro spreadsheet, kecepatannya meningkat 40%. Berapa polis yang dapat diverifikasi dalam 5 jam kerja?",
        options: ["105 polis", "95 polis", "100 polis", "115 polis"],
        answer: 0,
        explanation: "Kecepatan baru = 15 × 1,4 = 21 polis/jam. Dalam 5 jam = 21 × 5 = 105 polis."
      },
      {
        id: "cog3-9",
        aspect: "Kemampuan Numerik",
        question: "Target subrogasi (recovery) triwulan adalah Rp 1,2 Miliar. Bulan 1 tercapai Rp 360 Juta dan Bulan 2 tercapai Rp 420 Juta. Berapa persen lagi target yang harus dicapai pada Bulan 3?",
        options: ["35%", "30%", "40%", "25%"],
        answer: 0,
        explanation: "Tercapai = 360 + 420 = Rp 780 Juta. Sisa = 1.200 - 780 = Rp 420 Juta. Persentase sisa = (420 / 1.200) × 100% = 35%."
      },
      {
        id: "cog3-10",
        aspect: "Kemampuan Numerik",
        question: "Sebuah cabang memproses 400 dokumen dengan tingkat kesalahan awal 6%. Setelah menerapkan checklist validasi, tingkat kesalahan turun menjadi 1,5%. Berapa banyak dokumen salah yang berhasil dicegah?",
        options: ["18 dokumen", "24 dokumen", "6 dokumen", "15 dokumen"],
        answer: 0,
        explanation: "Kesalahan awal = 6% × 400 = 24. Kesalahan baru = 1,5% × 400 = 6. Selisih tercegah = 24 - 6 = 18 dokumen."
      },
      {
        id: "cog3-11",
        aspect: "Kemampuan Numerik",
        question: "Vendor A menawarkan jasa cetak Rp 45.000/paket untuk 200 paket dengan diskon 10%. Vendor B menawarkan Rp 42.000/paket tanpa diskon namun biaya kirim gratis (Vendor A biaya kirim Rp 250.000). Berapa selisih total biaya keduanya?",
        options: ["Vendor A lebih murah Rp 50.000", "Vendor B lebih murah Rp 50.000", "Keduanya sama persis", "Vendor A lebih murah Rp 300.000"],
        answer: 0,
        explanation: "Vendor A = (200 × 45.000 × 0,9) + 250.000 = 8.100.000 + 250.000 = Rp 8.350.000. Vendor B = 200 × 42.000 = Rp 8.400.000. Vendor A lebih murah Rp 50.000."
      },
      {
        id: "cog3-12",
        aspect: "Kemampuan Numerik",
        question: "Rata-rata waktu tunggu 4 klien pertama adalah 12 menit. Klien ke-5 menunggu selama 22 menit. Berapa rata-rata waktu tunggu seluruh 5 klien tersebut?",
        options: ["14 menit", "15 menit", "17 menit", "13 menit"],
        answer: 0,
        explanation: "Total waktu = (4 × 12) + 22 = 48 + 22 = 70 menit. Rata-rata = 70 / 5 = 14 menit."
      },
      {
        id: "cog3-13",
        aspect: "Kemampuan Numerik",
        question: "Nilai pertanggungan proyek adalah Rp 12 Miliar dengan tarif premi 0,75%. Jika perusahaan mendapat komisi agen 10% dari premi, berapa premi bersih yang diterima perusahaan?",
        options: ["Rp 81.000.000", "Rp 90.000.000", "Rp 75.000.000", "Rp 84.000.000"],
        answer: 0,
        explanation: "Premi bruto = 0,75% × Rp 12 Miliar = Rp 90.000.000. Dikurangi komisi 10% (Rp 9 Juta) = Rp 81.000.000."
      },
      {
        id: "cog3-14",
        aspect: "Kemampuan Numerik",
        question: "Tim beranggotakan 5 orang dapat menyelesaikan audit 150 berkas dalam 6 hari. Jika 1 orang cuti (tersisa 4 orang) dengan kecepatan kerja sama, berapa hari yang dibutuhkan untuk 150 berkas?",
        options: ["7,5 hari", "8 hari", "7 hari", "6,5 hari"],
        answer: 0,
        explanation: "Beban = 5 orang × 6 hari = 30 orang-hari. Dikerjakan 4 orang = 30 / 4 = 7,5 hari."
      },
      {
        id: "cog3-15",
        aspect: "Kemampuan Numerik",
        question: "Sebuah perangkat lunak otomasi berbiaya investasi awal Rp 36.000.000, namun menghemat biaya operasional Rp 4.500.000 per bulan. Pada bulan ke berapa titik impas (Break-Even Point) tercapai?",
        options: ["Bulan ke-8", "Bulan ke-6", "Bulan ke-9", "Bulan ke-10"],
        answer: 0,
        explanation: "BEP = Rp 36.000.000 / Rp 4.500.000 = 8 bulan."
      },
      {
        id: "cog3-16",
        aspect: "Kemampuan Numerik",
        question: "Pendapatan unit naik 20% pada tahun ini menjadi Rp 600 Juta. Berapakah pendapatan unit tersebut pada tahun lalu?",
        options: ["Rp 500 Juta", "Rp 480 Juta", "Rp 520 Juta", "Rp 450 Juta"],
        answer: 0,
        explanation: "Tahun lalu × 1,20 = Rp 600 Juta → Tahun lalu = 600 / 1,20 = Rp 500 Juta."
      },
      {
        id: "cog3-17",
        aspect: "Kemampuan Numerik",
        question: "Rasio berkas Prioritas A : Prioritas B adalah 3 : 7. Jika jumlah seluruh berkas adalah 320 dokumen, berapa jumlah berkas Prioritas A?",
        options: ["96 dokumen", "106 dokumen", "84 dokumen", "112 dokumen"],
        answer: 0,
        explanation: "Total rasio = 10 bagian. Prioritas A = (3 / 10) × 320 = 96 dokumen."
      },
      {
        id: "cog3-18",
        aspect: "Kemampuan Numerik",
        question: "Dari 160 peserta survei kepuasan layanan, 120 menjawab 'Puas', 28 menjawab 'Cukup', dan sisanya 'Kurang Puas'. Berapa persentase responden yang 'Kurang Puas'?",
        options: ["7,5%", "8,0%", "12,0%", "6,5%"],
        answer: 0,
        explanation: "Kurang Puas = 160 - 120 - 28 = 12 orang. Persentase = (12 / 160) × 100% = 7,5%."
      },
      {
        id: "cog3-19",
        aspect: "Kemampuan Numerik",
        question: "Sebuah rapat direncanakan berlangsung 135 menit mulai pukul 09.15 WIB dengan jeda istirahat 15 menit di tengah acara. Pukul berapakah rapat selesai?",
        options: ["11.45 WIB", "11.30 WIB", "11.50 WIB", "12.00 WIB"],
        answer: 0,
        explanation: "Total durasi = 135 + 15 = 150 menit (2 jam 30 menit). 09.15 + 2 jam 30 menit = 11.45 WIB."
      },
      {
        id: "cog3-20",
        aspect: "Kemampuan Numerik",
        question: "Anggaran pelatihan Rp 240 Juta dialokasikan 45% untuk modul digital, 30% untuk sertifikasi teknis, dan sisanya untuk workshop layanan. Berapakah nominal untuk workshop layanan?",
        options: ["Rp 60 Juta", "Rp 72 Juta", "Rp 54 Juta", "Rp 48 Juta"],
        answer: 0,
        explanation: "Sisa porsi = 100% - 45% - 30% = 25%. 25% × Rp 240 Juta = Rp 60 Juta."
      }
    ],
    bagian4: [
      {
        id: "cog4-6",
        aspect: "Kemampuan Abstrak",
        question: "Deret angka: `5, 8, 14, 23, 35, ...` Angka selanjutnya adalah?",
        options: ["50", "48", "52", "47"],
        answer: 0,
        explanation: "Selisih bertambah +3 setiap langkah: +3, +6, +9, +12, maka berikutnya +15 → 35 + 15 = 50."
      },
      {
        id: "cog4-7",
        aspect: "Kemampuan Abstrak",
        question: "Deret huruf: `Z, X, U, Q, L, ...` Huruf selanjutnya adalah?",
        options: ["F", "G", "E", "H"],
        answer: 0,
        explanation: "Mundur -2 (Z→X), -3 (X→U), -4 (U→Q), -5 (Q→L), maka berikutnya -6 (L posisi 12 - 6 = 6 → `F`)."
      },
      {
        id: "cog4-8",
        aspect: "Kemampuan Abstrak",
        question: "Matriks 3×3: Baris 1 = `[8, 3, 11]`, Baris 2 = `[14, 6, 20]`, Baris 3 = `[19, ?, 31]`. Nilai `?` adalah?",
        options: ["12", "11", "13", "14"],
        answer: 0,
        explanation: "Kolom 1 + Kolom 2 = Kolom 3 (8+3=11, 14+6=20), maka 19 + ? = 31 → ? = 12."
      },
      {
        id: "cog4-9",
        aspect: "Kemampuan Abstrak",
        question: "Pola berulang 5 simbol: `[●, ▲, ■, ◆, ★]`. Simbol apakah yang berada pada urutan ke-28?",
        options: ["■ (kotak)", "▲ (segitiga)", "◆ (wajik)", "● (lingkaran)"],
        answer: 0,
        explanation: "28 mod 5 = 3. Elemen ke-3 pada pola adalah `■`."
      },
      {
        id: "cog4-10",
        aspect: "Kemampuan Abstrak",
        question: "Deret angka: `2, 3, 5, 8, 13, 21, ...` Angka selanjutnya adalah?",
        options: ["34", "32", "35", "29"],
        answer: 0,
        explanation: "Pola Fibonacci (jumlah 2 angka sebelumnya): 13 + 21 = 34."
      },
      {
        id: "cog4-11",
        aspect: "Kemampuan Abstrak",
        question: "Pola kode: `B1, D4, F9, H16, ...` Elemen berikutnya adalah?",
        options: ["J25", "I25", "J24", "K25"],
        answer: 0,
        explanation: "Huruf lompat +2 (B, D, F, H, J). Angka adalah kuadrat berurutan (1², 2², 3², 4², 5² = 25) → `J25`."
      },
      {
        id: "cog4-12",
        aspect: "Kemampuan Abstrak",
        question: "Deret dua larik berselang: `3, 40, 6, 36, 12, 32, 24, ...` Dua angka berikutnya adalah?",
        options: ["28 dan 48", "28 dan 36", "30 dan 48", "26 dan 48"],
        answer: 0,
        explanation: "Larik genap turun -4 (40, 36, 32, 28). Larik ganjil dikali 2 (3, 6, 12, 24, 48) → `28 dan 48`."
      },
      {
        id: "cog4-13",
        aspect: "Kemampuan Abstrak",
        question: "Pola operasi tetap: `4 → 13`, `6 → 19`, `9 → 28`, maka `12 → ?`",
        options: ["37", "36", "39", "35"],
        answer: 0,
        explanation: "Rumus pola: (n × 3) + 1. Maka (12 × 3) + 1 = 37."
      },
      {
        id: "cog4-14",
        aspect: "Kemampuan Abstrak",
        question: "Sebuah panah mula-mula menghadap Utara (`↑`). Ia diputar 90° searah jarum jam, lalu 180°, lalu 90° berlawanan arah jarum jam. Menghadap ke manakah panah tersebut sekarang?",
        options: ["Selatan (↓)", "Timur (→)", "Barat (←)", "Utara (↑)"],
        answer: 0,
        explanation: "Total rotasi = +90° + 180° - 90° = +180° dari Utara → menghadap Selatan (`↓`)."
      },
      {
        id: "cog4-15",
        aspect: "Kemampuan Abstrak",
        question: "Matriks 3×3: Baris 1 = `[64, 32, 16]`, Baris 2 = `[48, 24, 12]`, Baris 3 = `[36, 18, ?]`. Nilai `?` adalah?",
        options: ["9", "6", "12", "8"],
        answer: 0,
        explanation: "Setiap kolom ke kanan dibagi 2 (36 / 2 = 18, lalu 18 / 2 = 9)."
      },
      {
        id: "cog4-16",
        aspect: "Kemampuan Abstrak",
        question: "Deret angka: `81, 27, 9, 3, ...` Angka selanjutnya adalah?",
        options: ["1", "0", "1,5", "2"],
        answer: 0,
        explanation: "Pola dibagi 3 setiap langkah: 3 / 3 = 1."
      },
      {
        id: "cog4-17",
        aspect: "Kemampuan Abstrak",
        question: "Pola huruf berpasangan: `AZ, BY, CX, DW, ...` Pasangan huruf selanjutnya adalah?",
        options: ["EV", "EU", "FV", "EW"],
        answer: 0,
        explanation: "Huruf pertama maju +1 (A, B, C, D, E) dan huruf kedua mundur -1 (Z, Y, X, W, V) → `EV`."
      },
      {
        id: "cog4-18",
        aspect: "Kemampuan Abstrak",
        question: "Deret angka: `7, 10, 8, 11, 9, 12, ...` Angka selanjutnya adalah?",
        options: ["10", "15", "11", "13"],
        answer: 0,
        explanation: "Pola bergantian +3, -2, +3, -2, +3, maka berikutnya -2 → 12 - 2 = 10."
      },
      {
        id: "cog4-19",
        aspect: "Kemampuan Abstrak",
        question: "Dalam sandi pergeseran +1 huruf, kata `DATA` ditulis menjadi `EBUB`. Dengan aturan yang sama, kata `KODE` ditulis menjadi:",
        options: ["LPEF", "LPEF (terbalik)", "JNCD", "LPDF"],
        answer: 0,
        explanation: "K+1=L, O+1=P, D+1=E, E+1=F → `LPEF`."
      },
      {
        id: "cog4-20",
        aspect: "Kemampuan Abstrak",
        question: "Deret bilangan pangkat: `1, 8, 27, 64, ...` Angka selanjutnya adalah?",
        options: ["125", "100", "121", "96"],
        answer: 0,
        explanation: "Pola pangkat tiga (1³, 2³, 3³, 4³), maka berikutnya 5³ = 125."
      }
    ]
  };

  if (Array.isArray(B5.cognitiveSections)) {
    B5.cognitiveSections.forEach((sec) => {
      const addList = extraCore[sec.id];
      if (Array.isArray(addList)) {
        const existingIds = new Set(sec.questions.map((q) => q.id));
        addList.forEach((q) => {
          if (!existingIds.has(q.id)) sec.questions.push(q);
        });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. DIVE OCEAN PERSONALITY EXPANSION (+30 pernyataan -> total 45 pernyataan)
  // --------------------------------------------------------------------------
  const extraPersonality = [
    // Openness (+6 -> total 9)
    { id: "b5-o4", dim: "Openness", text: "Saya gemar mengeksplorasi cara kerja kreatif atau template digital baru untuk menyederhanakan laporan rutin." },
    { id: "b5-o5", dim: "Openness", text: "Saya melihat perubahan kebijakan atau sistem kerja sebagai peluang untuk belajar hal baru." },
    { id: "b5-o6", dim: "Openness", text: "Saya tertarik mendengarkan ide yang tidak biasa dari rekan unit lain meskipun berbeda dari kebiasaan lama." },
    { id: "b5-o7", dim: "Openness", text: "Saya sering mencari wawasan baru di luar deskripsi tugas agar wawasan bisnis saya semakin luas." },
    { id: "b5-o8", dim: "Openness", text: "Saya merasa tertantang saat diminta merancang pendekatan baru pada masalah yang belum pernah terjadi sebelumnya." },
    { id: "b5-o9", dim: "Openness", text: "Saya cepat menyesuaikan strategi kerja ketika alat bantu atau prosedur operasional diperbarui." },
    // Conscientiousness (+6 -> total 9)
    { id: "b5-c4", dim: "Conscientiousness", text: "Saya membuat daftar periksa (checklist) pribadi agar tidak ada detail penting yang terlewat saat tenggat padat." },
    { id: "b5-c5", dim: "Conscientiousness", text: "Saya memastikan setiap janji tindak lanjut kepada pelanggan atau atasan selalu tercatat dan diselesaikan tuntas." },
    { id: "b5-c6", dim: "Conscientiousness", text: "Saya langsung menelusuri akar penyebab kesalahan begitu menemukan angka atau dokumen yang tidak sesuai standar." },
    { id: "b5-c7", dim: "Conscientiousness", text: "Saya menata dokumen dan arsip kerja secara rapi sehingga mudah ditemukan saat dibutuhkan sewaktu-waktu." },
    { id: "b5-c8", dim: "Conscientiousness", text: "Saya tetap menjaga ketelitian penuh meskipun sedang mengerjakan pekerjaan rutin yang berulang." },
    { id: "b5-c9", dim: "Conscientiousness", text: "Saya membagi waktu secara disiplin antara tugas mendesak dan pekerjaan perencanaan jangka menengah." },
    // Extraversion (+6 -> total 9)
    { id: "b5-e4", dim: "Extraversion", text: "Saya merasa nyaman mempresentasikan ide perbaikan proses di hadapan atasan maupun rekan lintas divisi." },
    { id: "b5-e5", dim: "Extraversion", text: "Saya proaktif menghubungi unit terkait melalui diskusi langsung apabila ada kendala yang perlu segera diselesaikan." },
    { id: "b5-e6", dim: "Extraversion", text: "Saya berenergi tinggi ketika terlibat dalam diskusi kelompok untuk memecahkan masalah operasional." },
    { id: "b5-e7", dim: "Extraversion", text: "Saya mudah membangun keakraban profesional dengan mitra baru maupun rekan dari cabang lain." },
    { id: "b5-e8", dim: "Extraversion", text: "Saya tidak ragu mengoordinasikan rapat singkat apabila melihat arah kerja tim mulai kurang sinkron." },
    { id: "b5-e9", dim: "Extraversion", text: "Saya senang membagikan pengalaman atau tips penggunaan aplikasi kerja secara aktif kepada rekan sekitar." },
    // Agreeableness (+6 -> total 9)
    { id: "b5-a4", dim: "Agreeableness", text: "Saya mendengarkan kendala rekan kerja hingga tuntas sebelum mengusulkan solusi atau pembagian tugas." },
    { id: "b5-a5", dim: "Agreeableness", text: "Saya mencari titik temu yang saling menguntungkan (win-win) saat terjadi perbedaan prioritas antarbagian." },
    { id: "b5-a6", dim: "Agreeableness", text: "Saya menghormati kontribusi rekan yang lebih muda maupun lebih senior tanpa membeda-bedakan." },
    { id: "b5-a7", dim: "Agreeableness", text: "Saya tetap bersikap empatik dan sabar ketika menjelaskan batasan prosedur kepada pelanggan yang kecewa." },
    { id: "b5-a8", dim: "Agreeableness", text: "Saya bersedia menyesuaikan jadwal pribadi demi mendukung kelancaran target bersama tim." },
    { id: "b5-a9", dim: "Agreeableness", text: "Saya menyampaikan masukan perbaikan kepada rekan kerja dengan bahasa yang santun dan membangun." },
    // Neuroticism reverse (+6 -> total 9)
    { id: "b5-n4", dim: "Neuroticism", reverse: true, text: "Saya sering merasa cemas berkepanjangan ketika menghadapi permintaan mendadak dari pelanggan." },
    { id: "b5-n5", dim: "Neuroticism", reverse: true, text: "Saya kesulitan menjaga ketenangan apabila dua tugas penting jatuh pada tenggat waktu yang sama." },
    { id: "b5-n6", dim: "Neuroticism", reverse: true, text: "Saya mudah kehilangan semangat kerja ketika usulan ide saya belum langsung disetujui atasan." },
    { id: "b5-n7", dim: "Neuroticism", reverse: true, text: "Saya cenderung khawatir berlebihan saat diminta mempelajari sistem perangkat lunak yang sama sekali baru." },
    { id: "b5-n8", dim: "Neuroticism", reverse: true, text: "Suasana hati saya mudah terganggu sepanjang hari apabila terjadi perbedaan pendapat dalam rapat tim." },
    { id: "b5-n9", dim: "Neuroticism", reverse: true, text: "Saya merasa kewalahan dan ragu mengambil keputusan ketika penyebab suatu masalah belum sepenuhnya jelas." }
  ];

  if (Array.isArray(B5.personality)) {
    const pIds = new Set(B5.personality.map((p) => p.id));
    extraPersonality.forEach((p) => {
      if (!pIds.has(p.id)) B5.personality.push(p);
    });
  }

  // --------------------------------------------------------------------------
  // 4. MOVE FORCED-CHOICE PAIRS EXPANSION (+24 pasang -> total 36 pasang / 3 paket)
  // --------------------------------------------------------------------------
  const extraMovePairs = [
    // Paket 2 (12 pasang seimbang antar 3 pilar Slide 5)
    {
      id: "mvp-13",
      optionA: { text: "Saya bersemangat saat diberi target pribadi yang menuntut penguasaan keterampilan analitis tingkat tinggi.", pillar: "Intrapersonal Needs", sub: "Penguasaan Analitis" },
      optionB: { text: "Saya bersemangat saat bekerja dalam tim yang kompak dan saling memberi dukungan moral setiap hari.", pillar: "Interpersonal Relations", sub: "Solidaritas Tim" }
    },
    {
      id: "mvp-14",
      optionA: { text: "Saya lebih nyaman ketika setiap kebijakan perubahan diumumkan secara resmi dengan panduan tertulis lengkap.", pillar: "Organizational Set-ups", sub: "Kejelasan Kebijakan" },
      optionB: { text: "Saya lebih nyaman ketika diberi kebebasan bereksperimen mencari cara kerja tercepat versi saya sendiri.", pillar: "Intrapersonal Needs", sub: "Fleksibilitas & Inovasi" }
    },
    {
      id: "mvp-15",
      optionA: { text: "Melihat pelanggan tersenyum puas karena kendalanya tuntas adalah kepuasan kerja terbesar bagi saya.", pillar: "Interpersonal Relations", sub: "Kepuasan Pelanggan" },
      optionB: { text: "Melihat unit kerja saya meraih nilai audit kepatuhan 100% tanpa temuan adalah kebanggaan terbesar saya.", pillar: "Organizational Set-ups", sub: "Kepatuhan & Mutu" }
    },
    {
      id: "mvp-16",
      optionA: { text: "Saya lebih terdorong oleh kesempatan mengikuti sertifikasi profesi dan pengembangan karier cepat.", pillar: "Intrapersonal Needs", sub: "Pertumbuhan Karier" },
      optionB: { text: "Saya lebih terdorong oleh peran yang memungkinkan saya membangun relasi luas dengan banyak divisi dan mitra.", pillar: "Interpersonal Relations", sub: "Jejaring & Kemitraan" }
    },
    {
      id: "mvp-17",
      optionA: { text: "Sistem penghargaan berbasis KPI objektif dan alur kerja terstandar membuat saya bekerja lebih tenang.", pillar: "Organizational Set-ups", sub: "Sistem KPI Objektif" },
      optionB: { text: "Pujian tulus dan pengakuan langsung dari rekan kerja membuat energi kerja saya meningkat drastis.", pillar: "Interpersonal Relations", sub: "Pengakuan Sosial" }
    },
    {
      id: "mvp-18",
      optionA: { text: "Saya terdorong untuk memecahkan masalah operasional pelik secara mandiri hingga tuntas.", pillar: "Intrapersonal Needs", sub: "Pemecahan Masalah" },
      optionB: { text: "Saya terdorong menjaga keseimbangan beban kerja serta kestabilan jadwal operasional perusahaan.", pillar: "Organizational Set-ups", sub: "Kestabilan Operasional" }
    },
    {
      id: "mvp-19",
      optionA: { text: "Saya menikmati peran sebagai jembatan komunikasi ketika dua bagian memiliki pandangan berbeda.", pillar: "Interpersonal Relations", sub: "Mediasi & Sinergi" },
      optionB: { text: "Saya menikmati peran merancang alat bantu digital baru yang menghemat jam kerja pribadi dan tim.", pillar: "Intrapersonal Needs", sub: "Inovasi Digital" }
    },
    {
      id: "mvp-20",
      optionA: { text: "Kepatuhan terhadap batas kewenangan dan tata kelola perusahaan adalah pegangan utama saya bekerja.", pillar: "Organizational Set-ups", sub: "Tata Kelola GCG" },
      optionB: { text: "Tantangan belajar hal baru di luar zona nyaman adalah alasan utama saya tetap antusias bekerja.", pillar: "Intrapersonal Needs", sub: "Eksplorasi Kapasitas" }
    },
    {
      id: "mvp-21",
      optionA: { text: "Saya lebih memilih proyek kolaboratif lintas fungsi di mana keberhasilan dirayakan bersama seluruh tim.", pillar: "Interpersonal Relations", sub: "Kolaborasi Kolektif" },
      optionB: { text: "Saya lebih memilih struktur kerja di mana pembagian tugas, wewenang, dan target tiap orang sangat terukur.", pillar: "Organizational Set-ups", sub: "Struktur & Akuntabilitas" }
    },
    {
      id: "mvp-22",
      optionA: { text: "Saya ingin terus mengasah keahlian spesialisasi hingga menjadi rujukan utama di bidang saya.", pillar: "Intrapersonal Needs", sub: "Keunggulan Spesialis" },
      optionB: { text: "Saya ingin dikenal sebagai rekan yang paling ringan tangan dan dapat diandalkan saat tim butuh bantuan.", pillar: "Interpersonal Relations", sub: "Dukungan Rekan" }
    },
    {
      id: "mvp-23",
      optionA: { text: "Efisiensi biaya dan keberlanjutan kinerja jangka panjang perusahaan menjadi pertimbangan utama saya.", pillar: "Organizational Set-ups", sub: "Keberlanjutan Bisnis" },
      optionB: { text: "Hubungan interpersonal yang harmonis dan bebas konflik di ruang kerja menjadi prioritas utama saya.", pillar: "Interpersonal Relations", sub: "Iklim Kerja Harmonis" }
    },
    {
      id: "mvp-24",
      optionA: { text: "Saya merasa paling berdaya guna saat menyumbang kontribusi nyata terhadap target strategis korporasi.", pillar: "Organizational Set-ups", sub: "Dampak Organisasi" },
      optionB: { text: "Saya merasa paling berdaya guna saat mampu melampaui standar kualitas tertinggi yang saya tetapkan sendiri.", pillar: "Intrapersonal Needs", sub: "Standar Pribadi Tinggi" }
    },
    // Paket 3 (12 pasang seimbang antar 3 pilar Slide 5)
    {
      id: "mvp-25",
      optionA: { text: "Saya menyukai kebebasan mengatur metode analisis sendiri selama target kualitas dan waktu tercapai.", pillar: "Intrapersonal Needs", sub: "Otonomi Analisis" },
      optionB: { text: "Saya menyukai kegiatan mentoring dan bertukar pengalaman rutin bersama rekan dari latar belakang beragam.", pillar: "Interpersonal Relations", sub: "Berbagi Pengetahuan" }
    },
    {
      id: "mvp-26",
      optionA: { text: "Kejelasan alur eskalasi dan perlindungan regulasi membuat saya berani mengambil keputusan operasional.", pillar: "Organizational Set-ups", sub: "Kepastian Prosedur" },
      optionB: { text: "Rasa ingin tahu terhadap teknologi dan tren industri terbaru selalu memacu semangat kerja saya.", pillar: "Intrapersonal Needs", sub: "Rasa Ingin Tahu" }
    },
    {
      id: "mvp-27",
      optionA: { text: "Saya merasa sukses ketika mampu membangun kepercayaan jangka panjang dengan klien maupun mitra bisnis.", pillar: "Interpersonal Relations", sub: "Kepercayaan Mitra" },
      optionB: { text: "Saya merasa sukses ketika proses kerja di unit saya berjalan rapi, minim risiko, dan hemat sumber daya.", pillar: "Organizational Set-ups", sub: "Efisiensi & Risiko" }
    },
    {
      id: "mvp-28",
      optionA: { text: "Saya termotivasi oleh umpan balik objektif yang menantang saya memperbaiki kelemahan diri dengan cepat.", pillar: "Intrapersonal Needs", sub: "Pengembangan Diri" },
      optionB: { text: "Saya termotivasi oleh kebersamaan tim yang saling merangkul di tengah tekanan deadline yang berat.", pillar: "Interpersonal Relations", sub: "Kebersamaan Tim" }
    },
    {
      id: "mvp-29",
      optionA: { text: "Kepastian struktur organisasi, transparansi jenjang karier, dan kebijakan yang konsisten sangat berarti bagi saya.", pillar: "Organizational Set-ups", sub: "Transparansi Sistem" },
      optionB: { text: "Kesempatan melayani dan membantu rekan kerja menyelesaikan kendala hariannya sangat berarti bagi saya.", pillar: "Interpersonal Relations", sub: "Empati & Pelayanan" }
    },
    {
      id: "mvp-30",
      optionA: { text: "Saya senang mengambil inisiatif perbaikan proses meski belum diminta secara resmi oleh atasan.", pillar: "Intrapersonal Needs", sub: "Inisiatif Perbaikan" },
      optionB: { text: "Saya senang memastikan setiap langkah kerja terdokumentasi akurat sesuai standar audit internal.", pillar: "Organizational Set-ups", sub: "Dokumentasi & Audit" }
    },
    {
      id: "mvp-31",
      optionA: { text: "Diskusi terbuka yang menghargai berbagai sudut pandang adalah kunci keberhasilan setiap proyek bagi saya.", pillar: "Interpersonal Relations", sub: "Inklusivitas Diskusi" },
      optionB: { text: "Target terukur yang menguji kecepatan dan ketajaman berpikir pribadi adalah pendorong utama saya.", pillar: "Intrapersonal Needs", sub: "Ketajaman Pribadi" }
    },
    {
      id: "mvp-32",
      optionA: { text: "Saya menghargai budaya kerja yang disiplin pada tenggat, SLA, dan standar layanan perusahaan.", pillar: "Organizational Set-ups", sub: "Disiplin SLA" },
      optionB: { text: "Saya menghargai budaya kerja yang mendorong karyawan bereksperimen mencari terobosan baru.", pillar: "Intrapersonal Needs", sub: "Terobosan Baru" }
    },
    {
      id: "mvp-33",
      optionA: { text: "Keberhasilan komunikasi antarunit tanpa sekat ego sektoral membuat saya sangat puas dalam bekerja.", pillar: "Interpersonal Relations", sub: "Sinergi Lintas Unit" },
      optionB: { text: "Kejelasan indikator kinerja dan evaluasi yang konsisten membuat saya fokus pada prioritas tertinggi.", pillar: "Organizational Set-ups", sub: "Kejelasan Indikator" }
    },
    {
      id: "mvp-34",
      optionA: { text: "Saya terdorong untuk terus meningkatkan kompetensi digital agar tetap relevan menghadapi perubahan.", pillar: "Intrapersonal Needs", sub: "Kesiapan Digital" },
      optionB: { text: "Saya terdorong untuk membangun hubungan saling percaya dengan pelanggan internal maupun eksternal.", pillar: "Interpersonal Relations", sub: "Relasi Pelanggan" }
    },
    {
      id: "mvp-35",
      optionA: { text: "Lingkungan kerja dengan manajemen risiko yang kuat dan prosedur teruji memberi saya rasa percaya diri.", pillar: "Organizational Set-ups", sub: "Budaya Risiko Sehat" },
      optionB: { text: "Lingkungan kerja yang hangat, kolaboratif, dan terbuka terhadap perbedaan generasi memberi saya semangat.", pillar: "Interpersonal Relations", sub: "Keberagaman Positif" }
    },
    {
      id: "mvp-36",
      optionA: { text: "Saya ingin kontribusi kerja saya berdampak langsung pada efisiensi dan reputasi perusahaan secara luas.", pillar: "Organizational Set-ups", sub: "Reputasi Korporasi" },
      optionB: { text: "Saya ingin setiap penugasan menjadi batu loncatan nyata bagi penguasaan keahlian profesional saya.", pillar: "Intrapersonal Needs", sub: "Kemajuan Profesional" }
    }
  ];

  if (Array.isArray(B5.movePairs)) {
    const mIds = new Set(B5.movePairs.map((m) => m.id));
    extraMovePairs.forEach((m) => {
      if (!mIds.has(m.id)) B5.movePairs.push(m);
    });
  }

  // --------------------------------------------------------------------------
  // 5. CASE STUDY EXPANSION (+8 kasus baru lintas unit & simulasi -> total 18 kasus)
  // --------------------------------------------------------------------------
  const extraCases = [
    {
      id: "bod5-fin1",
      units: ["Keuangan", "Semua"],
      unit: "Keuangan",
      title: "Officer Keuangan & Rekonsiliasi — Selisih Premi Rp 480 Juta, Penutupan Buku Bulanan H-2, & Sistem ERP Baru",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda adalah <strong>Finance &amp; Reconciliation Officer (BOD-5)</strong>. Dua hari menjelang <em>closing</em> laporan keuangan bulanan, ditemukan <strong>selisih rekonsiliasi penerimaan premi sebesar Rp 480 Juta</strong> di 38 transaksi agen/mitra bank pasca pembaruan modul ERP. Dari 38 transaksi tersebut, 26 transaksi (Rp 360 Juta) disebabkan kode referensi unik belum terpetakan di sistem baru, sedangkan 12 transaksi (Rp 120 Juta) bukti transfernya belum dikirim oleh 3 cabang.</p>
        <p>Staf pajak mendesak angka segera dikunci hari ini, sementara staf cabang mengeluhkan format pelaporan baru terlalu rumit. Di sisi lain, standar audit mewajibkan <strong>selisih tak teridentifikasi 0%</strong> sebelum penutupan buku.</p>
      `,
      writtenQuestions: [
        "1. (Analysis & Judgment + Managing Work) Bagaimana Anda memilah prioritas penanganan 26 transaksi mapping ERP (Rp 360 Juta) vs 12 transaksi bukti cabang (Rp 120 Juta) agar closing H-2 tepat waktu?",
        "2. (Quality Orientation + Digital Awareness + Continuous Improvement) Langkah verifikasi dan perbaikan template/mapping digital apa yang Anda rancang agar error rekonsiliasi serupa tidak berulang bulan depan?",
        "3. (Fostering Collaboration + Customer Orientation) Bagaimana Anda menyelaraskan komunikasi dengan tim pajak, IT ERP, dan 3 cabang agar semua pihak bergerak cepat tanpa gesekan?"
      ],
      keywords: ["rekonsiliasi", "prioritas", "erp", "mapping", "closing", "audit", "sla", "checklist", "cabang", "template", "validasi", "koordinasi", "pajak", "akurat", "risiko"],
      rubric: [
        "Analysis & Judgment + Managing Work (Triase Nilai & Tenggat H-2)",
        "Quality Orientation (Zero Unreconciled Audit Standard)",
        "Digital Awareness & Continuous Improvement (Perbaikan Mapping ERP & Template)",
        "Fostering Collaboration (Sinergi Pajak, IT, dan Cabang)"
      ],
      benchmark: "Selesaikan terlebih dahulu 26 transaksi (Rp 360 Juta / 75% nilai) bersama tim IT lewat koreksi tabel mapping ERP, paralel kirim daftar rinci 12 transaksi beserta panduan singkat ke PIC 3 cabang dengan deadline H-1 pukul 14.00. Terapkan rumus validasi silang sebelum closing dan dokumentasikan panduan mapping ERP agar bulan berikutnya rekonsiliasi tuntas tanpa selisih."
    },
    {
      id: "bod5-risk1",
      units: ["Manajemen Risiko", "Semua"],
      unit: "Manajemen Risiko",
      title: "Risk Analyst (BOD-5) — Lonjakan Anomali Pengajuan Kredit Mikro +32% & Keluhan Perlambatan Persetujuan Cabang",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda bertugas sebagai <strong>Risk Monitoring Officer (BOD-5)</strong>. Dashboard pemantauan bulanan menunjukkan <strong>lonjakan anomali dokumen 32%</strong> pada 2 wilayah distribusi penjaminan kredit mikro (indikasi pengulangan alamat usaha dan rasio klaim dini naik dari 2,1% ke 4,8%). Namun, ketika Anda menyarankan pengetatan verifikasi, tim bisnis wilayah memprotes karena khawatir SLA persetujuan molor lebih dari 3 hari dan target premi kuartal tidak tercapai.</p>
        <p>Anda memiliki waktu 5 hari kerja untuk menyampaikan analisis akar masalah, mekanisme penyaringan risiko berbasis data, serta usulan kolaborasi ke pimpinan unit.</p>
      `,
      writtenQuestions: [
        "1. (Analysis & Judgment + Business Acumen) Data tambahan apa yang perlu Anda verifikasi untuk membedakan anomali administratif vs indikasi fraud, serta bagaimana menyeimbangkan target premi dengan pengendalian loss ratio 4,8%?",
        "2. (Digital Awareness + Quality Orientation + Continuous Improvement) Bagaimana Anda memanfaatkan rule/filter data otomatis (risk-based screening) agar berkas bersih tetap diproses cepat sesuai SLA ≤ 3 hari sementara berkas berisiko tinggi diperiksa mendalam?",
        "3. (Fostering Collaboration + Adaptability) Bagaimana pendekatan komunikasi Anda kepada tim bisnis wilayah agar pengetatan kontrol dipahami sebagai perlindungan kinerja bersama?"
      ],
      keywords: ["anomali", "risiko", "fraud", "loss ratio", "screening", "sla", "data", "verifikasi", "prioritas", "kolaborasi", "bisnis", "mitigasi", "sampling", "dashboard"],
      rubric: [
        "Analysis & Judgment (Pemilahan Anomali Administratif vs Fraud)",
        "Business Acumen (Keseimbangan Premi vs Pengendalian Loss Ratio)",
        "Digital Awareness & Continuous Improvement (Risk-Based Auto-Screening)",
        "Fostering Collaboration (Pendekatan Persuasif ke Tim Bisnis)"
      ],
      benchmark: "Lakukan segmentasi berbasis risiko (green/amber/red): berkas profil bersih tetap jalur cepat (SLA ≤ 2 hari) sehingga target bisnis terjaga, sedangkan klaster anomali duplikasi alamat diuji sampling & cross-check data mitra. Presentasikan simulasi dampak klaim 4,8% terhadap laba wilayah agar tim bisnis melihat kontrol risiko sebagai pelindung bonus/kinerja bersama."
    },
    {
      id: "bod5-mkt1",
      units: ["Bisnis & Pemasaran", "Semua"],
      unit: "Bisnis & Pemasaran",
      title: "Marketing & Partnership Officer (BOD-5) — Penurunan Retensi Mitra Bank Daerah 18% & Permintaan Skema Layanan Khusus",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda adalah <strong>Partnership &amp; Marketing Officer (BOD-5)</strong>. Selama 2 kuartal terakhir, volume penjaminan dari 4 mitra perbankan daerah turun <strong>18%</strong>. Hasil wawancara singkat menunjukkan kompetitor menawarkan portal pelaporan status polis real-time, sedangkan mitra mengeluhkan respon status berkas kita masih membutuhkan 2–3 hari via email manual.</p>
        <p>Salah satu mitra terbesar meminta percepatan penerbitan sertifikat di luar jam kerja normal dan potongan tarif khusus di luar kewenangan Anda agar tidak memindahkan portofolio Rp 12 Miliar ke kompetitor.</p>
      `,
      writtenQuestions: [
        "1. (Customer Orientation + Business Acumen) Bagaimana Anda menanggapi permintaan potongan tarif dan layanan luar jam kerja dari mitra terbesar tersebut dengan tetap menjaga kepatuhan kewenangan dan profitabilitas?",
        "2. (Digital Awareness + Continuous Improvement) Solusi layanan cepat/pelacakan status praktis apa yang dapat Anda inisiasi segera tanpa menunggu pengembangan aplikasi besar yang memakan waktu berbulan-bulan?",
        "3. (Fostering Collaboration + Managing Work) Bagaimana Anda menyusun rencana aksi 30 hari bersama unit Underwriting dan Operasional untuk memulihkan retensi 4 mitra bank daerah tersebut?"
      ],
      keywords: ["mitra", "retensi", "sla", "eskalasi", "kewenangan", "profitabilitas", "tracking", "dashboard", "digital", "underwriting", "kolaborasi", "solusi", "komunikasi", "timeline"],
      rubric: [
        "Customer Orientation & Governance (Responsif Tanpa Melanggar Kewenangan Tarif)",
        "Business Acumen (Retensi Portofolio Rp 12 Miliar Secara Sehat)",
        "Digital Awareness & Continuous Improvement (Quick-Win Status Tracking)",
        "Fostering Collaboration & Managing Work (Rencana 30 Hari Lintas Unit)"
      ],
      benchmark: "Komunikasikan secara transparan batas kewenangan tarif sembari mengajukan analisis paket nilai tambah/volume tier ke pimpinan untuk persetujuan resmi. Luncurkan quick-win dashboard pelacakan status berbasis cloud sheet terupdate harian (SLA < 4 jam) bersama Underwriting, dan jadwalkan review SLA mingguan dengan 4 mitra selama 30 hari."
    },
    {
      id: "bod5-gen3",
      units: ["Umum (Perusahaan Simulasi)", "Semua"],
      unit: "Umum (Perusahaan Simulasi)",
      title: "Service Quality Officer — PT Cakrawala Medika Nusantara: Antrean Layanan Digital Naik 45% & Perubahan Regulasi Privasi Data",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus (Perusahaan Fiktif)</h4>
        <p>Anda adalah <strong>Service Quality Officer (BOD-5)</strong> di <strong>PT Cakrawala Medika Nusantara</strong> (penyedia layanan administrasi kesehatan korporat). Aturan privasi data terbaru mewajibkan verifikasi persetujuan pasien 2 langkah mulai pekan depan. Dampak uji coba awal: durasi proses per tiket naik dari 6 menit menjadi 11 menit, antrean layanan melonjak <strong>45%</strong>, dan 2 staf senior menolak skrip baru karena dianggap memperlambat target harian.</p>
      `,
      writtenQuestions: [
        "1. (Adaptability + Quality Orientation) Bagaimana Anda memastikan kepatuhan penuh terhadap regulasi verifikasi 2 langkah tanpa mengorbankan standar ketelitian data pasien?",
        "2. (Continuous Improvement + Digital Awareness + Managing Work) Langkah penyederhanaan alur atau alat bantu digital apa yang Anda terapkan untuk menekan kembali durasi proses dari 11 menit mendekati 7 menit?",
        "3. (Valuing Differences + Fostering Collaboration) Bagaimana cara Anda merangkul 2 staf senior agar nyaman beradaptasi dan berkontribusi menyempurnakan skrip verifikasi?"
      ],
      keywords: ["regulasi", "privasi", "kepatuhan", "adaptasi", "antrean", "durasi", "template", "otomatisasi", "senior", "kolaborasi", "checklist", "kualitas", "efisiensi"],
      rubric: [
        "Adaptability & Quality Orientation (Kepatuhan Regulasi Privasi 100%)",
        "Continuous Improvement & Digital Awareness (Pemangkasan Durasi 11→7 Menit)",
        "Valuing Differences & Fostering Collaboration (Pelibatan Staf Senior)"
      ],
      benchmark: "Libatkan 2 staf senior merapikan skrip ringkas + pre-filled form persetujuan digital sehingga pasien mengisi sebelum giliran tiba (memangkas 3–4 menit). Terapkan triase antrean tiket urgensi tinggi dan coaching singkat 15 menit/hari selama pekan pertama transisi."
    },
    {
      id: "bod5-gen4",
      units: ["Umum (Perusahaan Simulasi)", "Semua"],
      unit: "Umum (Perusahaan Simulasi)",
      title: "Operations Coordinator — PT Bina Karya Energi: Pemotongan Anggaran Operasional 20% vs Target Ketepatan Distribusi 98%",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus (Perusahaan Fiktif)</h4>
        <p>Anda bertugas sebagai <strong>Operations Coordinator (BOD-5)</strong> di <strong>PT Bina Karya Energi</strong>. Manajemen menetapkan kebijakan efisiensi <strong>pemotongan anggaran operasional 20%</strong> mulai bulan depan (tidak ada penambahan personel maupun sewa armada tambahan), sementara target ketepatan pengiriman suku cadang tetap <strong>≥ 98%</strong>. Data 3 bulan terakhir menunjukkan 22% perjalanan armada mengangkut muatan di bawah 50% kapasitas dan sering terjadi pengiriman ulang akibat salah alamat gudang (6% kasus).</p>
      `,
      writtenQuestions: [
        "1. (Business Acumen + Analysis & Judgment) Berdasarkan data muatan < 50% (22% trip) dan salah alamat (6% kasus), di mana sumber penghematan paling realistis untuk mencapai efisiensi anggaran 20%?",
        "2. (Managing Work + Quality Orientation) Bagaimana Anda merancang ulang jadwal konsolidasi pengiriman serta verifikasi alamat agar ketepatan distribusi tetap ≥ 98%?",
        "3. (Fostering Collaboration + Continuous Improvement) Pihak internal/eksternal mana yang perlu Anda ajak berkoordinasi dan indikator apa yang Anda pantau tiap minggu?"
      ],
      keywords: ["anggaran", "efisiensi", "konsolidasi", "kapasitas", "alamat", "validasi", "checklist", "sla", "biaya", "koordinasi", "kpi", "monitoring", "kualitas"],
      rubric: [
        "Business Acumen & Analysis (Identifikasi Pemborosan Muatan & Retur)",
        "Managing Work & Quality Orientation (Konsolidasi Rute & Zero Salah Alamat)",
        "Fostering Collaboration & Continuous Improvement (Tracking KPI Mingguan)"
      ],
      benchmark: "Hapus pemborosan lewat konsolidasi rute harian (meningkatkan utilisasi muatan > 80%) dan wajibkan validasi kode pos/titik koordinat digital sebelum berangkat untuk menekan salah alamat 6% → < 0,5%. Pantau biaya per pengiriman dan on-time rate ≥ 98% setiap Jumat bersama tim gudang dan vendor kurir."
    },
    {
      id: "bod5-uw2",
      units: ["Underwriting", "Technical Head", "Semua"],
      unit: "Underwriting",
      title: "Underwriting Officer (BOD-5) — Lonjakan Pengajuan Surety Bond Akhir Tahun & Perbedaan Standar Penilaian 2 Analis",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda adalah <strong>Underwriting Officer (BOD-5)</strong>. Menjelang tutup tahun proyek konstruksi, masuk 95 pengajuan <em>Surety Bond</em> dalam 4 hari (kapasitas normal 15 berkas/hari). Saat melakukan pemeriksaan silang, Anda mendapati standar penilaian agunan antara 2 analis berbeda cukup tajam sehingga beberapa kontraktor mengeluhkan ketidakpastian syarat dokumen, sementara bagian pemasaran mendesak penerbitan cepat sebelum batas lelang lusa.</p>
      `,
      writtenQuestions: [
        "1. (Managing Work + Analysis & Judgment) Bagaimana Anda membagi antrean 95 berkas berdasarkan batas lelang, nilai risiko, dan kelengkapan dokumen agar kapasitas tim optimal?",
        "2. (Quality Orientation + Continuous Improvement) Langkah konkret apa yang Anda ambil untuk menyelaraskan standar penilaian antar analis tanpa melanggar ketentuan underwriting?",
        "3. (Customer Orientation + Fostering Collaboration) Bagaimana Anda mengomunikasikan kepastian syarat dan estimasi jadwal terbit kepada bagian pemasaran dan kontraktor?"
      ],
      keywords: ["underwriting", "surety", "triase", "prioritas", "lelang", "standar", "checklist", "agunan", "kepatuhan", "sla", "pemasaran", "komunikasi", "kalibrasi"],
      rubric: [
        "Managing Work & Analysis (Triase Berkas Berdasarkan Tenggat Lelang & Risiko)",
        "Quality Orientation & Continuous Improvement (Kalibrasi Standar & Checklist)",
        "Customer Orientation & Fostering Collaboration (Transparansi ke Pemasaran & Mitra)"
      ],
      benchmark: "Kelompokkan berkas dalam 3 prioritas (lelang H+1 lengkap, nilai besar perlu komite, dan kurang dokumen). Buat matriks checklist agunan seragam bersama supervisor dan lakukan kalibrasi singkat 20 menit antar analis agar keputusan konsisten, lalu bagikan daftar syarat baku + status antrean transparan ke tim pemasaran."
    },
    {
      id: "bod5-kl2",
      units: ["Klaim", "Technical Head", "Semua"],
      unit: "Klaim",
      title: "Claims Verification Officer (BOD-5) — Klaim Bencana Massal Wilayah Timur, Dokumen Rusak, & Desakan Pencairan Cepat",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda bertugas sebagai <strong>Claims Officer (BOD-5)</strong>. Pascabanjir besar di sebuah kota, masuk 64 berkas klaim dalam sepekan (3× lipat rata-rata). Sebanyak 18 berkas mengalami kerusakan dokumen fisik asli akibat banjir sehingga tidak memenuhi daftar dokumen standar, namun debitur dan bank mitra mendesak pencairan cepat untuk pemulihan usaha.</p>
      `,
      writtenQuestions: [
        "1. (Customer Orientation + Quality Orientation) Bagaimana Anda menangani 18 berkas dengan dokumen fisik rusak agar tetap berempati membantu nasabah namun tidak melanggar prinsip tata kelola & pencegahan fraud?",
        "2. (Managing Work + Digital Awareness) Bagaimana Anda mengatur alur pemrosesan 46 berkas lengkap vs 18 berkas khusus dengan memanfaatkan verifikasi digital?",
        "3. (Fostering Collaboration + Adaptability) Pihak mana saja yang wajib Anda libatkan untuk persetujuan dokumen pengganti (workaround) dan bagaimana menyusun jadwal tindak lanjutnya?"
      ],
      keywords: ["klaim", "bencana", "empati", "workaround", "eskalasi", "verifikasi", "digital", "fraud", "sla", "prioritas", "bank", "koordinasi", "governance"],
      rubric: [
        "Customer Orientation & Governance (Solusi Dokumen Pengganti yang Patuh)",
        "Managing Work & Digital Awareness (Jalur Cepat 46 Berkas + Verifikasi Digital)",
        "Fostering Collaboration (Eskalasi Persetujuan & Koordinasi Bank Mitra)"
      ],
      benchmark: "Proses jalur cepat 46 berkas lengkap agar mayoritas nasabah segera terbantu. Untuk 18 berkas dokumen rusak, ajukan skema dokumen pengganti sah (surat keterangan resmi/verifikasi foto geotagging + konfirmasi bank mitra) melalui persetujuan tertulis pimpinan & kepatuhan, serta komunikasikan jadwal pencairan secara terbuka."
    },
    {
      id: "bod5-sub2",
      units: ["Subrogasi", "Semua"],
      unit: "Subrogasi",
      title: "Subrogation Officer (BOD-5) — Penagihan Piutang Subrogasi Stagnan 40% & Database Debitur Tidak Terbarui",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus</h4>
        <p>Anda adalah <strong>Subrogation &amp; Recovery Officer (BOD-5)</strong>. Capaian <em>recovery</em> cabang kuartal ini baru 60% dari target. Setelah menelusuri 120 akun debitur menunggak, Anda menemukan 45% nomor kontak/alamat tidak terbarui karena data masih tersimpan di file Excel terpisah antar staf, serta belum ada pengelompokan akun berdasarkan potensi tertagih dan nilai tagihan.</p>
      `,
      writtenQuestions: [
        "1. (Analysis & Judgment + Business Acumen) Bagaimana Anda memetakan dan memprioritaskan 120 akun debitur tersebut untuk mengejar ketertinggalan target 40% secara paling efisien?",
        "2. (Digital Awareness + Continuous Improvement) Perbaikan sistem pencatatan/database terpusat apa yang Anda bangun agar data kontak dan riwayat penagihan selalu akurat dan dapat diakses seluruh tim?",
        "3. (Fostering Collaboration + Customer Orientation) Bagaimana Anda membangun komunikasi persuasif dengan bank penyalur dan debitur kooperatif (mis. skema restrukturisasi pembayaran sesuai aturan)?"
      ],
      keywords: ["subrogasi", "recovery", "pareto", "segmentasi", "database", "excel", "validasi", "bank", "restrukturisasi", "negosiasi", "target", "kolaborasi", "monitoring"],
      rubric: [
        "Analysis & Business Acumen (Prioritas Pareto Akun Nilai Besar & Kooperatif)",
        "Digital Awareness & Continuous Improvement (Konsolidasi Database Terpusat)",
        "Fostering Collaboration & Persuasion (Koordinasi Bank Penyalur & Debitur)"
      ],
      benchmark: "Lakukan klasifikasi Pareto (fokus 20–30% akun bernilai besar dengan potensi bayar tinggi terlebih dahulu) untuk menutup gap 40%. Konsolidasikan seluruh Excel staf ke satu lembar kerja terstandar berstatus pelacakan mingguan, perbarui kontak lewat rekonsiliasi data bank mitra, dan tawarkan opsi cicilan resmi sesuai SOP untuk debitur kooperatif."
    }
  ];

  if (Array.isArray(B5.casestudy)) {
    const csIds = new Set(B5.casestudy.map((c) => c.id));
    extraCases.forEach((c) => {
      if (!csIds.has(c.id)) B5.casestudy.push(c);
    });
  }

  // --------------------------------------------------------------------------
  // 6. SELF-PRESENTATION TOPICS (12 variasi topik presentasi mandiri BOD-5)
  // --------------------------------------------------------------------------
  B5.presentationTopics = [
    {
      id: "pres-1",
      title: "Perkenalan Profesional, Pencapaian Terbesar 3 Tahun Terakhir & Kontribusi Anda untuk Transformasi Unit",
      prompt: "Perkenalkan diri Anda secara singkat, ceritakan 1 pencapaian kerja nyata paling berdampak dalam 3 tahun terakhir (lengkap dengan data/angka), serta bagaimana kekuatan Anda dapat membantu meningkatkan kinerja perusahaan ke depan."
    },
    {
      id: "pres-2",
      title: "Usulan Perbaikan Proses Kerja (Continuous Improvement) Berbasis Digital di Area Tugas Anda",
      prompt: "Paparkan 1 proses kerja rutin di area tugas Anda yang saat ini masih lambat atau rawan kesalahan, rancangan perbaikan berbasis alat digital/otomatisasi sederhana yang Anda usulkan, estimasi manfaat efisiensi, serta rencana implementasi 30 hari."
    },
    {
      id: "pres-3",
      title: "Menangani Lonjakan Beban Kerja & Menjaga SLA Layanan di Tengah Sumber Daya Terbatas",
      prompt: "Bayangkan unit Anda mengalami lonjakan volume tugas 40% tanpa tambahan staf. Presentasikan strategi prioritas, pembagian kerja tim, alat monitoring, dan langkah menjaga mutu output agar error rate tetap di bawah 1%."
    },
    {
      id: "pres-4",
      title: "Strategi Penanganan Komplain Pelanggan / Mitra di Luar Prosedur Standar Secara Solutif & Patuh GCG",
      prompt: "Presentasikan pendekatan Anda saat menghadapi pelanggan/mitra utama yang mengajukan permintaan mendesak di luar SOP standar: bagaimana Anda menunjukkan empati, menyiapkan alternatif aman, melakukan eskalasi, dan memulihkan kepercayaan."
    },
    {
      id: "pres-5",
      title: "Membangun Sinergi Lintas Unit & Merangkul Perbedaan Latar Belakang Tim untuk Target Bersama",
      prompt: "Sampaikan strategi Anda dalam menyatukan rekan lintas unit atau lintas generasi yang memiliki prioritas dan gaya kerja berbeda agar kolaborasi berjalan efektif dan target proyek bersama tuntas tepat waktu."
    },
    {
      id: "pres-6",
      title: "Menghadapi Perubahan Sistem / Kebijakan Mendadak dengan Pola Pikir Adaptif (Agile Adaptation)",
      prompt: "Ceritakan atau simulasikan langkah Anda memimpin diri dan membantu rekan tim beradaptasi ketika perusahaan meluncurkan kebijakan/aplikasi baru secara mendadak sementara target harian tetap berjalan."
    },
    {
      id: "pres-7",
      title: "Analisis Akar Masalah Operasional & Pengambilan Keputusan Berbasis Data",
      prompt: "Paparkan kerangka kerja yang Anda gunakan saat menghadapi permasalahan operasional yang penyebabnya belum jelas: data apa yang dikumpulkan, metode analisis akar masalah, pertimbangan risiko, hingga evaluasi hasil keputusan."
    },
    {
      id: "pres-8",
      title: "Inisiatif Efisiensi Biaya & Peningkatan Produktivitas Area Kerja (Business Acumen)",
      prompt: "Presentasikan sebuah usulan efisiensi biaya atau peningkatan produktivitas di lingkungan kerja Anda: identifikasi pemborosan, pertimbangan biaya vs manfaat (cost-benefit), serta dampak terukur bagi profitabilitas atau layanan."
    },
    {
      id: "pres-9",
      title: "Menjaga Standar Kualitas Mutu (Zero Error) & Mencegah Kesalahan Berulang di Tim",
      prompt: "Jelaskan bagaimana Anda menindaklanjuti temuan kesalahan kerja yang tidak sesuai standar: tindakan korektif segera, penelusuran akar penyebab, serta mekanisme preventif (checklist/template/sharing) agar tidak terulang."
    },
    {
      id: "pres-10",
      title: "Pemanfaatan Data & Dashboard Sederhana untuk Pengambilan Keputusan Harian",
      prompt: "Sampaikan bagaimana pegawai level Officer/Staff dapat memanfaatkan spreadsheet otomatisasi atau dashboard sederhana untuk memantau SLA, tren kesalahan, dan kapasitas kerja tim secara real-time."
    },
    {
      id: "pres-11",
      title: "Menyeimbangkan Target Pertumbuhan Bisnis dan Pengendalian Risiko Operasional",
      prompt: "Paparkan pandangan dan langkah konkret Anda agar kecepatan pelayanan bisnis/mitra tetap kompetitif tanpa mengendurkan prinsip kehati-hatian, verifikasi data, dan kepatuhan regulasi."
    },
    {
      id: "pres-12",
      title: "Rencana Pengembangan Diri 1 Tahun ke Depan Selaras 10 Kompetensi IFG BOD-5",
      prompt: "Identifikasi 2 kekuatan utama dan 2 area pengembangan diri Anda dari 10 kompetensi BOD-5, lalu presentasikan rencana belajar konkret, target praktik kerja, dan indikator keberhasilan Anda dalam 12 bulan."
    }
  ];
})();
