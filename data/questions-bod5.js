window.DATA_BOD5 = {
  gradeId: "BOD-5",
  title: "BOD – 5 (Job Grade 8–11)",
  headcount: 253,
  roleLabel: "Senior Staff, Staff, dan Junior Staff",
  successProfile: [
    "Digital Awareness",
    "Business Acumen",
    "Customer Orientation",
    "Fostering Collaboration",
    "Analysis & Judgment",
    "Managing Work",
    "Continuous Improvement",
    "Adaptability",
    "Valuing Differences",
    "Quality Orientation"
  ],
  methods: [
    { id: "cap", name: "1. Portofolio Pencapaian Karier (PPK — STAR)", desc: "Menggali pengalaman kerja dan pencapaian peserta berdasarkan pengalaman nyata." },
    { id: "cognitive", name: "2. Tes Penalaran Kognitif (SIMETA-Kog)", desc: "Mengukur kemampuan berpikir logis, analitis, dan pemecahan masalah." },
    { id: "personality", name: "3. Tes Kepribadian 5-Dimensi (SIMETA-5P)", desc: "Mengidentifikasi karakteristik dan kecenderungan perilaku peserta (5 Dimensi OCEAN)." },
    { id: "move", name: "4. Tes Motivasi & Nilai Kerja (SIMETA-MV)", desc: "Mengidentifikasi faktor motivasi dan nilai-nilai yang mendorong peserta dalam bekerja." },
    { id: "casestudy", name: "5. Case Study", desc: "Mengukur kemampuan analisis, pemecahan masalah, dan penyusunan solusi tertulis." },
    { id: "presentation", name: "6. Self-Presentation", desc: "Mengukur kemampuan komunikasi dan penyampaian ide melalui rekaman presentasi mandiri." }
  ],
  casestudy: [
    {
      id: "bod5-gen1",
      units: ["Umum (Perusahaan Simulasi)", "Semua"],
      unit: "Umum (Perusahaan Simulasi)",
      title: "Officer Operasional Layanan — PT Nusantara Logistik Digital: Backlog Pesanan, Error Input Manual, & Komplain Mitra",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus (Perusahaan Fiktif)</h4>
        <p>Anda menjabat sebagai <strong>Operations &amp; Service Officer (BOD-5)</strong> di <strong>PT Nusantara Logistik Digital</strong>. Minggu ini perusahaan baru saja memigrasikan sistem pencatatan pesanan ke aplikasi web baru, namun terjadi lonjakan 240 pesanan korporat (SLA 2 hari kerja): <strong>165 pesanan datanya lengkap</strong>, sedangkan <strong>75 pesanan tidak lengkap/duplikat</strong> akibat mitra masih mengirim format Excel lama.</p>
        <p>Di tim Anda terdapat 3 staf dengan latar belakang berbeda (1 staf senior yang terbiasa cara manual dan skeptis terhadap aplikasi baru, 1 staf junior yang sangat mahir digital namun kurang teliti, serta 1 staf lapangan). Tingkat kesalahan input (<em>error rate</em>) naik menjadi 9% (standar kualitas &lt; 1%) dan biaya lembur melonjak 28%, sementara 2 klien utama sudah mengirim komplain keterlambatan.</p>
      `,
      writtenQuestions: [
        "1. (Analysis & Judgment + Managing Work + Business Acumen) Bagaimana Anda menganalisis akar masalah, membagi prioritas 165 pesanan lengkap vs 75 pesanan tidak lengkap, serta menekan biaya lembur 28%?",
        "2. (Customer Orientation + Quality Orientation) Langkah konkret apa yang Anda ambil untuk menangani komplain 2 klien utama dan menurunkan error rate dari 9% ke < 1%?",
        "3. (Digital Awareness + Continuous Improvement + Fostering Collaboration + Valuing Differences + Adaptability) Bagaimana Anda menyatukan gaya kerja 3 staf yang berbeda agar adaptif terhadap aplikasi baru dan mencegah masalah berulang?"
      ],
      keywords: ["prioritas", "sla", "triase", "klien", "komplain", "error", "standar", "kualitas", "checklist", "digital", "otomatisasi", "efisiensi", "lembur", "kolaborasi", "senior", "junior", "adaptasi", "perbaikan"],
      rubric: [
        "Analysis & Judgment + Managing Work (Triase & Prioritas SLA)",
        "Business Acumen & Quality Orientation (Efisiensi Biaya & Error < 1%)",
        "Customer Orientation (Penanganan Komplain & Nilai Tambah Klien)",
        "Digital Awareness & Continuous Improvement (Optimalisasi Sistem Baru)",
        "Fostering Collaboration, Valuing Differences & Adaptability (Sinergi Tim Beragam)"
      ],
      benchmark: "Prioritaskan 165 pesanan lengkap agar SLA 2 hari terjaga, sambil mengirim notifikasi standar format ke mitra untuk 75 pesanan tidak lengkap (Managing Work & Customer Orientation). Pasangkan staf senior yang teliti dengan staf junior yang mahir digital untuk saling mendampingi (Valuing Differences & Fostering Collaboration), terapkan template validasi otomatis + double-check (Digital Awareness, Continuous Improvement & Quality Orientation) untuk menekan error < 1% dan memangkas lembur 28% (Business Acumen)."
    },
    {
      id: "bod5-gen2",
      units: ["Umum (Perusahaan Simulasi)", "Semua"],
      unit: "Umum (Perusahaan Simulasi)",
      title: "Senior Business Analyst — PT Terra Retail Indonesia: Penurunan Efisiensi Cabang & Perubahan Kebijakan Mendadak",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Peran &amp; Latar Belakang Kasus (Perusahaan Fiktif)</h4>
        <p>Anda menjabat sebagai <strong>Senior Analyst (BOD-5)</strong> di <strong>PT Terra Retail Indonesia</strong>. Manajemen tiba-tiba mempercepat peluncuran program layanan <em>Same-Day Delivery</em> dari bulan depan menjadi minggu depan karena pergerakan kompetitor. Dari data 6 gerai, ditemukan: biaya operasional naik 15% akibat stok tidak akurat (selisih pencatatan 6%), tingkat kepuasan pelanggan turun dari 92% ke 81%, dan tim gudang merasa tidak dilibatkan oleh tim pemasaran.</p>
      `,
      writtenQuestions: [
        "1. (Analysis & Judgment + Business Acumen) Berdasarkan data di atas, apa akar masalah utama dan bagaimana prioritas efisiensi biaya 15% sebelum peluncuran minggu depan?",
        "2. (Adaptability + Managing Work + Quality Orientation) Bagaimana rencana kerja 7 hari Anda menghadapi percepatan jadwal mendadak tanpa mengorbankan akurasi stok?",
        "3. (Fostering Collaboration + Valuing Differences + Customer Orientation + Digital Awareness + Continuous Improvement) Bagaimana Anda menjembatani tim gudang dan tim pemasaran serta memanfaatkan alat digital untuk menaikkan kepuasan pelanggan kembali ke > 90%?"
      ],
      keywords: ["akar masalah", "efisiensi", "biaya", "stok", "akurasi", "adaptasi", "timeline", "kolaborasi", "gudang", "pemasaran", "pelanggan", "kepuasan", "digital", "dashboard", "perbaikan", "standar"],
      rubric: [
        "Analysis & Judgment & Business Acumen (Analisis Data & Efisiensi 15%)",
        "Adaptability & Managing Work (Rencana Kerja Cepat 7 Hari)",
        "Quality Orientation (Akurasi Stok & Standar Layanan)",
        "Fostering Collaboration & Valuing Differences (Sinergi Gudang–Pemasaran)",
        "Customer Orientation, Digital Awareness & Continuous Improvement"
      ],
      benchmark: "Lakukan audit cepat stok berbasis dashboard real-time di 6 gerai (Digital Awareness & Quality Orientation) untuk memangkas selisih 6% dan kebocoran biaya 15% (Business Acumen). Gelar sinkronisasi lintas fungsi gudang & pemasaran dengan menghargai masukan operasional lapangan (Fostering Collaboration & Valuing Differences), susun checklist peluncuran 7 hari yang realistis (Adaptability & Managing Work), serta aktifkan notifikasi status pesanan transparan untuk memulihkan kepuasan pelanggan > 90% (Customer Orientation & Continuous Improvement)."
    },
    {
      id: "bod5-uw1",
      units: ["Underwriting", "Technical Head", "Manajemen Risiko"],
      unit: "Underwriting",
      title: "Verifikasi Kelayakan Dokumen Menjelang Batas SLA & Kontrol Kualitas Data",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Latar Belakang Kasus</h4>
        <p>Anda adalah Officer Underwriting (BOD-5). Hari ini masuk 45 berkas permohonan penjaminan dengan SLA maksimal 2 hari kerja: 35 berkas lengkap &amp; valid, sedangkan 10 berkas laporan keuangannya belum <em>update</em> dan 2 di antaranya memiliki catatan tunggakan lama.</p>
      `,
      writtenQuestions: [
        "1. Bagaimana Anda memprioritaskan 45 berkas tersebut dan menangani 10 berkas yang tidak lengkap / punya catatan tunggakan?",
        "2. Perbaikan proses digital dan checklist kontrol kualitas apa yang Anda usulkan bersama tim pemasaran agar berkas masuk selalu lengkap?"
      ],
      keywords: ["prioritas", "sla", "lengkap", "pending", "laporan keuangan", "tunggakan", "checklist", "digital", "kolaborasi", "kualitas"],
      rubric: ["Analysis & Judgment", "Managing Work & Quality Orientation", "Digital Awareness & Continuous Improvement", "Fostering Collaboration & Customer Orientation"],
      benchmark: "Segera proses 35 berkas lengkap agar SLA 2 hari terpenuhi; tahan 10 berkas tidak lengkap dengan notifikasi kekurangan dokumen dan blokir 2 berkas yang masih punya tunggakan; serta terapkan checklist digital pra-kirim bersama tim pemasaran."
    },
    {
      id: "bod5-kl1",
      units: ["Klaim", "Technical Head"],
      unit: "Klaim",
      title: "Penanganan Backlog 240 Berkas Klaim & Koordinasi Dokumen Tidak Lengkap",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Latar Belakang Kasus</h4>
        <p>Di unit Klaim Cabang terdapat 240 berkas masuk bulan ini (SLA 10 hari kerja): 165 berkas lengkap, dan 75 berkas kurang dokumen pendukung. Ada 3 analis dengan waktu verifikasi rata-rata 25 menit/berkas.</p>
      `,
      writtenQuestions: [
        "1. Hitung kebutuhan waktu verifikasi 165 berkas lengkap oleh 3 analis dan atur pembagian kerjanya.",
        "2. Bagaimana penanganan 75 berkas tidak lengkap secara transparan bersama mitra sesuai SLA?"
      ],
      keywords: ["prioritas", "sla", "triase", "lengkap", "stop-clock", "pending", "mitra", "kapasitas", "verifikasi", "kualitas"],
      rubric: ["Analysis & Judgment & Managing Work", "Quality Orientation", "Customer Orientation & Fostering Collaboration", "Continuous Improvement"],
      benchmark: "165 berkas x 25 menit = 4.125 menit (68,75 jam total atau ~23 jam/analis, selesai dalam ~3–4 hari kerja). Prioritaskan 165 berkas lengkap, dan terbitkan konfirmasi kekurangan dokumen (stop-clock SLA) untuk 75 berkas disertai panduan kelengkapan digital."
    },
    {
      id: "bod5-sub1",
      units: ["Subrogasi", "Keuangan"],
      unit: "Subrogasi / Keuangan",
      title: "Rekonsiliasi Selisih Data Setoran Rp 185 Juta & Prioritas Penagihan",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Latar Belakang Kasus</h4>
        <p>Saat rekonsiliasi bulanan dengan Mitra Z, ditemukan 14 rekening yang sudah menyetor sebesar Rp 185 Juta namun belum tercatat di sistem kita, serta 40 akun menunggak di atas 12 bulan dengan total nilai Rp 1,4 Miliar.</p>
      `,
      writtenQuestions: [
        "1. Bagaimana langkah verifikasi dan rekonsiliasi Anda atas selisih Rp 185 Juta tersebut?",
        "2. Bagaimana Anda menyusun prioritas penagihan 40 akun menunggak serta perbaikan sistem pencatatannya?"
      ],
      keywords: ["rekonsiliasi", "rekening koran", "berita acara", "pareto", "prioritas", "cut-off", "monitoring", "digital", "efisiensi", "kualitas"],
      rubric: ["Quality Orientation & Analysis & Judgment", "Business Acumen & Managing Work", "Digital Awareness & Continuous Improvement", "Fostering Collaboration"],
      benchmark: "Cocokkan mutasi rekening koran & bukti setor lalu buat Berita Acara Rekonsiliasi dan jadwal cut-off mingguan otomatis; urutkan 40 akun berdasarkan nilai terbesar (Pareto) untuk penagihan intensif guna memaksimalkan pemulihan kas."
    },
    {
      id: "bod5-bm1",
      units: ["Branch Manager", "Bisnis & Pemasaran"],
      unit: "Bisnis & Pemasaran / Branch Manager",
      title: "Peningkatan Konversi Layanan & Optimalisasi Kemitraan",
      prepSec: 600,
      presentSec: 240,
      brief: `
        <h4>Latar Belakang Kasus</h4>
        <p>Dari 1.200 klien potensial di wilayah Anda, baru <strong>12%</strong> yang memanfaatkan layanan perlindungan lanjutan. Padahal dalam setahun terakhir banyak klien mengalami gangguan operasional yang berdampak pada kelancaran usaha mereka.</p>
      `,
      writtenQuestions: [
        "1. Jelaskan akar masalah rendahnya konversi tersebut berdasarkan kebutuhan klien.",
        "2. Rancang langkah konkret berbasis digital bersama tim mitra dengan target realistis 6 bulan ke depan."
      ],
      keywords: ["edukasi", "bundling", "mitra", "risiko", "simulasi", "target", "monitoring", "digital", "kolaborasi", "pelanggan"],
      rubric: ["Business Acumen & Analysis & Judgment", "Customer Orientation", "Digital Awareness & Continuous Improvement", "Fostering Collaboration & Managing Work"],
      benchmark: "Edukasi klien dengan simulasi manfaat yang mudah dipahami, bekali tim mitra dengan kalkulator digital 1 halaman, serta prioritaskan klaster berisiko tinggi dengan target bertahap dari 12% ke 30% dalam 6 bulan."
    }
  ],
  cap: [
    {
      id: "bod5-cap1",
      no: 1,
      competency: "Digital Awareness (Digital Savvy)",
      prompt: "Ceritakan pengalaman ketika Anda menemukan atau mempelajari teknologi maupun perangkat digital baru yang dapat membantu meningkatkan efektivitas pekerjaan Anda. Apa yang melatarbelakangi Anda mempelajarinya, bagaimana Anda memahami dan mencoba menerapkannya, serta apa hasil yang diperoleh dari penerapan tersebut?",
      bullets: [
        "Latar belakang / tantangan kerja yang mendorong Anda mempelajari teknologi atau perangkat digital baru tersebut",
        "Cara Anda mempelajari fitur utamanya (eksplorasi mandiri, pelatihan, uji coba kasus nyata) dan mengatasi kendala",
        "Penerapan konkret pada alur kerja (workflow) harian Anda beserta rekan/tim terkait",
        "Hasil terukur yang diperoleh (efisiensi waktu, penurunan human error, peningkatan kualitas output atau kolaborasi)"
      ],
      indicators: [
        "Inisiatif mengidentifikasi kebutuhan efisiensi dan mempelajari teknologi/perangkat digital baru (Digital Awareness)",
        "Proses belajar dan uji coba bertahap secara terstruktur pada kasus pekerjaan nyata ('Saya...')",
        "Integrasi perangkat digital ke dalam workflow harian dan penyesuaian kendala lapangan",
        "Dampak terukur pada kecepatan kerja, akurasi output, atau kelancaran kolaborasi"
      ]
    },
    {
      id: "bod5-cap2",
      no: 2,
      competency: "Business Acumen (Business Awareness)",
      prompt: "Ceritakan inisiatif atau keputusan bisnis yang pernah Anda lakukan untuk meningkatkan keuntungan atau kinerja area kerja Anda. Bagaimana Anda mengidentifikasi peluang tersebut, mempertimbangkan sumber daya dan biaya yang dibutuhkan, serta memastikan inisiatif tersebut memberikan kontribusi positif bagi organisasi?",
      bullets: [
        "Cara Anda mengidentifikasi peluang peningkatan kinerja, efisiensi, atau keuntungan dari evaluasi alur kerja",
        "Pertimbangan analisis biaya-manfaat (cost-benefit), optimalisasi sumber daya yang ada, waktu, dan anggaran",
        "Langkah eksekusi inisiatif serta koordinasi dengan atasan atau pihak terkait",
        "Kontribusi positif yang nyata dan terukur bagi produktivitas, pengendalian biaya, atau kualitas layanan organisasi"
      ],
      indicators: [
        "Kepekaan membaca peluang efisiensi, bottleneck operasional, atau peningkatan kinerja bisnis (Business Acumen)",
        "Analisis biaya-manfaat (cost-benefit) dan pemanfaatan sumber daya secara cermat sebelum mengambil keputusan",
        "Tindakan konkret pribadi ('Saya...') dalam mengeksekusi dan mengawal inisiatif bisnis",
        "Kontribusi terukur terhadap produktivitas, penghematan biaya/waktu, atau kinerja unit/organisasi"
      ]
    },
    {
      id: "bod5-cap3",
      no: 3,
      competency: "Customer Orientation",
      prompt: "Ceritakan pengalaman ketika kebutuhan pelanggan tidak dapat dipenuhi melalui prosedur atau layanan yang tersedia. Bagaimana Anda menentukan pendekatan untuk mengakomodasi kebutuhan tersebut dengan tetap mempertimbangkan kepentingan organisasi?",
      bullets: [
        "Situasi permintaan/kendala pelanggan (eksternal maupun internal) yang berada di luar prosedur atau layanan standar",
        "Cara Anda menggali inti kebutuhan pelanggan dan merumuskan alternatif solusi (workaround) yang paling tepat",
        "Langkah koordinasi/eskalasi dengan atasan atau unit terkait agar tetap patuh pada tata kelola (governance) dan regulasi",
        "Cara berkomunikasi transparan kepada pelanggan serta hasil akhir terhadap kepuasan pelanggan dan keamanan organisasi"
      ],
      indicators: [
        "Empati dan ketepatan memahami akar kebutuhan pelanggan di luar prosedur rutin (Customer Orientation)",
        "Kreativitas mencari opsi alternatif/solusi pengganti tanpa melanggar prinsip kepatuhan & governance",
        "Koordinasi dan eskalasi persetujuan internal untuk melindungi kepentingan dan risiko organisasi",
        "Komunikasi transparan yang menghasilkan kepuasan/kepercayaan pelanggan sekaligus keamanan organisasi"
      ]
    },
    {
      id: "bod5-cap4",
      no: 4,
      competency: "Fostering Collaboration (Building Partnerships)",
      prompt: "Bagaimana Anda membangun kerja sama dengan rekan kerja atau pihak lain yang memiliki kepentingan dan prioritas berbeda untuk mencapai target bersama? Apa kontribusi Anda dalam memastikan kolaborasi berjalan efektif?",
      bullets: [
        "Konteks perbedaan kepentingan, target, atau prioritas antara Anda dengan rekan kerja/unit/pihak lain",
        "Cara Anda membuka komunikasi dua arah untuk memahami sudut pandang mereka dan menemukan titik temu (common ground)",
        "Kontribusi nyata Anda menyusun prioritas bersama, pembagian peran, jadwal (timeline), serta pemantauan progres",
        "Hasil kerja sama terhadap pencapaian target bersama dan hubungan kerja jangka panjang"
      ],
      indicators: [
        "Kemampuan membuka dialog konstruktif dan memahami perspektif pihak lain yang berbeda prioritas",
        "Menyelaraskan kepentingan berbeda ke dalam tujuan bersama (common ground & win-win solution)",
        "Kontribusi aktif pribadi ('Saya...') dalam mengatur koordinasi, pembagian peran, dan mengantisipasi hambatan",
        "Target bersama tercapai tepat waktu dengan sinergi dan hubungan kerja yang semakin solid"
      ]
    },
    {
      id: "bod5-cap5",
      no: 5,
      competency: "Analysis & Judgment",
      prompt: "Ceritakan pengalaman ketika Anda harus mengambil keputusan untuk menyelesaikan suatu permasalahan yang penyebabnya belum jelas. Informasi apa saja yang Anda pertimbangkan, bagaimana Anda menganalisis permasalahan tersebut, dan apa dasar Anda dalam menentukan keputusan?",
      bullets: [
        "Situasi masalah operasional/pekerjaan yang gejalanya muncul namun akar penyebabnya belum pasti",
        "Informasi yang Anda kumpulkan (data historis/tren, observasi lapangan, laporan pihak terdampak, pemetaan workflow)",
        "Metode analisis untuk mengurai akar masalah (mis. 5 Whys, analisis sebab-akibat) tanpa asumsi dini",
        "Dasar pertimbangan keputusan (mitigasi risiko, prioritas, efisiensi, validasi atasan) dan dampak penyelesaiannya"
      ],
      indicators: [
        "Pengumpulan data, fakta historis, dan observasi lapangan secara objektif sebelum menyimpulkan (Analysis)",
        "Pendekatan analitis sistematis untuk menemukan akar penyebab masalah (bukan sekadar gejala permukaan)",
        "Pertimbangan risiko, skala prioritas, batas kewenangan, dan validasi dalam menetapkan keputusan (Judgment)",
        "Keputusan efektif meredam masalah dengan dampak penyelesaian yang jelas dan terukur"
      ]
    },
    {
      id: "bod5-cap6",
      no: 6,
      competency: "Managing Work",
      prompt: "Ketika sumber daya yang tersedia terbatas sementara target pekerjaan tetap harus dicapai, bagaimana Anda mengatur pembagian waktu, tenaga, dan sumber daya lainnya agar pekerjaan dapat diselesaikan secara efektif?",
      bullets: [
        "Kondisi keterbatasan sumber daya (waktu, tenaga, personel, atau anggaran) dibanding target yang harus dicapai",
        "Cara Anda memetakan dan menyusun skala prioritas tugas (mis. urgensi vs dampak/Eisenhower Matrix)",
        "Langkah taktis mengatur waktu, mengoptimalkan alat bantu/templat, serta koordinasi pembagian beban kerja (cross-support)",
        "Hasil akhir terhadap ketepatan waktu (deadline/SLA), efisiensi kerja, dan terjaganya mutu output"
      ],
      indicators: [
        "Penetapan skala prioritas kerja yang jelas berdasarkan tingkat urgensi dan dampak target (Managing Work)",
        "Pengaturan alokasi waktu, energi, serta pemanfaatan alat bantu/templat untuk mencegah bottleneck",
        "Koordinasi transparan dengan rekan/atasan terkait batasan kapasitas dan dukungan silang (cross-support)",
        "Target tercapai tepat waktu sesuai tenggat tanpa mengorbankan kualitas maupun memicu burnout"
      ]
    },
    {
      id: "bod5-cap7",
      no: 7,
      competency: "Continuous Improvement",
      prompt: "Apa perbaikan proses kerja yang pernah Anda inisiasi untuk meningkatkan efektivitas atau efisiensi pekerjaan? Bagaimana Anda mengidentifikasi kebutuhan perbaikan, menerapkan solusi, dan mengevaluasi hasilnya?",
      bullets: [
        "Proses kerja lama yang lambat, repetitif, rawan human error, atau menimbulkan bottleneck",
        "Cara Anda mengidentifikasi kebutuhan perbaikan dan merancang solusi (penyederhanaan alur, templat standar, atau otomatisasi)",
        "Langkah penerapan solusi beserta sosialisasi/koordinasi dengan rekan kerja atau unit terkait",
        "Cara Anda mengevaluasi hasil perbaikan secara berkala beserta dampak terukurnya (waktu, akurasi, kelancaran proses)"
      ],
      indicators: [
        "Kepekaan mengidentifikasi inefisiensi, pekerjaan berulang, atau titik hambatan proses lama (Continuous Improvement)",
        "Inisiatif pribadi ('Saya...') merancang simplifikasi alur kerja, standardisasi templat, atau alat bantu baru",
        "Implementasi nyata disertai komunikasi/sosialisasi agar perubahan berjalan lancar di tim",
        "Evaluasi hasil secara berkala yang membuktikan peningkatan kecepatan, akurasi, atau konsistensi operasional"
      ]
    },
    {
      id: "bod5-cap8",
      no: 8,
      competency: "Adaptability",
      prompt: "Ketika terjadi perubahan sistem, kebijakan, atau proses kerja yang berdampak pada tanggung jawab Anda, bagaimana Anda menyesuaikan pendekatan kerja agar tetap dapat mencapai target?",
      bullets: [
        "Perubahan sistem, kebijakan, atau prosedur kerja mendadak yang berdampak langsung pada tugas Anda",
        "Cara Anda memahami tujuan perubahan dan memetakan aspek pekerjaan yang perlu disesuaikan",
        "Penyesuaian strategi kerja (re-prioritas jadwal, mempelajari panduan/modul baru, koordinasi proaktif untuk klarifikasi)",
        "Hasil adaptasi terhadap kelancaran transisi dan konsistensi pencapaian target sesuai tenggat waktu"
      ],
      indicators: [
        "Sikap terbuka, tenang, dan objektif saat menganalisis perubahan sistem/kebijakan (Adaptability)",
        "Kecepatan mempelajari prosedur/perangkat baru untuk menekan masa transisi (learning curve)",
        "Penyesuaian prioritas kerja dan koordinasi proaktif untuk mengklarifikasi hal yang belum jelas",
        "Target pekerjaan tetap tercapai konsisten tepat waktu selama dan sesudah masa perubahan"
      ]
    },
    {
      id: "bod5-cap9",
      no: 9,
      competency: "Valuing Differences",
      prompt: "Ceritakan situasi ketika Anda bekerja dengan individu yang memiliki latar belakang, pengalaman, atau keahlian berbeda. Bagaimana Anda memanfaatkan keunikan masing-masing individu untuk mendukung pencapaian tujuan bersama?",
      bullets: [
        "Konteks kerja sama dengan rekan/tim yang beragam latar belakang, generasi, pengalaman, atau keahlian",
        "Cara Anda mengenali, menghargai, dan membuka ruang dialog agar setiap sudut pandang dihormati",
        "Strategi memadukan keunikan tiap individu (pembagian peran sesuai kekuatan, diskusi konstruktif, saling melengkapi)",
        "Dampak sinergi keberagaman tersebut terhadap kualitas solusi, efisiensi, dan iklim kerja tim"
      ],
      indicators: [
        "Menghargai perbedaan latar belakang, pengalaman, gaya kerja, dan keahlian rekan tim (Valuing Differences)",
        "Membangun komunikasi terbuka dan ruang aman agar seluruh anggota bebas berkontribusi gagasan",
        "Memanfaatkan kekuatan unik masing-masing individu secara tepat dalam pembagian peran & solusi bersama",
        "Menghasilkan solusi lebih komprehensif sekaligus memperkuat iklim kerja yang inklusif dan solid"
      ]
    },
    {
      id: "bod5-cap10",
      no: 10,
      competency: "Quality Orientation (Work Standards)",
      prompt: "Ketika menemukan kesalahan atau hasil pekerjaan yang tidak sesuai dengan standar yang ditetapkan, bagaimana Anda menindaklanjuti kondisi tersebut dan memastikan kesalahan serupa tidak terulang?",
      bullets: [
        "Temuan kesalahan atau ketidaksesuaian standar mutu yang Anda hadapi pada hasil pekerjaan",
        "Langkah pemeriksaan objektif, koreksi langsung (rework), serta penelusuran akar penyebab kesalahan (root cause)",
        "Tindakan pencegahan jangka panjang (pembuatan checklist, pembaruan templat/panduan, berbagi evaluasi ke tim)",
        "Hasil tindak lanjut terhadap pemulihan akurasi/kualitas output dan pencegahan kesalahan berulang"
      ],
      indicators: [
        "Ketelitian dan objektivitas mendeteksi ketidaksesuaian terhadap standar kualitas (Quality Orientation)",
        "Tindakan korektif segera (rework) disertai analisis akar penyebab kesalahan, bukan sekadar tambal sulam",
        "Langkah preventif konkret (checklist, pembaruan templat/SOP, sharing pembelajaran tim) agar tidak terulang",
        "Output kembali memenuhi standar mutu tinggi dan tingkat kesalahan serupa menurun/nol pada periode berikutnya"
      ]
    }
  ],
  psychometric: [
    {
      aspect: "Business Acumen & Numerik Efisiensi",
      id: "psy-1",
      question: "Sebuah unit menghabiskan biaya operasional Rp 80.000.000/bulan. Setelah menerapkan sistem otomatis, biaya turun 15% namun ada biaya langganan software Rp 2.500.000/bulan. Berapa penghematan bersih per bulan?",
      options: ["Rp 9.500.000", "Rp 12.000.000", "Rp 14.500.000", "Rp 8.000.000"],
      answer: 0,
      explanation: "Penurunan 15% × Rp 80 Juta = Rp 12.000.000. Dikurangi biaya software Rp 2.500.000 = penghematan bersih Rp 9.500.000/bulan."
    },
    {
      aspect: "Analysis & Judgment (Numerik Kapasitas)",
      id: "psy-2",
      question: "Sebuah tim berisi 3 analis memproses 180 dokumen dengan rata-rata 20 menit/dokumen. Jika waktu kerja efektif 6 jam/hari per analis, berapa hari kerja yang dibutuhkan untuk menyelesaikan seluruh dokumen?",
      options: ["3,33 hari (4 hari kerja)", "2 hari kerja", "5 hari kerja", "6 hari kerja"],
      answer: 0,
      explanation: "Total waktu = 180 × 20 = 3.600 menit (60 jam). Kapasitas tim/hari = 3 × 6 = 18 jam/hari. Waktu = 60 / 18 = 3,33 hari kerja."
    },
    {
      aspect: "Quality Orientation (Ketelitian Data)",
      id: "psy-3",
      question: "Manakah data yang 100% IDENTIK dengan referensi: `INV-NLD-2026-08914 | PT Karya Mandiri | Rp 450.000.000`?",
      options: [
        "INV-NLD-2026-08914 | PT Karya Mandiri | Rp 450.000.000",
        "INV-NLD-2026-08941 | PT Karya Mandiri | Rp 450.000.000",
        "INV-NLD-2026-08914 | PT Karya Mandri | Rp 450.000.000",
        "INV-NLD-2026-08914 | PT Karya Mandiri | Rp 45.000.000"
      ],
      answer: 0,
      explanation: "Quality Orientation menuntut ketelitian penuh: hanya opsi pertama yang identik pada nomor dokumen, nama perusahaan, dan nominal."
    },
    {
      aspect: "Quality Orientation (Ketelitian Rekening)",
      id: "psy-4",
      question: "Manakah nomor rekening yang SAMA PERSIS dengan referensi: `BANK-M 0845-9910-2231 a.n. Nusantara Logistik`?",
      options: [
        "BANK-M 0845-9910-2231 a.n. Nusantara Logistik",
        "BANK-M 0845-9910-2321 a.n. Nusantara Logistik",
        "BANK-M 0845-9901-2231 a.n. Nusantara Logistik",
        "BANK-N 0845-9910-2231 a.n. Nusantara Logistik"
      ],
      answer: 0,
      explanation: "Perhatikan urutan angka 9910-2231 serta kode bank BANK-M yang persis sesuai referensi."
    },
    {
      aspect: "Analysis & Judgment (Logika Pola)",
      id: "psy-5",
      question: "Deret angka: 4, 9, 19, 39, 79, ... Angka selanjutnya adalah?",
      options: ["159", "149", "169", "139"],
      answer: 0,
      explanation: "Pola: (angka × 2) + 1 → (79 × 2) + 1 = 159."
    },
    {
      aspect: "Analysis & Judgment (Logika Deduktif)",
      id: "psy-6",
      question: "Semua pengadaan di atas Rp 200 Juta wajib melalui evaluasi komite. Proyek A bernilai Rp 180 Juta dan Proyek B bernilai Rp 250 Juta. Kesimpulan yang pasti benar:",
      options: [
        "Proyek B wajib melalui evaluasi komite sesuai ketentuan batas > Rp 200 Juta.",
        "Baik Proyek A maupun Proyek B wajib melalui evaluasi komite.",
        "Proyek A tidak boleh dikerjakan tanpa evaluasi komite.",
        "Hanya proyek di bawah Rp 200 Juta yang wajib evaluasi komite."
      ],
      answer: 0,
      explanation: "Proyek B (Rp 250 Juta > Rp 200 Juta) memenuhi syarat wajib evaluasi komite."
    },
    {
      aspect: "Managing Work (Manajemen Waktu & Prioritas)",
      id: "psy-7",
      question: "Waktu kerja efektif 420 menit. Anda memverifikasi 12 berkas (@20 menit) dan membuat 1 laporan evaluasi (90 menit). Berapa menit tersisa untuk rapat koordinasi?",
      options: ["90 menit", "60 menit", "120 menit", "75 menit"],
      answer: 0,
      explanation: "Terpakai = (12 × 20) + 90 = 330 menit. Sisa waktu = 420 - 330 = 90 menit."
    },
    {
      aspect: "Digital Awareness & Continuous Improvement",
      id: "psy-8",
      question: "Proses rekap laporan mingguan di unit Anda masih memakan waktu 6 jam secara manual dan sering salah hitung. Anda melihat fitur otomatisasi di aplikasi perusahaan yang belum dipakai tim. Sikap terbaik Anda?",
      options: [
        "Mencoba menyusun template otomatisasi di aplikasi tersebut, mengujinya agar akurat, lalu membagikannya ke tim untuk memangkas waktu kerja.",
        "Tetap memakai cara manual agar tidak perlu repot mengubah kebiasaan tim.",
        "Menunggu sampai divisi IT membuatkan sistem baru meski belum ada jadwalnya.",
        "Memakai fitur baru hanya untuk pekerjaan pribadi tanpa memberi tahu rekan lain."
      ],
      answer: 0,
      explanation: "Menggabungkan Digital Awareness dan Continuous Improvement: proaktif memanfaatkan teknologi digital untuk meningkatkan efektivitas kerja bersama."
    },
    {
      aspect: "Fostering Collaboration & Valuing Differences",
      id: "psy-9",
      question: "Dalam rapat proyek lintas unit, seorang rekan dari divisi lain yang jauh lebih junior mengusulkan pendekatan berbeda dari kebiasaan lama tim Anda. Bagaimana respon terbaik Anda?",
      options: [
        "Mendengarkan perspektifnya secara terbuka, menggali kelebihan usulannya, dan memadukannya dengan pengalaman tim untuk solusi terbaik.",
        "Langsung menolak karena merasa pengalaman tim lama jauh lebih teruji.",
        "Mengabaikan usulannya agar rapat cepat selesai.",
        "Meminta rekan tersebut mengerjakan sendiri idenya di luar koordinasi tim."
      ],
      answer: 0,
      explanation: "Valuing Differences & Fostering Collaboration ditunjukkan dengan menghargai keragaman perspektif/latar belakang dan merangkulnya demi tujuan bersama."
    },
    {
      aspect: "Customer Orientation & Adaptability",
      id: "psy-10",
      question: "Dua jam sebelum jadwal pengiriman laporan ke pelanggan utama, pelanggan meminta penambahan ringkasan perbandingan biaya secara mendadak. Apa tindakan terbaik Anda?",
      options: [
        "Menyesuaikan prioritas segera, mengonfirmasi ruang lingkup yang dibutuhkan pelanggan, dan menyiapkan ringkasan akurat tepat waktu tanpa mengorbankan kualitas data.",
        "Menolak permintaan tersebut karena tidak ada dalam jadwal awal.",
        "Mengirimkan angka perkiraan kasar tanpa dicek ulang agar cepat selesai.",
        "Menunda pengiriman seluruh laporan sampai minggu depan tanpa memberi kabar."
      ],
      answer: 0,
      explanation: "Mencerminkan Adaptability, Customer Orientation, dan Quality Orientation secara seimbang: responsif terhadap perubahan kebutuhan pelanggan dengan tetap menjaga ketelitian."
    }
  ],
  personality: [
    { id: "b5-o1", dim: "Openness", text: "Saya antusias mempelajari fitur aplikasi digital baru yang dapat mempercepat pekerjaan tim." },
    { id: "b5-o2", dim: "Openness", text: "Saya senang mencari cara perbaikan proses kerja agar lebih ringkas dan minim kesalahan." },
    { id: "b5-o3", dim: "Openness", text: "Saya terbuka menerima perubahan prosedur kerja ketika situasi bisnis menuntut penyesuaian." },
    { id: "b5-c1", dim: "Conscientiousness", text: "Saya selalu memeriksa ulang ketelitian angka dan kelengkapan dokumen sebelum diserahkan." },
    { id: "b5-c2", dim: "Conscientiousness", text: "Saya menyusun daftar prioritas harian agar seluruh tugas selesai tepat sesuai target SLA." },
    { id: "b5-c3", dim: "Conscientiousness", text: "Saya konsisten mengikuti standar kualitas kerja meskipun sedang berada di bawah tenggat ketat." },
    { id: "b5-e1", dim: "Extraversion", text: "Saya aktif menyampaikan ide dan menanyakan klarifikasi saat rapat koordinasi lintas unit." },
    { id: "b5-e2", dim: "Extraversion", text: "Saya merasa bersemangat ketika berinteraksi langsung dengan pelanggan atau mitra untuk membantu solusi." },
    { id: "b5-e3", dim: "Extraversion", text: "Saya berani mengambil inisiatif memulai komunikasi ketika terjadi hambatan antar rekan kerja." },
    { id: "b5-a1", dim: "Agreeableness", text: "Saya menghargai sudut pandang rekan dari latar belakang dan divisi yang berbeda saat berdiskusi." },
    { id: "b5-a2", dim: "Agreeableness", text: "Saya bersedia membantu rekan satu tim yang sedang kewalahan agar target bersama tetap tercapai." },
    { id: "b5-a3", dim: "Agreeableness", text: "Saya berusaha menjaga nada komunikasi yang sopan dan solutif ketika menghadapi keluhan pelanggan." },
    { id: "b5-n1", dim: "Neuroticism", reverse: true, text: "Saya mudah panik dan sulit berkonsentrasi ketika jadwal pekerjaan berubah secara mendadak." },
    { id: "b5-n2", dim: "Neuroticism", reverse: true, text: "Saya merasa tertekan dalam waktu lama apabila menerima koreksi atas hasil pekerjaan saya." },
    { id: "b5-n3", dim: "Neuroticism", reverse: true, text: "Saya cenderung menunda pekerjaan yang kompleks karena khawatir membuat kesalahan." }
  ],
  move: [
    {
      id: "mv-1",
      driver: "Achievement & Quality",
      statement: "Saya merasa paling puas ketika mampu menyelesaikan tugas sulit dengan tingkat ketelitian 100% dan melampaui target standar unit."
    },
    {
      id: "mv-2",
      driver: "Growth & Digital Learning",
      statement: "Kesempatan mempelajari teknologi baru, keterampilan analitis, dan tantangan kerja baru menjadi pendorong utama semangat kerja saya."
    },
    {
      id: "mv-3",
      driver: "Collaboration & Inclusivity",
      statement: "Lingkungan kerja yang saling mendukung, terbuka terhadap perbedaan pendapat, dan kolaboratif membuat saya bekerja jauh lebih produktif."
    },
    {
      id: "mv-4",
      driver: "Customer & Business Impact",
      statement: "Saya termotivasi ketika melihat hasil kerja saya secara langsung membantu pelanggan atau meningkatkan efisiensi biaya perusahaan."
    },
    {
      id: "mv-5",
      driver: "Integrity & Structure",
      statement: "Kejelasan standar kualitas, kepatuhan prosedur, dan transparansi aturan kerja sangat penting bagi kenyamanan saya dalam berkontribusi."
    },
    {
      id: "mv-6",
      driver: "Achievement & Quality",
      statement: "Saya terdorong untuk terus mencari celah perbaikan (continuous improvement) bahkan pada proses kerja yang sudah berjalan rutin."
    },
    {
      id: "mv-7",
      driver: "Growth & Digital Learning",
      statement: "Umpan balik konstruktif dari atasan maupun rekan lintas fungsi memacu saya untuk meningkatkan kapasitas diri lebih cepat."
    },
    {
      id: "mv-8",
      driver: "Customer & Business Impact",
      statement: "Saya lebih memilih pekerjaan yang memberi ruang bagi saya untuk berkontribusi nyata terhadap pemecahan masalah operasional bisnis."
    }
  ]
};
