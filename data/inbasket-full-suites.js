// ============================================================================
// SIMETA — Full-Version Virtual Office In-Basket Suites (180 Menit / Mode Penuh)
// Format Autentik: 6 Case Email + 4 Kanal Live Chat + 2 Template Formulir + Call
// 1. AMBOJA (100% Sesuai Soal Asli GM of Earth Manufacturing)
// 2. NUSAENERGA (Disesuaikan untuk GM of Grid & Storage Operations)
// 3. VITALIS MEDIKA (Disesuaikan untuk GM of Clinical Operations & Biomanufacturing)
// 4. SAMUDRA LOGISTIK (Disesuaikan untuk GM of Terminal & Supply Chain Operations)
// ============================================================================
(function () {
  const AMBOJA_FULL_SUITE = {
    id: "amboja-full-inbasket",
    companyId: "amboja",
    isFullInBasket: true,
    units: ["Umum (Perusahaan Simulasi)", "Semua"],
    unit: "Umum (Perusahaan Simulasi)",
    title: "[VERSI LENGKAP • AMBOJA] In-Basket GM of Earth Manufacturing (6 Case, 4 Chat, 2 Formulir)",
    durationSec: 10800, // 180 menit
    executiveIntro: `Selamat datang dalam Simulasi Penuh <strong>GM of Earth Manufacturing — PT AMBOJA</strong>. Hari ini terdapat <strong>6 Case Email</strong>, <strong>4 Kanal Live Chat</strong>, <strong>2 Template Formulir Kerja</strong> di menu Docs, serta <strong>1 Sesi Panggilan Suara</strong>. Gunakan pendekatan <strong>Matriks Eisenhower</strong> (Kuadran I Do First → Kuadran II Schedule → Kuadran III Quick Response → Kuadran IV Later) untuk menuntaskan seluruh tugas dengan fakta objektif, PIC pasti, dan tenggat yang jelas.`,
    // 6 CASE EMAILS (Exact AMBOJA PDF)
    emails: [
      {
        id: 0,
        caseCode: "Case 2",
        quadrant: "KUADRAN I • DO FIRST",
        quadrantType: "q1",
        from: "Aria Meline — Customer Service Lead <aria.meline@amboja.tap>",
        senderName: "Aria Meline (CS Lead) & Nira Maelis (Warehouse)",
        role: "Customer Service & Warehouse Escalation",
        subject: "[PRIORITAS 1] Eskalasi Keterlambatan NMRB Masagana Grocer Hub & Penumpukan Gudang 3B",
        time: "08:15 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Kami menerima komplain keras dari manajemen <strong>Masagana Grocer Hub</strong> terkait keterlambatan pengiriman produk <strong>Nutrition Meal-Replacement Bar (NMRB)</strong>. Pengiriman periode <strong>M-2 tercatat kurang 450M dan terlambat 5 hari</strong>, sehingga mereka mengancam memutus kontrak B2B utama jika tidak ada kepastian hari ini.</p>
          <p>Sementara itu, <strong>Nira Maelis (Warehouse Lead)</strong> melaporkan gudang utama melampaui batas kapasitas aman <strong>3B</strong> akibat penumpukan stok <strong>Ready-to-Eat Space Meals (RTESM)</strong> yang mengganggu alur pemilahan barang.</p>
          <p><strong>Tindakan yang dibutuhkan:</strong> (1) Beri arahan internal ke <strong>Nira Maelis</strong>, <strong>Ronan Vail</strong> (Distribution Lead), <strong>Ianita Andiya</strong>, dan <strong>Nero Atlas</strong>; (2) Instruksikan <strong>Aria Meline</strong> (CS) agar tidak menjanjikan tanggal/kompensasi sebelum konfirmasi gudang; (3) Susun klarifikasi resmi ke <strong>Management Masagana Grocer Hub</strong> (pengiriman prioritas 450M dalam 2 tahap: 250M pukul 08.00 &amp; 200M pukul 13.00, PIC Ronan Vail, update tiap 3 jam).</p>
        `
      },
      {
        id: 1,
        caseCode: "Case 4",
        quadrant: "KUADRAN I • DO FIRST",
        quadrantType: "q1",
        noCcNotice: true,
        from: "Naya Celeste — Agriculture QA Lead <naya.celeste@amboja.tap>",
        senderName: "Naya Celeste (QA) & Leo Daria (Agriculture)",
        role: "Data Traceability & Audit Compliance",
        subject: "[AUDIT KRITIS] Hilangnya 3 Batch Data Panen di AmbojaSync & Flag Deviasi Terbuka",
        time: "08:30 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Jelang audit kepatuhan pangan, ditemukan <strong>3 batch data panen hilang</strong> dari platform <strong>AmbojaSync</strong>, beberapa <em>flag deviasi</em> masih terbuka tanpa tanggapan, pencatatan lapangan masih tersimpan di folder lokal memakai template lama, dan <strong>2 insiden operasional</strong> belum diinput ke sistem HSE.</p>
          <p><em>Catatan Sistem Email:</em> Fitur <strong>CC saat ini mengalami gangguan teknis</strong> sehingga Anda perlu menyampaikan arahan secara paralel/terpisah namun jelas kepada <strong>Leo Daria</strong> (Production Manager Agriculture), <strong>Naya Celeste</strong> (QA Lead), <strong>Orin Waraningrum</strong> (IT Manager), dan koordinasi <strong>Riven Odessa</strong> (HSE) dengan tenggat tuntas <strong>48 jam</strong> tanpa rekayasa data riil.</p>
        `
      },
      {
        id: 2,
        caseCode: "Case 6",
        quadrant: "KUADRAN I • DO FIRST",
        quadrantType: "q1",
        from: "Mia Avira — VP of Human Resource <mia.avira@amboja.tap>",
        senderName: "Mia Avira (VP HR)",
        role: "HR Compliance & CSR Governance",
        subject: "[TEGURAN] Keterlambatan Draf Rencana Kerja Evaluasi Kepuasan CSR Pelatihan UMKM",
        time: "08:45 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Saya mengingatkan bahwa email awal kami terkait penyusunan <strong>Rencana Kerja Fase Evaluasi Kepuasan CSR Pelatihan UMKM PT Amboja</strong> hingga pagi ini belum ditindaklanjuti dan melewati tenggat penyampaian draf.</p>
          <p>Mohon segera sampaikan tanggapan resmi sekaligus melengkapi <strong>Template 2: Rencana Kerja Fase Evaluasi Kepuasan (Case 6)</strong> pada menu <strong>Docs</strong> hari ini (mencakup Tujuan, 3 Komponen Evaluasi, Metode Survei/Wawancara 10 sampel/FGD, Sumber Data, Jadwal Minggu 1–3, PIC, dan Rencana Tindak Lanjut).</p>
        `
      },
      {
        id: 3,
        caseCode: "Case 1",
        quadrant: "KUADRAN II • SCHEDULE",
        quadrantType: "q2",
        from: "Vela Adrien — AVP Business Development <vela.adrien@amboja.tap>",
        senderName: "Vela Adrien (AVP BD) & Joshua Graina",
        role: "Strategic Business Development",
        subject: "Pemilihan Proyek Pro-Bono Provinsi Namatala & Daftar Pertanyaan ke Irewa Jola",
        time: "09:00 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Bersama <strong>Joshua Graina (GM Business Development)</strong>, kami meminta rekomendasi resmi Anda untuk Proyek Pro-Bono di Provinsi Namatala dengan dua opsi: <strong>Opsi 1: Waste-to-Fertilizer Pilot (6 Bulan)</strong> vs <strong>Opsi 2: Edible Water Drops Pilot (3 Bulan)</strong>.</p>
          <p>Perhatikan bahwa kapasitas produksi EWD saat ini sedang di bawah target sehingga bersaing dengan pasokan klien B2B berbayar. Mohon: (1) Lengkapi <strong>Template 1: Form Analisis Pilihan Proyek &amp; Rencana Kerja Persiapan 1 Bulan (Minggu 1–4)</strong> di menu <strong>Docs</strong>; (2) Kirim rekomendasi resmi ke <strong>Vela Adrien</strong> (cc Joshua); (3) Susun daftar pertanyaan terpadu (Kebutuhan &amp; Potensi, Keberlanjutan, Pelibatan &amp; Risiko) untuk tokoh masyarakat <strong>Irewa Jola</strong>.</p>
        `
      },
      {
        id: 4,
        caseCode: "Case 5",
        quadrant: "KUADRAN II • SCHEDULE",
        quadrantType: "q2",
        from: "Risa Dewanti — GM Recruitment & Development <risa.dewanti@amboja.tap>",
        senderName: "Risa Dewanti (GM HR Dev)",
        role: "Leadership Development & Coaching",
        subject: "Data Hasil Asesmen Mella Alexa (Waste Management) & Penjadwalan Sesi Coaching",
        time: "09:15 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Berikut hasil asesmen kepemimpinan <strong>Mella Alexa (Production Manager of Waste Management)</strong>: skor <strong>Driving Execution sangat tinggi (4)</strong>, namun area <strong>Communication (skor 2)</strong> dan <strong>Managing Diversity (skor 2)</strong> perlu penguatan. Mella juga belum mengikuti pelatihan kepemimpinan karena beban operasional harian.</p>
          <p>Mohon konfirmasi persetujuan Anda untuk melaksanakan <strong>sesi coaching daring menggunakan metode GROW bersama Mella Alexa di Live Chat (Chat 4 — slot akhir)</strong> serta laporan tindak lanjut penyelarasan jadwal pelatihannya.</p>
        `
      },
      {
        id: 5,
        caseCode: "Case 3",
        quadrant: "KUADRAN IV • MINIMIZE / LATER",
        quadrantType: "q4",
        from: "Pram Suryana — GM Process & Tech Dev <pram.suryana@amboja.tap>",
        senderName: "Pram Suryana (GM Tech Dev)",
        role: "Technology Innovation Update",
        subject: "Update Perkembangan 3 Proyek Teknologi (Visibility Platform, Nanocatalyst, Bioreactors 2.0)",
        time: "09:30 AM",
        body: `
          <p>Yth. GM of Earth Manufacturing,</p>
          <p>Berikut pembaruan 3 proyek teknologi perusahaan: (1) <strong>Cloud-based Supply Chain Visibility Platform</strong> untuk pemantauan stok gudang; (2) <strong>Thermo-Nanocatalyst</strong> untuk efisiensi limbah; (3) <strong>Stirred-Tank Bioreactors 2.0</strong> yang saat ini mengalami deviasi target efisiensi energi (belum mencapai 20%).</p>
          <p>Mohon tanggapan perspektif operasional Earth Manufacturing (peluang pilot <em>Earth Warehouse</em>, permintaan data proyeksi biaya, rincian deviasi bioreaktor, serta penegasan disiplin input data pada platform <strong>AmbojaSync</strong> sebelum adopsi platform baru).</p>
        `
      }
    ],
    // 4 LIVE CHAT CHANNELS (Exact AMBOJA PDF)
    chats: [
      {
        id: 0,
        partnerName: "Nero Atlas",
        role: "Food Processing Manager (Chat 1 • Kuadran III)",
        quadrant: "KUADRAN III • QUICK RESPONSE",
        opening: "Halo Pak/Bu GM, saya dapat bocoran info dari teman di komite KTT S24 bahwa mereka sedang mencari sponsor produk air minum kemasan inovatif. Ini peluang emas untuk Edible Water Drops (EWD) kita! Boleh saya langsung ajukan penawaran sponsorship ke komite S24 sekarang?",
        followUp: "Baik Pak/Bu, saya mengerti soal etika informasi tidak resmi dan wewenang Marketing/BD. Lalu apa yang perlu tim Food Processing siapkan dalam 3 hari ke depan terkait kapasitas EWD?"
      },
      {
        id: 1,
        partnerName: "Chia Breppo",
        role: "Marketing Team (Chat 2 • Kuadran III — 3 Tahap)",
        quadrant: "KUADRAN III • QUICK RESPONSE",
        opening: "Selamat pagi Pak/Bu GM! Tim Marketing sedang melakukan Pengkajian Branding Amboja (3 pertanyaan bertahap). Pertanyaan 1: Menurut Bapak/Ibu dari sisi Earth Manufacturing, apa kekuatan utama Amboja saat ini?",
        followUp: "Terima kasih! Pertanyaan 2: Data atau indikator objektif apa yang Bapak/Ibu gunakan sebagai dasar pertimbangan kesimpulan tersebut? Dan Pertanyaan 3: Apa kelemahan/area perbaikan operasional yang perlu kita akui secara terbuka?"
      },
      {
        id: 2,
        partnerName: "Kai Armand",
        role: "Agriculture Production Lead (Chat 3 • Kuadran I)",
        quadrant: "KUADRAN I • DO FIRST",
        opening: "Halo Pak/Bu GM, saya sudah mendapat kabar soal temuan audit AmbojaSync dan 3 batch data panen yang hilang. Tim kami bingung karena template di folder lokal beda-beda. Apakah kami boleh input perkiraan dulu supaya cepat selesai, atau bagaimana langkahnya?",
        followUp: "Siap Pak/Bu, kami pastikan tidak merekayasa data riil dan selesaikan dalam 48 jam bersama Naya Celeste & Orin Waraningrum."
      },
      {
        id: 3,
        partnerName: "Mella Alexa",
        role: "Waste Management Manager (Chat 4 • Kuadran II GROW)",
        quadrant: "KUADRAN II • SCHEDULE (SLOT AKHIR)",
        opening: "Halo Pak/Bu GM, terima kasih sudah mengundang saya ke sesi coaching daring ini. Saya siap berdiskusi mengenai capaian kerja di Waste Management dan masukan dari hasil asesmen saya.",
        followUp: "Saya menyadari kadang penjelasan saya ke tim terlalu panjang karena takut detail terlewat, dan karena tekanan harian saya lebih sering merespons Lead yang proaktif. Beban operasional juga membuat saya sulit ikut training kepemimpinan."
      }
    ],
    // 2 STRUCTURED FORM TEMPLATES (Exact AMBOJA PDF)
    formTemplates: [
      {
        id: "tpl-amboja-1",
        title: "Template 1 (Case 1): Form Analisis Pilihan Proyek & Rencana 1 Bulan (Namatala)",
        subtitle: "Bandingkan Opsi 1 (Waste-to-Fertilizer 6 Bulan) vs Opsi 2 (Edible Water Drops 3 Bulan) beserta jadwal persiapan Minggu 1–4.",
        sections: [
          {
            heading: "A. Form Analisis Pilihan Proyek Pro-Bono Namatala",
            type: "comparison",
            col1Title: "Opsi 1: Waste-to-Fertilizer Pilot (6 Bulan)",
            col2Title: "Opsi 2: Edible Water Drops Pilot (3 Bulan)",
            rows: [
              { key: "t1_manfaat", label: "Manfaat Sosial", ph1: "Dampak ekonomi berkelanjutan bagi petani melalui pupuk organik...", ph2: "Memenuhi air bersih sekolah, namun dampak temporer..." },
              { key: "t1_bisnis", label: "Potensi Bisnis", ph1: "Penetrasi pasar jangka panjang Innovative Fertilizer & citra Keberlanjutan...", ph2: "Eksposur merek EWD, namun kapasitas produksi di bawah target..." },
              { key: "t1_sdm", label: "Sumber Daya & Kesiapan", ph1: "Di bawah kendali operasional GM (Waste & Agriculture)...", ph2: "Bersaing dengan kuota pasokan klien B2B berbayar..." },
              { key: "t1_risiko", label: "Pertimbangan & Risiko", ph1: "Risiko durasi 6 bulan; mitigasi libatkan tokoh masyarakat & monitoring mingguan...", ph2: "Risiko proyek one-off dan ganggu pesanan B2B..." },
              { key: "t1_rekom", label: "Rekomendasi Final", ph1: "DIPILIH (RECOMMENDED)", ph2: "TIDAK DIPILIH SAAT INI" }
            ]
          },
          {
            heading: "B. Rencana Kerja Persiapan 1 Bulan (Namatala)",
            type: "grid",
            columns: ["Minggu", "Rincian Kegiatan / Tugas Utama", "Prioritas", "PIC Utama"],
            rows: [
              { key: "t1_w1", label: "Minggu 1", fields: ["Evaluasi jawaban Irewa Jola, konsolidasi data & tim teknis...", "Tinggi", "GM Earth Mfg & Joshua Graina"] },
              { key: "t1_w2", label: "Minggu 2", fields: ["Pengambilan sampel limbah lokal, formula pupuk & RAB...", "Tinggi", "Mella Alexa & Leo Daria"] },
              { key: "t1_w3", label: "Minggu 3", fields: ["Sosialisasi ke kelompok tani, SOP alur limbah & logistik...", "Sedang", "Mella Alexa & Ianita Andiya"] },
              { key: "t1_w4", label: "Minggu 4", fields: ["Uji coba skala terbatas, kesepakatan & final briefing AVP...", "Tinggi", "GM Earth Mfg & Conrad Novalo"] }
            ]
          }
        ]
      },
      {
        id: "tpl-amboja-2",
        title: "Template 2 (Case 6): Rencana Kerja Fase Evaluasi Kepuasan CSR Pelatihan UMKM",
        subtitle: "Isian resmi GM of Earth Manufacturing untuk diserahkan kepada Mia Avira (VP of Human Resource).",
        sections: [
          {
            heading: "Matriks Rencana Kerja Evaluasi Kepuasan CSR UMKM",
            type: "kv",
            rows: [
              { key: "t2_nama", label: "Nama Proyek", ph: "CSR Pelatihan UMKM PT Amboja." },
              { key: "t2_tujuan", label: "Tujuan Evaluasi", ph: "Mengukur tingkat kepuasan peserta, menilai relevansi materi terhadap kapasitas usaha UMKM, & merumuskan rekomendasi perbaikan." },
              { key: "t2_komponen", label: "Komponen Evaluasi", ph: "1. Reaksi & Kepuasan (materi, narasumber, fasilitas). 2. Pembelajaran. 3. Penerapan (dampak efisiensi usaha)." },
              { key: "t2_metode", label: "Metode Evaluasi", ph: "Kuesioner survei digital, wawancara mendalam dengan 10 sampel peserta, dan FGD bersama trainer." },
              { key: "t2_sumber", label: "Sumber Data", ph: "Peserta Pelatihan UMKM, Tim Instruktur Eksternal, dan Panitia Pelaksana CSR HR." },
              { key: "t2_waktu", label: "Waktu Pelaksanaan", ph: "Minggu 1: Penyusunan instrumen. Minggu 2: Penyebaran survei & wawancara. Minggu 3: Pengolahan data & laporan akhir." },
              { key: "t2_pic", label: "Penanggung Jawab (PIC)", ph: "GM Earth Manufacturing & Tim Operasional CSR HR." },
              { key: "t2_rtl", label: "Rencana Tindak Lanjut", ph: "Penyampaian laporan evaluasi akhir ke VP HR, penyempurnaan kurikulum modul, dan umpan balik ke peserta." }
            ]
          }
        ]
      }
    ],
    call: {
      partnerName: "Ezra Kael — AVP of Earth Operation (AMBOJA)",
      prompt: "Halo selamat pagi, saya Ezra Kael. Pagi ini kita menghadapi tekanan bersamaan: krisis keterlambatan NMRB 450M ke Masagana Grocer Hub dengan gudang melampaui batas 3B akibat stok RTESM, serta temuan hilangnya 3 batch data panen di AmbojaSync yang harus beres dalam 48 jam. Bagaimana urutan prioritas penanganan Anda, pembagian PIC lapangan, dan langkah komunikasi ke Masagana serta VP HR?"
    },
    documents: {
      title: "Ringkasan Eksekutif & Matriks Prioritas Eisenhower — Earth Manufacturing AMBOJA",
      brief: "Data Operasional Aktual: (1) Masagana Grocer Hub: pengiriman periode M-2 kurang 450M dan terlambat 5 hari; gudang utama melampaui batas aman 3B karena penumpukan stok RTESM; solusi 2 tahap pengiriman ekspres (250M pukul 08.00 + 200M pukul 13.00, PIC Ronan Vail, update tiap 3 jam). (2) AmbojaSync: 3 batch data panen hilang, flag deviasi terbuka, file lokal/template lama, 2 insiden HSE belum masuk — wajib pulih 48 jam tanpa rekayasa data riil (fitur CC email bermasalah, kirim terpisah ke Leo, Naya, Orin). (3) Kapasitas Edible Water Drops (EWD) sedang di bawah target (tolak sampel gratis Namatala & tunda sponsorship KTT S24). (4) Lengkapi 2 Template Formulir di menu Docs!"
    },
    aiHints: [
      { q: "Urutan Prioritas Matriks Eisenhower (Kuadran I–IV)", a: "Kuadran I (Do First): Case 2 Masagana, Case 4 & Chat 3 AmbojaSync, Case 6 CSR HR. Kuadran II (Schedule): Case 1 Namatala, Case 5 & Chat 4 Coaching Mella (slot akhir). Kuadran III (Quick Response): Chat 1 Nero S24 & Chat 2 Chia Branding. Kuadran IV (Later): Case 3 Teknologi Pram." },
      { q: "Data angka gudang & pembagian pengiriman Masagana", a: "Kekurangan periode M-2 = 450M (terlambat 5 hari), gudang melewati batas 3B akibat RTESM. Kirim Tahap I = 250M (08.00→11.00) & Tahap II = 200M (13.00→16.00) via Ronan Vail, update tiap 3 jam." },
      { q: "Alasan memilih Waste-to-Fertilizer vs EWD di Namatala", a: "Waste-to-Fertilizer Pilot (6 bln) berdampak berkelanjutan bagi petani & berada di bawah lini Waste/Agriculture GM; EWD ditolak karena kapasitas produksi EWD sedang di bawah target B2B." }
    ],
    keywords: ["450m", "3b", "rtesm", "nmrb", "masagana", "ambojasync", "48 jam", "namatala", "waste-to-fertilizer", "ewd", "grow", "pyramid", "riven", "naya", "orin", "ronan", "mia avira", "eisenhower"],
    rubric: [
      "Digital Savvy & Work Standards (AmbojaSync, Cloud Visibility, Validitas Tanpa Rekayasa)",
      "Business Awareness & Analysis & Judgment (Prioritas EWD B2B, Verifikasi Data 3B/450M)",
      "Managing Work & Adaptability (Matriks Eisenhower, 2 Template Lengkap, Solusi Tanpa CC)",
      "Customer Orientation & Building Partnerships (Masagana 2 Tahap, Lintas Divisi, Irewa Jola)",
      "Coaching, Valuing Differences & Continuous Improvement (GROW Mella, Pyramid Comm, SOP)"
    ],
    benchmark: "Menjalankan urutan Matriks Eisenhower secara disiplin: menuntaskan Kuadran I (klarifikasi 2 tahap 250M+200M ke Masagana + pengosongan stok RTESM < 3B; pemulihan 3 batch AmbojaSync 48 jam via email terpisah tanpa CC; form Evaluasi CSR Mia Avira), menuntaskan Kuadran III (tolak etis sponsorship S24 Nero & jawab 3-tahap branding Chia), Kuadran IV (pilot gudang Pram), dan Kuadran II (Form Namatala pilih Waste-to-Fertilizer + pertanyaan Irewa Jola + Coaching GROW Mella di slot akhir)."
  };

  // Helper builder for the other 3 companies in Full Mode (6 Cases, 4 Chats, 2 Form Templates)
  function buildAdaptedFullSuite({ id, companyId, name, roleTitle, boss, cases, chats, forms, formTemplates, callPartner, callPrompt, docTitle, docBrief, hints, keywords }) {
    return {
      id,
      companyId,
      isFullInBasket: true,
      units: ["Umum (Perusahaan Simulasi)", "Semua"],
      unit: "Umum (Perusahaan Simulasi)",
      title: `[VERSI LENGKAP • ${name}] In-Basket ${roleTitle} (6 Case, 4 Chat, 2 Formulir)`,
      durationSec: 10800,
      executiveIntro: `Selamat datang dalam Simulasi Penuh <strong>${roleTitle} — ${name}</strong>. Hari ini Anda mengelola <strong>6 Case Email</strong>, <strong>4 Kanal Live Chat</strong>, <strong>2 Template Formulir Kerja</strong> di menu Docs, dan <strong>1 Sesi Telepon</strong> menggunakan prioritas <strong>Matriks Eisenhower</strong> (Do First → Schedule → Quick Response → Later).`,
      emails: cases,
      chats,
      formTemplates: formTemplates || forms,
      call: { partnerName: callPartner, prompt: callPrompt },
      documents: { title: docTitle, brief: docBrief },
      aiHints: hints,
      keywords,
      rubric: AMBOJA_FULL_SUITE.rubric,
      benchmark: `Menangani seluruh 6 Case Email sesuai Matriks Eisenhower, menyelesaikan 4 sesi Live Chat (termasuk etika wewenang, pengkajian 3-tahap, koordinasi lapangan 48 jam, dan coaching GROW), serta mengisi lengkap 2 Template Formulir kerja berbasis data faktual ${name}.`
    };
  }

  const NUSAENERGA_FULL_SUITE = buildAdaptedFullSuite({
    id: "nusaenerga-full-inbasket",
    companyId: "nusaenerga",
    name: "NUSAENERGA",
    roleTitle: "GM of Grid & Storage Operations",
    boss: "Rendra Maheswara",
    cases: [
      {
        id: 0, caseCode: "Case 2", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Niken Sari — AVP Industrial Accounts <niken.sari@nusaenerga.nk>",
        senderName: "Niken Sari (Accounts) & Laras Anggraini (BESS)",
        role: "SLA PPA & Thermal Storage Escalation",
        subject: "[PRIORITAS 1] Keterlambatan Suplai 450 MWh KaryaTek Park & Penumpukan Sel di Gudang Hazmat",
        time: "08:15 AM",
        body: `<p>Yth. GM of Grid &amp; Storage Operations,</p><p>Kawasan Industri <strong>KaryaTek Park</strong> memprotes kekurangan suplai daya cadangan <strong>450 MWh</strong> periode M-2 serta keterlambatan aktivasi 5 hari yang mengancam penalti kontrak PPA. Sementara itu, <strong>Bima Pratama (Warehouse Lead)</strong> melaporkan Gudang Hazmat melampaui batas aman <strong>3B</strong> akibat penumpukan modul <em>GreenH2</em> yang belum tersalurkan.</p><p>Beri arahan ke <strong>Bima Pratama</strong>, <strong>Putri Ayuningtyas</strong>, <strong>Raka Saputra</strong>, dan <strong>Laras Anggraini</strong>; larang tim CS/Account memberi janji kompensasi sebelum jadwal pasti; serta kirim jadwal suplai 2 tahap (<strong>250 MWh</strong> pukul 08.00 &amp; <strong>200 MWh</strong> pukul 13.00) ke manajemen KaryaTek.</p>`
      },
      {
        id: 1, caseCode: "Case 4", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1", noCcNotice: true,
        from: "Intan Permata — Generation QA Lead <intan.permata@nusaenerga.nk>",
        senderName: "Intan Permata (QA) & Bagas Nugroho",
        role: "SCADA Data Traceability & Safety Audit",
        subject: "[AUDIT KRITIS] Hilangnya 3 Batch Log Telemetri SolarFloat & Flag Deviasi SCADA Terbuka",
        time: "08:30 AM",
        body: `<p>Yth. GM,</p><p>Jelang audit regulator energi, ditemukan <strong>3 batch log telemetri SolarFloat hilang</strong> di sistem <strong>NusaGridSync</strong>, flag deviasi tegangan terbuka, catatan kru masih memakai file lokal, dan 2 insiden K3L belum masuk ke sistem <strong>Hendra Gunawan (HSE)</strong>. <em>Fitur CC email sedang error</em> — kirim instruksi terpisah dalam <strong>48 jam</strong> tanpa rekayasa data ke <strong>Bagas Nugroho</strong>, <strong>Intan Permata (QA)</strong>, dan <strong>Sinta Wulandari (SCADA IT)</strong>.</p>`
      },
      {
        id: 2, caseCode: "Case 6", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Siti Rahmawati — VP Human Capital <siti.rahmawati@nusaenerga.nk>",
        senderName: "Siti Rahmawati (VP HC)",
        role: "HC Compliance & CSR Program",
        subject: "[TEGURAN] Keterlambatan Draf Evaluasi Program CSR Energi Desa Pesisir",
        time: "08:45 AM",
        body: `<p>Yth. GM,</p><p>Draf rencana kerja fase evaluasi kepuasan program <strong>CSR Pelatihan Teknisi Surya Desa Pesisir</strong> melewati tenggat. Mohon balas hari ini dan lengkapi <strong>Template 2</strong> di menu Docs (Tujuan, 3 Komponen Evaluasi, Survei/Wawancara 10 sampel/FGD, Jadwal Minggu 1–3, PIC, dan Tindak Lanjut).</p>`
      },
      {
        id: 3, caseCode: "Case 1", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Kevin Wijaya — AVP EV & Carbon Market <kevin.wijaya@nusaenerga.nk>",
        senderName: "Kevin Wijaya & Galih Prabowo",
        role: "Strategic Clean Energy Pilot",
        subject: "Pemilihan Proyek Pro-Bono Kepulauan Timur (Solar Microgrid vs EV Battery Swap)",
        time: "09:00 AM",
        body: `<p>Yth. GM,</p><p>Mohon lengkapi <strong>Template 1</strong> di menu Docs untuk memilih proyek pro-bono: <strong>Opsi 1: SolarFloat Microgrid Desa (6 Bulan)</strong> vs <strong>Opsi 2: VoltCore Battery Swap (3 Bulan)</strong> — perhatikan kapasitas produksi VoltCore sedang di bawah target klien B2B berbayar! Kirim rekomendasi ke <strong>Kevin Wijaya</strong> dan daftar pertanyaan terpadu ke tokoh masyarakat pesisir <strong>Datuk Bahar</strong>.</p>`
      },
      {
        id: 4, caseCode: "Case 5", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Ayu Lestari — GM People Operations <ayu.lestari@nusaenerga.nk>",
        senderName: "Ayu Lestari (GM HC)",
        role: "Leadership Coaching",
        subject: "Data Asesmen Putri Ayuningtyas (Battery Recycling) & Sesi Coaching GROW",
        time: "09:15 AM",
        body: `<p>Yth. GM,</p><p><strong>Putri Ayuningtyas</strong> memiliki skor <em>Driving Execution</em> tinggi (4), namun <em>Communication</em> (2) dan <em>Valuing Differences</em> (2) perlu ditingkatkan serta belum ikut training kepemimpinan. Lakukan sesi coaching <strong>GROW</strong> bersama Putri di Live Chat (slot akhir).</p>`
      },
      {
        id: 5, caseCode: "Case 3", quadrant: "KUADRAN IV • MINIMIZE / LATER", quadrantType: "q4",
        from: "Dr. Reza Pradipta — VP Battery R&D <reza.pradipta@nusaenerga.nk>",
        senderName: "Dr. Reza Pradipta (VP R&D)",
        role: "Technology R&D Update",
        subject: "Update 3 Proyek R&D (Grid AI Visibility, Solid-State Cooling, ReCell 2.0)",
        time: "09:30 AM",
        body: `<p>Yth. GM,</p><p>Berikut update R&amp;D: (1) Cloud Grid Visibility Platform; (2) Solid-State Liquid Cooling; (3) ReCell 2.0 yang efisiensinya masih di bawah target 20%. Mohon tanggapan pilot gudang BESS &amp; penegasan disiplin data NusaGridSync.</p>`
      }
    ],
    chats: [
      { id: 0, partnerName: "Laras Anggraini", role: "Manager BESS Ops (Chat 1 • Kuadran III)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Pak/Bu GM, teman saya di panitia KTT Energi Hijau membocorkan kebutuhan sponsor baterai portabel VoltCore. Boleh saya langsung ajukan sponsorship gratis sekarang?", followUp: "Baik Pak/Bu, saya pahami batas etika informasi, wewenang Commercial, dan kapasitas VoltCore yang masih di bawah target B2B." },
      { id: 1, partnerName: "Tessa Andini", role: "Carbon & Branding Team (Chat 2 • Kuadran III — 3 Tahap)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Halo Pak/Bu GM! Untuk kajian branding NUSAENERGA (3 tahap): Pertanyaan 1, apa kekuatan utama NUSAENERGA dari sudut pandang Grid & Storage?", followUp: "Terima kasih! Pertanyaan 2: Data objektif apa dasarnya? Dan Pertanyaan 3: Kelemahan operasional apa yang sedang dibenahi?" },
      { id: 2, partnerName: "Aldi Firmansyah", role: "SolarFloat Operations Lead (Chat 3 • Kuadran I)", quadrant: "KUADRAN I • DO FIRST", opening: "Halo Pak/Bu GM, terkait 3 batch log telemetri yang hilang di NusaGridSync, apakah tim lapangan input angka perkiraan dulu agar audit cepat beres?", followUp: "Siap Pak/Bu, kami pulihkan tanpa rekayasa data riil dalam 48 jam." },
      { id: 3, partnerName: "Putri Ayuningtyas", role: "Manager Battery Recycling (Chat 4 • Kuadran II GROW)", quadrant: "KUADRAN II • SCHEDULE (SLOT AKHIR)", opening: "Halo Pak/Bu GM, saya siap mengikuti sesi coaching GROW daring hari ini.", followUp: "Memang karena tekanan target harian, instruksi saya ke Lead sering terlalu panjang dan pelatihan kepemimpinan belum sempat saya ikuti." }
    ],
    formTemplates: [
      {
        id: "tpl-nusa-1", title: "Template 1 (Case 1): Analisis Proyek Pro-Bono Kepulauan Timur & Rencana 1 Bulan", subtitle: "Opsi 1 SolarFloat Microgrid (6 Bln) vs Opsi 2 VoltCore Battery Swap (3 Bln) & jadwal Minggu 1–4.",
        sections: [
          { heading: "A. Perbandingan Opsi Proyek Pro-Bono", type: "comparison", col1Title: "Opsi 1: SolarFloat Microgrid (6 Bln)", col2Title: "Opsi 2: VoltCore Swap (3 Bln)", rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[0].rows },
          { heading: "B. Rencana Kerja Persiapan 1 Bulan", type: "grid", columns: ["Minggu", "Rincian Kegiatan", "Prioritas", "PIC Utama"], rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[1].rows }
        ]
      },
      {
        id: "tpl-nusa-2", title: "Template 2 (Case 6): Rencana Evaluasi Kepuasan CSR Teknisi Surya Desa", subtitle: "Lengkapi 8 komponen rencana evaluasi untuk VP Human Capital.",
        sections: [{ heading: "Matriks Evaluasi CSR HC", type: "kv", rows: AMBOJA_FULL_SUITE.formTemplates[1].sections[0].rows }]
      }
    ],
    callPartner: "Rendra Maheswara — AVP of Grid & Storage Operation (NUSAENERGA)",
    callPrompt: "Halo, saya Rendra Maheswara. Kita menghadapi eskalasi kekurangan suplai 450 MWh ke KaryaTek Park, gudang Hazmat melampaui batas 3B, dan hilangnya 3 batch log NusaGridSync yang harus tuntas 48 jam. Bagaimana arahan prioritas dan pembagian PIC Anda?",
    docTitle: "Ringkasan Operasional Grid & Storage NUSAENERGA — Matriks Eisenhower",
    docBrief: "Data Aktual: KaryaTek Park kurang 450 MWh (terlambat 5 hari), Gudang Hazmat > 3B; NusaGridSync hilang 3 batch (48 jam, tanpa CC email); kapasitas VoltCore di bawah target B2B.",
    hints: AMBOJA_FULL_SUITE.aiHints,
    keywords: ["450", "3b", "karyatek", "nusagridsync", "48 jam", "solarfloat", "voltcore", "grow", "eisenhower", "k3l"]
  });

  const VITALIS_FULL_SUITE = buildAdaptedFullSuite({
    id: "vitalis-full-inbasket",
    companyId: "vitalis",
    name: "VITALIS MEDIKA",
    roleTitle: "GM of Clinical Operations & Biomanufacturing",
    boss: "Dr. Bima Sakti",
    cases: [
      {
        id: 0, caseCode: "Case 2", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Dedi Kurnia — GM RS Medika Sentra Account <dedi.kurnia@vitalis.sn>",
        senderName: "Dedi Kurnia & Yoga Saputra (CryoVault)",
        role: "Cold-Chain & Hospital SLA Escalation",
        subject: "[PRIORITAS 1] Keterlambatan 450 Vial BioMab RS Medika Sentra & Kapasitas Freezer CryoVault 3B",
        time: "08:15 AM",
        body: `<p>Yth. GM of Clinical Operations,</p><p><strong>RS Medika Sentra</strong> memprotes pengiriman BioMab periode M-2 kurang <strong>450 vial</strong> dan terlambat 5 hari. Di gudang <strong>CryoVault</strong>, ruang simpan melampaui batas aman <strong>3B</strong> akibat penumpukan stok vaksin VaxShield. Beri arahan ke <strong>Yoga Saputra</strong>, <strong>Sindy Laras</strong>, <strong>Dina Oktaviani</strong>, dan <strong>dr. Kevin Hartono</strong>; cegah Account Team memberi janji sebelum konfirmasi QA/Cold-Chain; dan kirim jadwal 2 tahap (<strong>250 vial</strong> pukul 08.00 + <strong>200 vial</strong> pukul 13.00) ke RS Medika Sentra.</p>`
      },
      {
        id: 1, caseCode: "Case 4", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1", noCcNotice: true,
        from: "dr. Galuh Permata — Biosafety & QA <galuh.permata@vitalis.sn>",
        senderName: "dr. Galuh Permata (QA) & dr. Kevin Hartono",
        role: "CPOB Traceability & Audit",
        subject: "[AUDIT KRITIS] Hilangnya 3 Batch Log Bioreaktor di VitaSync & Flag Deviasi CPOB",
        time: "08:30 AM",
        body: `<p>Yth. GM,</p><p>Ditemukan <strong>3 batch log sterilitas hilang</strong> di <strong>VitaSync</strong>, flag deviasi CPOB terbuka, catatan masih di folder lokal, dan 2 insiden biosafety belum diinput. <em>Fitur CC email bermasalah</em> — kirim arahan terpisah dalam <strong>48 jam</strong> tanpa rekayasa data ke <strong>dr. Kevin Hartono</strong>, <strong>dr. Galuh Permata (QA)</strong>, dan <strong>Tania Kusumo (Bio-IT)</strong>.</p>`
      },
      {
        id: 2, caseCode: "Case 6", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Ratih Wulandari — VP Human Resource <ratih@vitalis.sn>",
        senderName: "Ratih Wulandari (VP HR)",
        role: "HR Compliance & CSR Klinis",
        subject: "[TEGURAN] Keterlambatan Draf Evaluasi Program CSR Edukasi Kesehatan UMKM",
        time: "08:45 AM",
        body: `<p>Yth. GM,</p><p>Draf rencana evaluasi kepuasan program <strong>CSR Pelatihan Kebersihan &amp; Kesehatan UMKM</strong> melewati tenggat. Mohon balas hari ini dan isi lengkap <strong>Template 2</strong> di menu Docs.</p>`
      },
      {
        id: 3, caseCode: "Case 1", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Mona Silalahi — AVP Hospital Partnership <mona@vitalis.sn>",
        senderName: "Mona Silalahi & Aulia Rahma",
        role: "Pro-Bono Health Pilot",
        subject: "Pemilihan Proyek Pro-Bono Daerah Terpencil (ZeroPath Limbah Medis vs VitaScan AI Mobile)",
        time: "09:00 AM",
        body: `<p>Yth. GM,</p><p>Lengkapi <strong>Template 1</strong> di Docs untuk memilih <strong>Opsi 1: ZeroPath Sterilisasi Puskesmas (6 Bulan)</strong> vs <strong>Opsi 2: VitaScan AI Mobile (3 Bulan)</strong> (kapasitas lisensi VitaScan AI sedang di bawah target B2B berbayar). Kirim rekomendasi ke <strong>Mona Silalahi</strong> dan daftar pertanyaan terpadu ke tokoh masyarakat <strong>dr. Suyono</strong>.</p>`
      },
      {
        id: 4, caseCode: "Case 5", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Dian Anggraeni — GM HR & Culture <dian@vitalis.sn>",
        senderName: "Dian Anggraeni (GM HR)",
        role: "Leadership Coaching",
        subject: "Data Asesmen Fajar Nugraha (Clinical Waste) & Sesi Coaching GROW",
        time: "09:15 AM",
        body: `<p>Yth. GM,</p><p><strong>Fajar Nugraha</strong> unggul di <em>Driving Execution</em> (4), namun lemah di <em>Communication</em> (2) dan <em>Valuing Differences</em> (2). Laksanakan sesi coaching <strong>GROW</strong> bersama Fajar di Live Chat (slot akhir).</p>`
      },
      {
        id: 5, caseCode: "Case 3", quadrant: "KUADRAN IV • MINIMIZE / LATER", quadrantType: "q4",
        from: "Dr. Hendri Kusuma — VP Biopharma R&D <hendri@vitalis.sn>",
        senderName: "Dr. Hendri Kusuma (VP R&D)",
        role: "Bio-Tech Update",
        subject: "Update 3 Proyek R&D (Cold-Chain Visibility, Plasma Neutralizer 2.0, Bioreactor AI)",
        time: "09:30 AM",
        body: `<p>Yth. GM,</p><p>Update 3 proyek teknologi medis (salah satunya belum mencapai efisiensi 20%). Mohon tanggapan pilot gudang CryoVault dan penegasan disiplin input data <strong>VitaSync</strong> sebelum adopsi baru.</p>`
      }
    ],
    chats: [
      { id: 0, partnerName: "Sari Melati", role: "Manager AI Diagnostics (Chat 1 • Kuadran III)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Pak/Bu GM, kenalan saya di panitia Kongres Medis S24 membocorkan peluang sponsor gratis VitaScan AI. Boleh saya ajukan langsung sekarang?", followUp: "Baik Pak/Bu, saya pahami etika informasi, wewenang Commercial, dan kapasitas layanan VitaScan yang masih diprioritaskan untuk RS berbayar." },
      { id: 1, partnerName: "Aulia Rahma", role: "Marketing & Distribution (Chat 2 • Kuadran III — 3 Tahap)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Halo Pak/Bu GM! Untuk kajian branding VITALIS MEDIKA (3 tahap): Pertanyaan 1, apa kekuatan utama Vitalis dari sisi Clinical & Biomanufacturing?", followUp: "Terima kasih! Pertanyaan 2: Bukti data objektifnya? Dan Pertanyaan 3: Kelemahan operasional yang sedang dibenahi?" },
      { id: 2, partnerName: "apt. Nisa Azzahra", role: "Bioreactor Production Lead (Chat 3 • Kuadran I)", quadrant: "KUADRAN I • DO FIRST", opening: "Halo Pak/Bu GM, terkait 3 batch log yang hilang di VitaSync, apakah boleh direkonstruksi cepat pakai angka rata-rata agar audit CPOB lolos?", followUp: "Siap Pak/Bu, tanpa rekayasa data riil, tuntas 48 jam bersama dr. Galuh Permata & Tania Kusumo." },
      { id: 3, partnerName: "Fajar Nugraha", role: "Manager Clinical Waste (Chat 4 • Kuadran II GROW)", quadrant: "KUADRAN II • SCHEDULE (SLOT AKHIR)", opening: "Halo Pak/Bu GM, saya siap berdiskusi di sesi coaching GROW hari ini.", followUp: "Saya akui arahan saya ke Lead kadang terlalu panjang dan saya belum sempat ikut training kepemimpinan." }
    ],
    formTemplates: [
      {
        id: "tpl-vitalis-1", title: "Template 1 (Case 1): Analisis Proyek Pro-Bono Kesehatan & Rencana 1 Bulan", subtitle: "Opsi 1 ZeroPath Puskesmas (6 Bln) vs Opsi 2 VitaScan AI Mobile (3 Bln) & jadwal Minggu 1–4.",
        sections: [
          { heading: "A. Perbandingan Opsi Proyek Pro-Bono", type: "comparison", col1Title: "Opsi 1: ZeroPath Puskesmas (6 Bln)", col2Title: "Opsi 2: VitaScan AI Mobile (3 Bln)", rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[0].rows },
          { heading: "B. Rencana Kerja Persiapan 1 Bulan", type: "grid", columns: ["Minggu", "Rincian Kegiatan", "Prioritas", "PIC Utama"], rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[1].rows }
        ]
      },
      {
        id: "tpl-vitalis-2", title: "Template 2 (Case 6): Rencana Evaluasi Kepuasan CSR Kesehatan UMKM", subtitle: "Lengkapi 8 komponen rencana evaluasi untuk VP Human Resource.",
        sections: [{ heading: "Matriks Evaluasi CSR HR", type: "kv", rows: AMBOJA_FULL_SUITE.formTemplates[1].sections[0].rows }]
      }
    ],
    callPartner: "Dr. Bima Sakti — AVP of Clinical & Biomanufacturing (VITALIS MEDIKA)",
    callPrompt: "Halo, saya Dr. Bima Sakti. Kita menghadapi keterlambatan 450 vial BioMab ke RS Medika Sentra, penumpukan CryoVault melewati batas 3B, dan hilangnya 3 batch log VitaSync. Bagaimana prioritas dan pembagian PIC Anda?",
    docTitle: "Ringkasan Operasional Klinis VITALIS MEDIKA — Matriks Eisenhower",
    docBrief: "Data Aktual: RS Medika Sentra kurang 450 vial (terlambat 5 hari), CryoVault > 3B; VitaSync hilang 3 batch (48 jam, tanpa CC); kapasitas VitaScan AI di bawah target B2B.",
    hints: AMBOJA_FULL_SUITE.aiHints,
    keywords: ["450", "3b", "cpob", "vitasync", "48 jam", "zeropath", "vitascan", "grow", "eisenhower", "keselamatan pasien"]
  });

  const SAMUDRA_FULL_SUITE = buildAdaptedFullSuite({
    id: "samudra-full-inbasket",
    companyId: "samudra",
    name: "SAMUDRA LOGISTIK",
    roleTitle: "GM of Terminal & Supply Chain Operations",
    boss: "Kapten Suryo Wibowo",
    cases: [
      {
        id: 0, caseCode: "Case 2", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Sonia Putri — GM PacificLine Account <sonia.putri@samudra.nr>",
        senderName: "Sonia Putri & Novianti Putri (Cold Port)",
        role: "Shipping Line SLA & Yard Congestion Escalation",
        subject: "[PRIORITAS 1] Kekurangan 450 TEUs PacificLine Shipping & Penumpukan Lapangan Melebihi Batas 3B",
        time: "08:15 AM",
        body: `<p>Yth. GM of Terminal &amp; Supply Chain Operations,</p><p><strong>PacificLine Shipping</strong> memprotes kekurangan muat periode M-2 sebanyak <strong>450 unit kontainer</strong> dan keterlambatan 5 hari. Lapangan penumpukan juga melampaui batas aman <strong>3B</strong> akibat penumpukan kontainer kosong. Beri arahan ke <strong>Novianti Putri</strong>, <strong>Darmawan Setiadi</strong>, <strong>Ardiansyah</strong>, dan <strong>Teguh Prasetyo</strong>; larang Account Team memberi janji kompensasi sebelum jadwal pasti; serta kirim jadwal 2 tahap (<strong>250 unit</strong> pukul 08.00 + <strong>200 unit</strong> pukul 13.00) ke PacificLine.</p>`
      },
      {
        id: 1, caseCode: "Case 4", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1", noCcNotice: true,
        from: "Capt. Doni Pratama — Port HSE <doni.pratama@samudra.nr>",
        senderName: "Capt. Doni Pratama (HSE) & Teguh Prasetyo",
        role: "Terminal Data Traceability & IMDG Audit",
        subject: "[AUDIT KRITIS] Hilangnya 3 Batch Log Manifes di PortTwinSync & Flag Deviasi Terbuka",
        time: "08:30 AM",
        body: `<p>Yth. GM,</p><p>Jelang audit Syahbandar &amp; Bea Cukai, ditemukan <strong>3 batch data bongkar muat hilang</strong> di <strong>PortTwinSync</strong>, flag deviasi terbuka, catatan shift masih di folder lokal, dan 2 insiden dermaga belum diinput. <em>Fitur CC email bermasalah</em> — kirim arahan terpisah dalam <strong>48 jam</strong> tanpa rekayasa data ke <strong>Teguh Prasetyo</strong>, <strong>Capt. Doni Pratama</strong>, dan <strong>Mila Kartini (Maritime IT)</strong>.</p>`
      },
      {
        id: 2, caseCode: "Case 6", quadrant: "KUADRAN I • DO FIRST", quadrantType: "q1",
        from: "Herianto Wijaya — VP Human Capital <herianto@samudra.nr>",
        senderName: "Herianto Wijaya (VP HC)",
        role: "HC Compliance & CSR Maritim",
        subject: "[TEGURAN] Keterlambatan Draf Evaluasi Program CSR Nelayan & Logistik Pesisir",
        time: "08:45 AM",
        body: `<p>Yth. GM,</p><p>Draf rencana evaluasi kepuasan program <strong>CSR Pelatihan Logistik Nelayan &amp; UMKM Pesisir</strong> melewati tenggat. Mohon balas hari ini dan lengkapi <strong>Template 2</strong> di menu Docs.</p>`
      },
      {
        id: 3, caseCode: "Case 1", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Andri Kurniawan — AVP Shipping Accounts <andri@samudra.nr>",
        senderName: "Andri Kurniawan & Tiara Kusuma",
        role: "Pro-Bono Maritime Pilot",
        subject: "Pemilihan Proyek Pro-Bono Pelabuhan Rakyat (Cold-Port Nelayan vs ExpressRoRo Gratis)",
        time: "09:00 AM",
        body: `<p>Yth. GM,</p><p>Lengkapi <strong>Template 1</strong> di Docs untuk memilih <strong>Opsi 1: Cold-Port Koperasi Nelayan (6 Bulan)</strong> vs <strong>Opsi 2: ExpressRoRo Gratis (3 Bulan)</strong> (kapasitas ExpressRoRo sedang di bawah target klien berbayar). Kirim rekomendasi ke <strong>Andri Kurniawan</strong> dan pertanyaan terpadu ke tokoh masyarakat pesisir <strong>H. Abdullah</strong>.</p>`
      },
      {
        id: 4, caseCode: "Case 5", quadrant: "KUADRAN II • SCHEDULE", quadrantType: "q2",
        from: "Siska Dewi — GM Industrial Relations <siska.dewi@samudra.nr>",
        senderName: "Siska Dewi (GM HC)",
        role: "Leadership Coaching",
        subject: "Data Asesmen Fikri Ramadhan (Fleet & Vessel) & Penjadwalan Coaching GROW",
        time: "09:15 AM",
        body: `<p>Yth. GM,</p><p><strong>Fikri Ramadhan</strong> unggul di <em>Driving Execution</em> (4), namun perlu penguatan di <em>Communication</em> (2) dan <em>Valuing Differences</em> (2). Laksanakan sesi coaching <strong>GROW</strong> bersama Fikri di Live Chat (slot akhir).</p>`
      },
      {
        id: 5, caseCode: "Case 3", quadrant: "KUADRAN IV • MINIMIZE / LATER", quadrantType: "q4",
        from: "Rudi Hartono — VP Port Robotics <rudi.hartono@samudra.nr>",
        senderName: "Rudi Hartono (VP Robotics)",
        role: "Port Technology Update",
        subject: "Update 3 Proyek Teknologi (Yard Visibility Platform, ShorePower 2.0, AutoCrane AI)",
        time: "09:30 AM",
        body: `<p>Yth. GM,</p><p>Update 3 proyek otomasi pelabuhan (salah satunya belum mencapai target efisiensi energi 20%). Mohon tanggapan pilot di dermaga/gudang berikat serta penegasan disiplin input <strong>PortTwinSync</strong>.</p>`
      }
    ],
    chats: [
      { id: 0, partnerName: "Ardiansyah", role: "Manager Customs & Inland (Chat 1 • Kuadran III)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Pak/Bu GM, kenalan saya di panitia Forum Maritim S24 membocorkan peluang sponsor layanan ExpressRoRo gratis. Boleh saya ajukan langsung sekarang?", followUp: "Baik Pak/Bu, saya pahami etika informasi, wewenang Commercial, dan kapasitas ExpressRoRo yang diprioritaskan untuk klien berbayar." },
      { id: 1, partnerName: "Tiara Kusuma", role: "Commercial & Branding Team (Chat 2 • Kuadran III — 3 Tahap)", quadrant: "KUADRAN III • QUICK RESPONSE", opening: "Halo Pak/Bu GM! Untuk kajian branding SAMUDRA LOGISTIK (3 tahap): Pertanyaan 1, apa kekuatan utama Samudra dari sisi Terminal & Supply Chain?", followUp: "Terima kasih! Pertanyaan 2: Data objektif apa dasarnya? Dan Pertanyaan 3: Kelemahan operasional apa yang sedang dibenahi?" },
      { id: 2, partnerName: "Hendra Wijaya", role: "AutoCrane Operations Lead (Chat 3 • Kuadran I)", quadrant: "KUADRAN I • DO FIRST", opening: "Halo Pak/Bu GM, terkait 3 batch data yang hilang di PortTwinSync, apakah tim shift boleh isi angka perkiraan dulu supaya cepat beres?", followUp: "Siap Pak/Bu, tanpa rekayasa data riil, tuntas 48 jam bersama Capt. Doni & Mila Kartini." },
      { id: 3, partnerName: "Fikri Ramadhan", role: "Manager Fleet & Vessel (Chat 4 • Kuadran II GROW)", quadrant: "KUADRAN II • SCHEDULE (SLOT AKHIR)", opening: "Halo Pak/Bu GM, saya siap berdiskusi di sesi coaching GROW hari ini.", followUp: "Saya akui arahan ke para Lead kadang terlalu panjang dan saya belum sempat ikut training kepemimpinan." }
    ],
    formTemplates: [
      {
        id: "tpl-samudra-1", title: "Template 1 (Case 1): Analisis Proyek Pro-Bono Pesisir & Rencana 1 Bulan", subtitle: "Opsi 1 Cold-Port Nelayan (6 Bln) vs Opsi 2 ExpressRoRo Gratis (3 Bln) & jadwal Minggu 1–4.",
        sections: [
          { heading: "A. Perbandingan Opsi Proyek Pro-Bono", type: "comparison", col1Title: "Opsi 1: Cold-Port Nelayan (6 Bln)", col2Title: "Opsi 2: ExpressRoRo Gratis (3 Bln)", rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[0].rows },
          { heading: "B. Rencana Kerja Persiapan 1 Bulan", type: "grid", columns: ["Minggu", "Rincian Kegiatan", "Prioritas", "PIC Utama"], rows: AMBOJA_FULL_SUITE.formTemplates[0].sections[1].rows }
        ]
      },
      {
        id: "tpl-samudra-2", title: "Template 2 (Case 6): Rencana Evaluasi Kepuasan CSR Nelayan & UMKM", subtitle: "Lengkapi 8 komponen rencana evaluasi untuk VP Human Capital.",
        sections: [{ heading: "Matriks Evaluasi CSR HC", type: "kv", rows: AMBOJA_FULL_SUITE.formTemplates[1].sections[0].rows }]
      }
    ],
    callPartner: "Kapten Suryo Wibowo — AVP of Terminal & Supply Chain (SAMUDRA LOGISTIK)",
    callPrompt: "Halo, saya Kapten Suryo Wibowo. Kita menghadapi kekurangan muat 450 unit PacificLine, lapangan melewati batas 3B, dan hilangnya 3 batch log PortTwinSync dalam 48 jam. Bagaimana urutan prioritas dan pembagian PIC Anda?",
    docTitle: "Ringkasan Operasional Terminal SAMUDRA LOGISTIK — Matriks Eisenhower",
    docBrief: "Data Aktual: PacificLine kurang 450 unit (terlambat 5 hari), Yard > 3B; PortTwinSync hilang 3 batch (48 jam, tanpa CC); kapasitas ExpressRoRo di bawah target B2B.",
    hints: AMBOJA_FULL_SUITE.aiHints,
    keywords: ["450", "3b", "pacificline", "porttwinsync", "48 jam", "cold-port", "expressroro", "grow", "eisenhower", "imdg"]
  });

  window.SIMETA_FULL_INBASKET_SUITES = {
    bod3: [AMBOJA_FULL_SUITE, NUSAENERGA_FULL_SUITE, VITALIS_FULL_SUITE, SAMUDRA_FULL_SUITE],
    bod4: [
      { ...AMBOJA_FULL_SUITE, id: "amboja4-full-inbasket", title: "[VERSI LENGKAP • AMBOJA] In-Basket AVP of Earth Operation (6 Case, 4 Chat, 2 Formulir)" },
      { ...NUSAENERGA_FULL_SUITE, id: "nusa4-full-inbasket", title: "[VERSI LENGKAP • NUSAENERGA] In-Basket AVP of Grid & Storage (6 Case, 4 Chat, 2 Formulir)" },
      { ...VITALIS_FULL_SUITE, id: "vitalis4-full-inbasket", title: "[VERSI LENGKAP • VITALIS MEDIKA] In-Basket AVP of Clinical & Biopharma (6 Case, 4 Chat, 2 Formulir)" },
      { ...SAMUDRA_FULL_SUITE, id: "samudra4-full-inbasket", title: "[VERSI LENGKAP • SAMUDRA LOGISTIK] In-Basket AVP of Terminal & Supply Chain (6 Case, 4 Chat, 2 Formulir)" }
    ]
  };
})();
