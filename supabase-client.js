(function () {
  const SUPABASE_URL = "https://lufavzlmsqrhuzrfwhvk.supabase.co";
  const SUPABASE_KEY = "sb_publishable_idw8C3YDM5XL3MAVYnamfg_1MGK4g9g";

  const BASE_HEADERS = {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + SUPABASE_KEY,
    "Content-Type": "application/json"
  };

  // Pure JS SHA-256 fallback (berfungsi di file:// maupun HTTP/HTTPS)
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    var mathPow = Math.pow;
    var maxWord = mathPow(2, 32);
    var lengthProperty = "length";
    var i, j;
    var result = "";
    var words = [];
    var asciiBitLength = ascii[lengthProperty] * 8;
    var hash = (sha256Fallback.h = sha256Fallback.h || []);
    var k = (sha256Fallback.k = sha256Fallback.k || []);
    var primeCounter = k[lengthProperty];
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;
    for (j = 0; j < words[lengthProperty]; ) {
      var w = words.slice(j, (j += 16));
      var oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15],
          w2 = w[i - 2];
        var a = hash[0],
          e = hash[4];
        var temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        var temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashPassword(plain) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const enc = new TextEncoder().encode(plain);
        const buf = await window.crypto.subtle.digest("SHA-256", enc);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch {
        // fallback below
      }
    }
    const utf8 = unescape(encodeURIComponent(plain));
    return sha256Fallback(utf8);
  }

  async function rest(path, options = {}) {
    const res = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
      ...options,
      headers: { ...BASE_HEADERS, ...(options.headers || {}) }
    });
    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const msg = (data && data.message) || (data && data.hint) || res.statusText || "Request gagal";
      throw new Error(msg);
    }
    return data;
  }

  window.SupabaseService = {
    isReady() {
      return true;
    },

    hashPassword,

    async checkConnection() {
      try {
        await rest("app_users?select=id&limit=1");
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: err.message || "Gagal terhubung ke Supabase" };
      }
    },

    async login(nip, password) {
      try {
        const pwHash = await hashPassword(password);
        const rows = await rest(
          `app_users?select=id,nip,full_name,role,grade,unit,is_active,allow_all_grades,password_hash&nip=eq.${encodeURIComponent(nip.trim())}&limit=1`
        );
        const data = rows && rows[0];
        if (!data) return { ok: false, reason: "NIP / Username tidak ditemukan." };
        if (!data.is_active) return { ok: false, reason: "Akun Anda belum diverifikasi atau sedang dinonaktifkan oleh Admin." };
        if (data.password_hash !== pwHash) return { ok: false, reason: "Password salah." };

        return {
          ok: true,
          user: {
            id: data.id,
            nip: data.nip,
            full_name: data.full_name,
            role: data.role,
            grade: data.grade,
            unit: data.unit,
            allow_all_grades: Boolean(data.allow_all_grades)
          }
        };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async createUser({ nip, full_name, password, role = "pegawai", grade = "BOD-4", unit = "Underwriting", is_active = true, allow_all_grades = false }) {
      try {
        const pwHash = await hashPassword(password);
        const rows = await rest("app_users", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify([{ nip: nip.trim(), full_name: full_name.trim(), password_hash: pwHash, role, grade, unit, is_active, allow_all_grades }])
        });
        return { ok: true, user: rows && rows[0] };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async fetchAllUsers() {
      try {
        const data = await rest("app_users?select=id,created_at,nip,full_name,role,grade,unit,is_active,allow_all_grades&order=created_at.desc");
        return { ok: true, data: data || [] };
      } catch (err) {
        return { ok: false, data: [], reason: err.message };
      }
    },

    async updateUser(id, fields) {
      try {
        const payload = { ...fields };
        if (payload.password) {
          payload.password_hash = await hashPassword(payload.password);
          delete payload.password;
        }
        await rest(`app_users?id=eq.${encodeURIComponent(id)}`, {
          method: "PATCH",
          body: JSON.stringify(payload)
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async deleteUser(id) {
      try {
        await rest(`app_users?id=eq.${encodeURIComponent(id)}`, {
          method: "DELETE"
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async saveResult(entry) {
      try {
        const data = await rest("assessment_results", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify([
            {
              participant_name: entry.participantName || "Anonim",
              participant_nip: entry.participantNip || "-",
              grade: entry.grade,
              unit: entry.unit,
              score: entry.score,
              status: entry.status,
              details: entry.details || []
            }
          ])
        });
        return { ok: true, data };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async fetchResults(limit = 50, nipFilter = null) {
      try {
        let q = `assessment_results?select=*&status=neq.PRE_ASSESSMENT_PROGRESS&status=neq.MEDIA_RECORDING&status=neq.ACTIVITY_LOG&order=created_at.desc&limit=${limit}`;
        if (nipFilter) q += `&participant_nip=eq.${encodeURIComponent(nipFilter)}`;
        const data = await rest(q);
        return { ok: true, data: data || [] };
      } catch (err) {
        return { ok: false, data: [], reason: err.message };
      }
    },

    async logActivity({ nip, fullName, role = "pegawai", grade = "-", unit = "-", category = "SYSTEM", action = "", detail = "", meta = null }) {
      const ua = (navigator && navigator.userAgent) || "";
      const isMobile = /Android|iPhone|iPad|Mobile/i.test(ua);
      const browser = /Edg\//i.test(ua)
        ? "Edge"
        : /Chrome\//i.test(ua)
        ? "Chrome"
        : /Firefox\//i.test(ua)
        ? "Firefox"
        : /Safari\//i.test(ua)
        ? "Safari"
        : "Browser";
      const device = `${isMobile ? "Mobile" : "Desktop"} • ${browser}`;
      const nowIso = new Date().toISOString();
      const detailsPayload = {
        category: String(category || "SYSTEM").toUpperCase(),
        action: String(action || "Aktivitas"),
        detail: String(detail || ""),
        role: String(role || "pegawai"),
        device,
        meta: meta || null,
        timestamp: nowIso
      };

      try {
        const localKey = "simeta_activity_logs_local_v1";
        const prev = JSON.parse(localStorage.getItem(localKey) || "[]");
        prev.unshift({
          id: `loc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          created_at: nowIso,
          participant_nip: String(nip || "-"),
          participant_name: String(fullName || "Anonim"),
          grade: String(grade || "-"),
          unit: String(unit || "-"),
          status: "ACTIVITY_LOG",
          details: detailsPayload
        });
        localStorage.setItem(localKey, JSON.stringify(prev.slice(0, 120)));
      } catch {}

      try {
        await rest("assessment_results", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify([
            {
              participant_name: String(fullName || "Anonim"),
              participant_nip: String(nip || "-"),
              grade: String(grade || "-"),
              unit: String(unit || "-"),
              score: 0,
              status: "ACTIVITY_LOG",
              details: detailsPayload
            }
          ])
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async fetchActivityLogs(limit = 300) {
      try {
        const q = `assessment_results?select=*&status=eq.ACTIVITY_LOG&order=created_at.desc&limit=${limit}`;
        const data = await rest(q);
        return { ok: true, data: data || [] };
      } catch (err) {
        let local = [];
        try {
          local = JSON.parse(localStorage.getItem("simeta_activity_logs_local_v1") || "[]");
        } catch {}
        return { ok: false, data: local, reason: err.message };
      }
    },

    async fetchPreProgressEvents(limit = 100, nipFilter = null) {
      try {
        let q = `assessment_results?select=*&status=eq.PRE_ASSESSMENT_PROGRESS&order=created_at.desc&limit=${limit}`;
        if (nipFilter) q += `&participant_nip=eq.${encodeURIComponent(nipFilter)}`;
        const data = await rest(q);
        return { ok: true, data: data || [] };
      } catch (err) {
        return { ok: false, data: [], reason: err.message };
      }
    },

    async fetchUserCompleteHistory(nipFilter = null, limit = 80) {
      try {
        let resQ = `assessment_results?select=*&status=neq.PRE_ASSESSMENT_PROGRESS&status=neq.MEDIA_RECORDING&status=neq.ACTIVITY_LOG&order=created_at.desc&limit=${limit}`;
        let preQ = `assessment_results?select=*&status=eq.PRE_ASSESSMENT_PROGRESS&order=created_at.desc&limit=60`;
        let medQ = `assessment_results?select=*&status=eq.MEDIA_RECORDING&order=created_at.desc&limit=60`;
        if (nipFilter) {
          const enc = encodeURIComponent(nipFilter);
          resQ += `&participant_nip=eq.${enc}`;
          preQ += `&participant_nip=eq.${enc}`;
          medQ += `&participant_nip=eq.${enc}`;
        }

        const [formalRows, preRows, medRows] = await Promise.all([
          rest(resQ).catch(() => []),
          rest(preQ).catch(() => []),
          rest(medQ).catch(() => [])
        ]);

        const unified = [];
        const formalTitles = new Set();

        // 1. Formal assessment_results entries
        (formalRows || []).forEach((row) => {
          const d = row && row.details && !Array.isArray(row.details) ? row.details : null;
          const title = (d && d.scenarioTitle) || row.unit || "Simulasi Assessment";
          formalTitles.add(`${row.participant_nip}|${title.toLowerCase()}`);
          unified.push({
            id: row.id,
            created_at: row.created_at,
            date: new Date(row.created_at).toLocaleString("id-ID"),
            participantName: row.participant_name,
            participantNip: row.participant_nip,
            grade: row.grade,
            unit: row.unit,
            scenarioId: (d && d.scenarioId) || "",
            scenarioTitle: title,
            compositeBars: d && d.compositeBars ? d.compositeBars : row.score ? +(row.score / 20).toFixed(2) : null,
            score: Number(row.score) || 0,
            status: row.status || "Selesai",
            details: row.details,
            recordOrigin: "formal"
          });
        });

        // 2. Recover completed Pre-Assessment instruments (SIMETA-5P / OCEAN & PPK STAR & SIMETA-Kog)
        // Take latest non-cleared checkpoint per (nip, grade)
        const latestPreMap = new Map();
        (preRows || []).forEach((row) => {
          const d = row && row.details && typeof row.details === "object" ? row.details : null;
          if (!d || d.cleared) return;
          const key = `${row.participant_nip}|${row.grade}`;
          if (!latestPreMap.has(key)) latestPreMap.set(key, row);
        });

        latestPreMap.forEach((row) => {
          const d = row.details || {};
          const fr = d.flowResults || {};
          const pre = d.preAssessment || {};
          const pf = d.preFlow || {};

          // 2a. CAP STAR Interview
          if (typeof fr.cap === "number" && fr.cap > 0) {
            const capScore = Math.round(fr.cap);
            const tel = Array.isArray(fr.capTelemetry) ? fr.capTelemetry : [];
            const capTitle = "CAP — Career Achievement Portfolio (STAR)";
            if (!formalTitles.has(`${row.participant_nip}|${capTitle.toLowerCase()}`)) {
              const strengths = [];
              const shortcomings = [];
              const concreteImprovements = [];
              const workBreakdown = [];

              tel.forEach((t, idx) => {
                const sc = Number(t.score) || 0;
                const words = Number(t.words) || 0;
                const comp = t.competency || `Kompetensi #${idx + 1}`;
                const sTag = words >= 35 ? "✓ Ada" : "✗ Kurang dalam";
                const aTag = t.hasFirstPerson ? "✓ Peran 'Saya' jelas" : "✗ Masih 'kami'/pasif";
                const rTag = t.hasResultWord ? "✓ Dampak disebut" : "✗ Dampak belum eksplisit";
                const nTag = t.hasNumbers ? "✓ Ada metrik angka" : "✗ Tanpa angka/%, Rp, SLA";

                workBreakdown.push({
                  item: `Soal ${idx + 1}: ${comp}`,
                  score: sc,
                  detail: `${words} kata • Kepemilikan: ${aTag} • Angka: ${nTag} • Dampak: ${rTag}`,
                  status: sc >= 80 ? "Kuat" : sc >= 70 ? "Memadai" : "Perlu Penguatan"
                });

                if (sc >= 75) {
                  strengths.push(
                    `<strong>[${comp} — ${sc}/100]</strong> Narasi reflektif terstruktur (${words} kata)${t.hasFirstPerson ? ", kepemilikan aksi pribadi ('Saya') tegas" : ""}${t.hasResultWord ? ", dan hasil/dampak perubahan tersampaikan." : "."}`
                  );
                } else {
                  shortcomings.push(
                    `<strong>[${comp} — ${sc}/100]</strong> Skor masih di bawah patokan BARS kuat (≥80) karena panjang/kedalaman bukti (${words} kata) atau kelengkapan komponen STAR belum optimal.`
                  );
                }

                const gaps = [];
                if (!t.hasNumbers) gaps.push("belum mencantumkan angka dampak terukur (%, Rp, waktu SLA, atau jumlah kasus)");
                if (!t.hasResultWord) gaps.push("bagian Result/dampak akhir belum ditulis secara eksplisit");
                if (!t.hasFirstPerson) gaps.push("peran pribadi ('Saya memutuskan / Saya memimpin / Saya merancang') masih kalah dominan dibanding kata 'kami/tim'");
                if (words < 75) gaps.push(`uraian masih tergolong ringkas (${words} kata; target ideal ≥ 110 kata)`);

                if (gaps.length) {
                  shortcomings.push(`<strong>[${comp} — ${sc}/100]</strong> Kekurangan terdeteksi: ${gaps.join("; ")}.`);
                }

                if (!t.hasNumbers || !t.hasResultWord) {
                  const isCoach = /coach|valu|mentor|kembang|difference|tim/i.test(comp);
                  const isCust = /cust|mitra|partner|pelanggan|stakeholder/i.test(comp);
                  const sampleExample = isCoach
                    ? `"Dampaknya, anggota tim yang dibina meningkat produktivitasnya 35%, tingkat kesalahan proses turun dari 8% ke < 1,5% dalam 2 bulan, dan 2 staf siap naik peran."`
                    : isCust
                    ? `"Dampaknya, SLA respons mitra dipercepat dari 5 hari menjadi 36 jam, tingkat retensi/kepuasan mitra mencapai 95%, dan kontribusi premi meningkat +18% (Rp 2,4 Miliar)."`
                    : `"Dampaknya, SLA penyelesaian turun dari 10 hari menjadi 4 hari (percepatan 60%), risiko tertunda berkurang Rp 1,8 Miliar dalam 2 kuartal, dan SOP baru diadopsi lintas unit."`;
                  concreteImprovements.push(
                    `<strong>[${comp}]</strong> Tambahkan 1–2 kalimat penutup bertipe Result terukur. <em>Contoh BARS 4.5–5.0:</em> ${sampleExample}`
                  );
                } else if (!t.hasFirstPerson || words < 95) {
                  concreteImprovements.push(
                    `<strong>[${comp}]</strong> Pertajam porsi Action pribadi dengan kata kerja aktif ('Saya memetakan...', 'Saya menegosiasikan...') dan jelaskan 1 hambatan terberat serta cara mengatasinya.`
                  );
                }
              });

              if (!strengths.length) strengths.push(`Menyelesaikan ${tel.length || "seluruh"} butir instrumen CAP STAR dengan skor ${capScore}/100.`);
              if (!shortcomings.length) shortcomings.push("Tidak ada kelemahan struktural mayor; tantangan berikutnya adalah menjaga konsistensi bukti kuantitatif di level strategis lintas unit.");
              if (!concreteImprovements.length) concreteImprovements.push("Pertahankan pola STAR lengkap (Situation 15%, Task 15%, Action pribadi 50%, Result berangka 20%) untuk setiap kompetensi.");

              const tipsAndTricks = [
                {
                  title: "Gunakan Formula Porsi 15-15-50-20 pada Setiap Soal CAP",
                  tip: "Alokasikan ~15% untuk konteks/krisis (Situation), ~15% target tanggung jawab Anda (Task), ~50% langkah taktis pribadi ('Saya melakukan...') beserta alasan keputusan (Action), dan ~20% hasil terukur before-after (Result)."
                },
                {
                  title: "Wajib Sertakan Angka Konkret (Before → After)",
                  tip: "Asesor DDI menilai bukti bukan niat. Hindari kalimat umum seperti 'kinerja tim meningkat pesat'. Ganti menjadi angka: 'tunggakan turun 42% dari Rp 4,5M ke Rp 2,6M dalam 6 minggu'."
                },
                {
                  title: "Hindari Efek 'Kami-isme' & Kelola Timer",
                  tip: "Jangan biarkan timer 60 menit habis dalam kondisi idle (yang berisiko menyimpan skor 0). Tulis poin STAR utama terlebih dahulu di awal, lalu perhalus detail angka di akhir."
                }
              ];

              unified.push({
                id: `pre-cap-${row.id}`,
                created_at: row.created_at,
                date: pf.capEnd && pf.capEnd !== "-" ? pf.capEnd : new Date(row.created_at).toLocaleString("id-ID"),
                participantName: row.participant_name,
                participantNip: row.participant_nip,
                grade: row.grade,
                unit: row.unit,
                scenarioId: `pre-cap-${row.grade}`,
                scenarioTitle: capTitle,
                compositeBars: +(capScore / 20).toFixed(2),
                score: capScore,
                status: capScore >= 80 ? "Siap (Sangat Baik)" : capScore >= 70 ? "Cukup Siap" : "Perlu Penguatan",
                details: {
                  type: "pre_cap",
                  scenarioTitle: capTitle,
                  compositeBars: +(capScore / 20).toFixed(2),
                  scores: tel.map((t) => ({ label: t.competency, score: t.score })),
                  capTelemetry: tel,
                  workBreakdown,
                  strengths,
                  shortcomings,
                  concreteImprovements,
                  improvements: concreteImprovements,
                  tipsAndTricks
                },
                recordOrigin: "pre_assessment"
              });
            }
          }

          // 2b. Tes Kepribadian 5-Dimensi (SIMETA-5P / OCEAN)
          if (fr.personality && typeof fr.personality.overall === "number") {
            const pScore = Math.round(fr.personality.overall);
            const dims = fr.personality.dimensions || {};
            const persTitle = "Tes Kepribadian 5-Dimensi — SIMETA-5P (OCEAN)";
            if (!formalTitles.has(`${row.participant_nip}|${persTitle.toLowerCase()}`)) {
              const sortedDims = Object.entries(dims).sort((a, b) => b[1] - a[1]);
              const dimDescriptions = {
                Openness: "Keterbukaan pada ide baru, pemikiran strategis, dan adaptabilitas inovasi",
                Conscientiousness: "Ketelitian eksekusi, kedisiplinan terhadap target, tata kelola, dan keandalan",
                Extraversion: "Inisiatif komunikasi asertif, energi menggerakkan orang lain, dan visibilitas kepemimpinan",
                Agreeableness: "Empati, kolaborasi lintas fungsi, serta pengelolaan harmoni pemangku kepentingan",
                "Emotional Stability": "Ketenangan menghadapi tekanan krisis, regulasi emosi, dan konsistensi keputusan"
              };

              const workBreakdown = Object.entries(dims).map(([k, v]) => {
                const num = Number(v) || 0;
                return {
                  item: k,
                  score: num,
                  detail: dimDescriptions[k] || "Dimensi kepribadian kerja eksekutif",
                  status: num >= 78 ? "Modal Kekuatan" : num >= 65 ? "Seimbang" : "Area Fokus"
                };
              });

              const topDims = sortedDims.slice(0, 2).map(
                ([k, v]) => `<strong>${k} (${v}/100)</strong> — menjadi modal utama dalam gaya kerja (${dimDescriptions[k] || "kompetensi perilaku"}).`
              );
              const lowDim = sortedDims.length ? sortedDims[sortedDims.length - 1] : null;
              const topDim = sortedDims.length ? sortedDims[0] : null;
              const focusLabel = pre.focusArea || (lowDim ? lowDim[0] : "");

              const shortcomings = [];
              if (lowDim) {
                shortcomings.push(
                  `<strong>Dimensi Terendah: ${lowDim[0]} (${lowDim[1]}/100)</strong> — di bawah dimensi lainnya; dalam simulasi tekanan tinggi, ini berisiko membuat perilaku positif Anda kurang terlihat atau terasa ragu-ragu bagi asesor/stakeholder.`
                );
              }
              if (topDim && lowDim && topDim[1] - lowDim[1] >= 20) {
                shortcomings.push(
                  `<strong>Ketimpangan Gaya Kerja (Gap ${topDim[1] - lowDim[1]} poin):</strong> ${topDim[0]} sangat tinggi (${topDim[1]}) sementara ${lowDim[0]} lebih rendah (${lowDim[1]}) — risiko <em>blind spot</em>: cenderung kuat di analisis/perencanaan pribadi namun kurang ekspresif memengaruhi audiens atau mendelegasikan secara verbal.`
                );
              }
              if (!shortcomings.length) {
                shortcomings.push("Profil cenderung merata; tetap waspadai skenario konflik di mana dimensi terendah diuji secara ekstrem.");
              }

              const concreteImprovements = [];
              if (focusLabel === "Extraversion" || (lowDim && lowDim[0] === "Extraversion")) {
                concreteImprovements.push(
                  "<strong>Konkret pada Live Call & Chat Virtual Office:</strong> Jangan menunggu dipancing stakeholder. Buka panggilan dalam 10 detik pertama dengan 3 poin sikap tegas ('Saya putuskan langkah A, target B, PIC C'), lalu ajukan pertanyaan penutup untuk mengunci komitmen lawan bicara."
                );
              } else if (focusLabel) {
                concreteImprovements.push(
                  `<strong>Konkret pada Area Fokus ${focusLabel}:</strong> Terjemahkan dimensi ${focusLabel} ke perilaku yang bisa diamati asesor dalam tulisan Email/Docs dan nada bicara Live Call (bukan hanya niat internal).`
                );
              }
              concreteImprovements.push(
                "Saat merespons krisis di Virtual Office, seimbangkan ketelitian analitis (Conscientiousness) dengan komunikasi persuasif yang eksplisit menyebutkan alasan bisnis dan ajakan kolaborasi."
              );

              const tipsAndTricks = [
                {
                  title: "Jawab Konsisten Berbasis Perilaku Kerja Nyata",
                  tip: "Tes OCEAN bukan mencari skor 100 di semua dimensi, melainkan konsistensi profil kepemimpinan. Hindari menjawab ekstrem secara acak karena indikator konsistensi membaca pola antar butir."
                },
                {
                  title: "Waspadai Over-Strength (Kelebihan yang Berlebihan)",
                  tip: "Skor Openness & Conscientiousness yang sangat tinggi (≥85) adalah aset besar bila diimbangi Extraversion aktif — dalam simulasi, pastikan gagasan brilian Anda selalu dikomunikasikan dengan struktur eksekutif yang ringkas."
                }
              ];

              unified.push({
                id: `pre-ocean-${row.id}`,
                created_at: row.created_at,
                date: pf.diveEnd && pf.diveEnd !== "-" ? pf.diveEnd : new Date(row.created_at).toLocaleString("id-ID"),
                participantName: row.participant_name,
                participantNip: row.participant_nip,
                grade: row.grade,
                unit: row.unit,
                scenarioId: `pre-ocean-${row.grade}`,
                scenarioTitle: persTitle,
                compositeBars: +(pScore / 20).toFixed(2),
                score: pScore,
                status: "Profil Terbentuk",
                details: {
                  type: "pre_personality",
                  scenarioTitle: persTitle,
                  compositeBars: +(pScore / 20).toFixed(2),
                  oceanDimensions: dims,
                  focusArea: focusLabel,
                  scores: Object.entries(dims).map(([k, v]) => ({ label: k, score: v })),
                  workBreakdown,
                  strengths: topDims.length ? topDims : [`Profil kepribadian kerja terbentuk dengan skor komposit ${pScore}/100.`],
                  shortcomings,
                  concreteImprovements,
                  improvements: concreteImprovements,
                  tipsAndTricks
                },
                recordOrigin: "pre_assessment"
              });
            }
          }

          // 2c. Cognitive / Psychometric
          if (typeof fr.psychometric === "number" && fr.psychometric > 0) {
            const psyScore = Math.round(fr.psychometric);
            const psyTitle = "Tes Kognitif & Psikometri";
            unified.push({
              id: `pre-psy-${row.id}`,
              created_at: row.created_at,
              date: new Date(row.created_at).toLocaleString("id-ID"),
              participantName: row.participant_name,
              participantNip: row.participant_nip,
              grade: row.grade,
              unit: row.unit,
              scenarioId: `pre-psy-${row.grade}`,
              scenarioTitle: psyTitle,
              compositeBars: +(psyScore / 20).toFixed(2),
              score: psyScore,
              status: psyScore >= 75 ? "Memenuhi Standar" : "Perlu Latihan",
              details: {
                type: "pre_psychometric",
                scenarioTitle: psyTitle,
                scores: [{ label: "Skor Kognitif / Psikometri", score: psyScore }],
                workBreakdown: [{
                  item: "Tes Kognitif & Penalaran Eksekutif",
                  score: psyScore,
                  detail: `Capaian akurasi dan kecepatan penalaran analitis di bawah batas waktu (${psyScore}/100).`,
                  status: psyScore >= 75 ? "Memenuhi Standar" : "Perlu Penguatan"
                }],
                strengths: [`Menyelesaikan tes kognitif dengan capaian ${psyScore}/100.`],
                shortcomings: [psyScore < 75 ? "Kecepatan & akurasi penalaran numerik/logika di bawah tekanan waktu masih di bawah patokan ≥ 75." : "Perlu menjaga ketelitian pada soal pengecoh data multi-variabel."],
                concreteImprovements: ["Latih teknik eliminasi cepat pada soal deret numerik/silogisme dan dahulukan soal berpoin jelas saat waktu tersisa < 3 menit."],
                improvements: ["Terus latih kecepatan penalaran numerik & verbal berbasis batas waktu."]
              },
              recordOrigin: "pre_assessment"
            });
          }
        });

        // 3. Recover archived PortrAI / Virtual Office Call sessions from MEDIA_RECORDING
        // Deduplicate progressive snapshots by (nip + activity + calendar day), keeping longest/latest
        const mediaSessionMap = new Map();
        (medRows || []).forEach((row) => {
          const d = row && row.details && typeof row.details === "object" ? row.details : {};
          const rawAct = String(d.activity || "Simulasi Virtual Office").trim();
          const cleanTitle = rawAct.replace(/^(?:PortrAI|Virtual\s+Office)\s+Call\s*[—–-]\s*/i, "").trim();
          const dayKey = String(row.created_at || "").slice(0, 10);
          const mKey = `${row.participant_nip}|${cleanTitle.toLowerCase()}|${dayKey}`;
          const prev = mediaSessionMap.get(mKey);
          const curLen = (d.transcript || "").length + (Number(d.durationSec) || 0);
          const prevLen = prev ? ((prev.details && prev.details.transcript) || "").length + (Number(prev.details && prev.details.durationSec) || 0) : -1;
          if (!prev || curLen >= prevLen) {
            mediaSessionMap.set(mKey, { row, cleanTitle });
          }
        });

        mediaSessionMap.forEach(({ row, cleanTitle }) => {
          if (formalTitles.has(`${row.participant_nip}|${cleanTitle.toLowerCase()}`)) return;
          const d = row.details || {};
          const ai = d.aiMetrics || {};
          const transcript = String(d.transcript || "").trim();
          const durSec = Number(d.durationSec) || 0;
          const pickup = ai.pickupDelaySec !== undefined ? Number(ai.pickupDelaySec) : null;
          const words = transcript ? transcript.split(/\s+/).filter(Boolean).length : 0;
          const turns = Number(ai.turns) > 0 ? Number(ai.turns) : (words > 0 ? 1 : 0);

          // Dynamic substance analysis from ACTUAL transcript (no hardcoded scenario text)
          const numMatches = (transcript.match(/\b\d+(?:[.,]\d+)?\s*(?:%|persen|kota|cabang|orang|tim|hari|minggu|bulan|juta|miliar|ribu|jam|poin)?\b/gi) || [])
            .map((x) => x.trim())
            .filter((x, i, a) => x && a.indexOf(x) === i)
            .slice(0, 6);
          const hasSharingOrBudget = /anggaran|biaya|budget|efisien|sharing|komisi|porsi|bagi\s*hasil|mitra|negosiasi|margin|revenue|profit/i.test(transcript);
          const hasPicOrDelegation = /pic|kepala|manajer|tim\s+\w+|delegasi|tunjuk|penanggung\s*jawab|koordinasi|atasan|direksi|pemasaran|operasional|klaim|underwriting/i.test(transcript);
          const hasGovernanceOrEval = /evaluasi|monitoring|mingguan|bulanan|kpi|target|sla|sop|risiko|mitigasi|audit|laporan|laporkan|kepatuhan|regulasi/i.test(transcript);
          const hasDataOrPriority = /data|historis|analisis|prioritas|fokus|pilot|uji\s*coba|bertahap|tahap|segment|kota|cabang|beban\s*kerja|workload/i.test(transcript);
          const hasEmpathyOrComms = /terima kasih|mohon|kendala|masukan|apresiasi|semangat|dukungan|bersama|keseimbangan|burnout|sepakat|baik/i.test(transcript);
          const hasConcreteDeadline = /hari ini|besok|pekan ini|minggu depan|kuartal|q[1-4]|jam\s*\d|pukul\s*\d|tanggal\s*\d|\b\d+\s*(?:hari|jam)\s*(?:kerja|ke depan)?\b/i.test(transcript);

          // Compute objective score if row.score was 0 in legacy/in-progress recording
          let derivedScore = Number(row.score) || 0;
          if (derivedScore <= 0) {
            let s = 64;
            if (pickup !== null && pickup <= 8) s += 6;
            else if (pickup !== null && pickup <= 15) s += 3;
            if (words >= 80) s += 7;
            else if (words >= 35) s += 4;
            if (turns >= 3) s += 4;
            else if (turns >= 2) s += 2;
            if (numMatches.length) s += 4;
            if (hasPicOrDelegation) s += 4;
            if (hasGovernanceOrEval) s += 4;
            if (hasSharingOrBudget || hasDataOrPriority) s += 3;
            derivedScore = Math.min(89, s);
          }

          const workBreakdown = [
            {
              item: "Kanal Telepon Masuk (Live Call)",
              score: pickup !== null && pickup <= 8 ? 86 : 74,
              detail: `Durasi ${durSec} detik • ${turns} putaran bicara • ${words} kata terekam${pickup !== null ? ` • Angkat panggilan ${pickup} detik` : ""}`,
              status: turns >= 3 && words >= 60 ? "Aktif & Terjaga" : "Perlu Pendalaman"
            },
            {
              item: "Substansi & Arahan Keputusan Lisan",
              score: derivedScore,
              detail: `Angka/parameter: ${numMatches.length ? numMatches.join(", ") : "Tidak terdeteksi"} • PIC/Delegasi: ${hasPicOrDelegation ? "Ada" : "Belum"} • Evaluasi/KPI: ${hasGovernanceOrEval ? "Ada" : "Belum"}`,
              status: derivedScore >= 80 ? "Cukup Baik" : "Belum Lengkap"
            },
            {
              item: "Kanal Tertulis (Email, Chat, Docs) & Finalisasi Dossier",
              score: 0,
              detail: "Arsip ini hanya berasal dari rekaman panggilan suara (MEDIA_RECORDING); sesi belum difinalisasi hingga tahap 'Selesaikan Assessment & Lihat Laporan' sehingga bukti Email/Chat/Dokumen tidak ikut terkirim.",
              status: "Belum Difinalisasi"
            }
          ];

          const strengths = [
            pickup !== null
              ? `Responsif mengangkat panggilan masuk dalam <strong>${pickup} detik</strong> (memenuhi standar tanggap eksekutif ≤ 10 detik).`
              : "Aktif berpartisipasi dalam koordinasi lisan selama simulasi berlangsung.",
            `Menjaga interaksi lisan selama <strong>${durSec} detik</strong> (${turns} putaran dialog, ${words} kata tercatat) pada skenario <em>${cleanTitle}</em>.`
          ];
          if (numMatches.length) {
            strengths.push(`Menyebutkan parameter/kuantitas konkret dalam arahan lisan: <strong>${numMatches.join(", ")}</strong>.`);
          }
          if (hasDataOrPriority) {
            strengths.push("Menunjukkan penentuan prioritas / pendekatan bertahap berbasis konteks bisnis agar eksekusi lebih terfokus.");
          }
          if (hasPicOrDelegation) {
            strengths.push("Melakukan penunjukan peran/PIC atau jalur eskalasi & koordinasi pimpinan dalam percakapan.");
          }
          if (hasGovernanceOrEval) {
            strengths.push("Memasukkan unsur evaluasi berkala / pelaporan agar pelaksanaan tetap terkendali.");
          }
          if (hasSharingOrBudget) {
            strengths.push("Mempertimbangkan aspek komersial, efisiensi anggaran, atau skema pembagian porsi dengan pemangku kepentingan/mitra.");
          }

          const shortcomings = [];
          if (!hasConcreteDeadline) {
            shortcomings.push("<strong>Belum ada tenggat waktu (SLA/deadline) kalender yang mengikat</strong> (mis. tanggal/pukul pasti pengiriman revisi atau kesepakatan) sehingga akuntabilitas waktu berisiko longgar.");
          }
          if (!hasPicOrDelegation) {
            shortcomings.push("<strong>Penunjukan PIC dan batas wewenang lintas fungsi belum eksplisit</strong> dalam percakapan.");
          }
          if (!hasGovernanceOrEval) {
            shortcomings.push("<strong>Mitigasi risiko, SOP/kepatuhan, dan KPI terukur</strong> belum dijabarkan sebagai pagar pengaman eksekusi.");
          }
          if (!numMatches.length) {
            shortcomings.push("<strong>Kurang dukungan angka kuantitatif</strong> (target pendapatan, batas biaya Rp, rasio, atau tenggat hari) di dalam argumen lisan.");
          }
          if (words < 65) {
            shortcomings.push(`<strong>Kedalaman eksplanasi lisan masih ringkas (${words} kata)</strong> — risiko kehilangan poin probing pada alasan bisnis dan antisipasi keberatan lawan bicara.`);
          }
          shortcomings.push(
            "<strong>Sesi Virtual Office Belum Difinalisasi Penuh:</strong> Catatan ini terekam dari arsip suara Live Call saja, sementara output Email resmi, Chat koordinasi, Dokumen Analisa Bisnis 3-bagian, serta tombol <em>'Selesaikan Assessment'</em> belum tersimpan menjadi Dossier BARS 6-Kompetensi utuh."
          );

          const concreteImprovements = [
            "<strong>Kunci Format 4-W dalam Call (What – Who – When – Measure):</strong> Tutup setiap panggilan dengan rangkuman 15 detik berisi: keputusan inti, PIC pelaksana per unit, tenggat hari & jam pasti, serta angka KPI evaluasi.",
            !hasGovernanceOrEval
              ? "<strong>Tambahkan Pagar Risiko & Kepatuhan:</strong> Selain target bisnis, selalu sebut minimal 1 klausul proteksi risiko/compliance sebelum menyetujui skema mitra atau anggaran."
              : "<strong>Perkuat Angka Proteksi & Alternatif Skenario (Plan B):</strong> Lengkapi rencana evaluasi dengan ambang batas (threshold) KPI — jika target tidak tercapai pada evaluasi mingguan, apa intervensinya.",
            "<strong>Selesaikan Seluruh 4 Kanal hingga Klik 'Selesaikan Assessment':</strong> Pastikan membalas seluruh Email (≥60 kata terstruktur), Chat (konfirmasi tim + eksternal), Telepon (≥3 giliran bicara lengkap), dan mengisi semua 3 kolom Dokumen Analisa sebelum menekan tombol selesai."
          ];

          const tipsAndTricks = [
            {
              title: "Jangan Biarkan Hanya Call yang Terekam — Wajib Klik Finalisasi",
              tip: "Skor utuh Virtual Office menggabungkan Email, Chat, Call, dan Dokumen Analisa Bisnis menjadi 6 kompetensi BARS. Membuka tab saja tanpa mengirim respons tertulis dan menekan 'Selesaikan Assessment' membuat sistem hanya menyimpan jejak rekaman panggilan."
            },
            {
              title: "Gunakan Struktur Keputusan 30 Detik Pertama saat Telepon",
              tip: "Begitu panggilan tersambung: (1) Validasi kendala penelepon dengan empati, (2) Berikan arahan strategis berbasis data dari Booklet/Dokumen Referensi, (3) Kunci PIC, deadline spesifik, dan jadwal eskalasi."
            }
          ];

          unified.push({
            id: `med-arch-${row.id}`,
            created_at: row.created_at,
            date: new Date(row.created_at).toLocaleString("id-ID"),
            participantName: row.participant_name,
            participantNip: row.participant_nip,
            grade: row.grade,
            unit: row.unit,
            scenarioId: cleanTitle.toLowerCase().includes("burnout") ? "gen4-p2" : `arch-${row.id}`,
            scenarioTitle: cleanTitle,
            compositeBars: +(derivedScore / 20).toFixed(2),
            score: derivedScore,
            status: "Arsip Panggilan (Belum Finalisasi Penuh)",
            details: {
              type: "archived_portrai_call",
              scenarioId: cleanTitle.toLowerCase().includes("burnout") ? "gen4-p2" : "",
              scenarioTitle: cleanTitle,
              compositeBars: +(derivedScore / 20).toFixed(2),
              transcript,
              durationSec: durSec,
              pickupDelaySec: pickup,
              turns,
              mediaUrl: d.mediaUrl || null,
              mediaType: d.mediaType || "audio",
              scores: [
                { label: "Responsivitas & Pengendalian Panggilan", score: pickup !== null && pickup <= 8 ? 86 : 74 },
                { label: "Ketajaman Keputusan & Substansi Lisan", score: derivedScore }
              ],
              workBreakdown,
              strengths,
              shortcomings,
              concreteImprovements,
              improvements: concreteImprovements,
              tipsAndTricks,
              scenariosCompleted: [{ id: cleanTitle.toLowerCase().includes("burnout") ? "gen4-p2" : "", title: cleanTitle }]
            },
            recordOrigin: "media_archive"
          });
        });

        unified.sort((a, b) => (new Date(b.created_at).getTime() || 0) - (new Date(a.created_at).getTime() || 0));
        return { ok: true, data: unified };
      } catch (err) {
        return { ok: false, data: [], reason: err.message };
      }
    },

    async uploadMedia(blob, fileName) {
      const safeName = `${Date.now()}_${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const uploadUrl = `${SUPABASE_URL}/storage/v1/object/assessment-media/${safeName}`;
      try {
        const res = await fetch(uploadUrl, {
          method: "POST",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            "Content-Type": blob.type || "video/webm",
            "x-upsert": "true"
          },
          body: blob
        });
        if (res.ok) {
          const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/assessment-media/${safeName}`;
          return { ok: true, url: publicUrl, storage: "cloud" };
        }
      } catch {}

      // Fallback otomatis jika bucket Storage belum dibuat: simpan dataUrl terkompresi (jika <= 2.5MB)
      if (blob.size <= 2.5 * 1024 * 1024) {
        try {
          const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          return { ok: true, url: dataUrl, storage: "inline_db" };
        } catch {}
      }
      return { ok: false, url: null, reason: "Bucket 'assessment-media' belum dibuat di Supabase Storage atau ukuran file > 2.5MB." };
    },

    async saveMediaRecord({ nip, fullName, grade, unit, activity, mediaType, mediaUrl, transcript, durationSec, score, aiMetrics }) {
      const payload = {
        activity,
        mediaType,
        mediaUrl,
        transcript: transcript || "",
        durationSec: durationSec || 0,
        aiMetrics: aiMetrics || null,
        savedAt: new Date().toISOString()
      };
      try {
        const data = await rest("assessment_results", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify([
            {
              participant_name: fullName || "Peserta",
              participant_nip: nip || "-",
              grade: grade || "BOD-5",
              unit: unit || "Umum",
              score: Math.round(score || 0),
              status: "MEDIA_RECORDING",
              details: payload
            }
          ])
        });
        return { ok: true, data };
      } catch (err) {
        return { ok: false, reason: err.message };
      }
    },

    async fetchMediaRecords(limit = 100) {
      try {
        const q = `assessment_results?select=*&status=eq.MEDIA_RECORDING&order=created_at.desc&limit=${limit}`;
        const data = await rest(q);
        return { ok: true, data: data || [] };
      } catch (err) {
        return { ok: false, data: [], reason: err.message };
      }
    },

    async savePreProgress({ nip, fullName, grade, unit, payload }) {
      const storageKey = `simeta_pre_progress_v1_${nip}_${grade}`;
      const record = {
        ...payload,
        updatedAt: Date.now()
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(record));
      } catch {}

      try {
        const scoreVal =
          (record.flowResults && record.flowResults.personality && record.flowResults.personality.overall) ||
          (record.flowResults && typeof record.flowResults.psychometric === "number" ? record.flowResults.psychometric : 0) ||
          (record.flowResults && typeof record.flowResults.cap === "number" ? record.flowResults.cap : 0) ||
          0;
        await rest("assessment_results", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify([
            {
              participant_name: fullName || "Peserta",
              participant_nip: nip || "-",
              grade: grade || "BOD-4",
              unit: unit || "Umum",
              score: Math.round(scoreVal),
              status: "PRE_ASSESSMENT_PROGRESS",
              details: record
            }
          ])
        });
        return { ok: true, savedToDb: true };
      } catch (err) {
        return { ok: true, savedToDb: false, reason: err.message };
      }
    },

    async loadPreProgress(nip, grade) {
      const storageKey = `simeta_pre_progress_v1_${nip}_${grade}`;
      let localData = null;
      try {
        localData = JSON.parse(localStorage.getItem(storageKey) || "null");
      } catch {}

      try {
        const q = `assessment_results?select=details,created_at&participant_nip=eq.${encodeURIComponent(nip)}&grade=eq.${encodeURIComponent(grade)}&status=eq.PRE_ASSESSMENT_PROGRESS&order=created_at.desc&limit=1`;
        const rows = await rest(q);
        const dbData = rows && rows[0] && rows[0].details && typeof rows[0].details === "object" ? rows[0].details : null;

        if (dbData && localData) {
          const best = (dbData.updatedAt || 0) >= (localData.updatedAt || 0) ? dbData : localData;
          if (best.cleared) return { ok: true, data: null };
          try {
            localStorage.setItem(storageKey, JSON.stringify(best));
          } catch {}
          return { ok: true, data: best, source: "db" };
        }
        const chosen = dbData || localData;
        if (!chosen || chosen.cleared) return { ok: true, data: null };
        try {
          localStorage.setItem(storageKey, JSON.stringify(chosen));
        } catch {}
        return { ok: true, data: chosen, source: dbData ? "db" : "local" };
      } catch {
        if (!localData || localData.cleared) return { ok: true, data: null };
        return { ok: true, data: localData, source: "local" };
      }
    },

    async clearPreProgress({ nip, fullName, grade, unit }) {
      const storageKey = `simeta_pre_progress_v1_${nip}_${grade}`;
      try {
        localStorage.removeItem(storageKey);
      } catch {}
      try {
        await rest("assessment_results", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify([
            {
              participant_name: fullName || "Peserta",
              participant_nip: nip || "-",
              grade: grade || "BOD-4",
              unit: unit || "Umum",
              score: 0,
              status: "PRE_ASSESSMENT_PROGRESS",
              details: { cleared: true, updatedAt: Date.now() }
            }
          ])
        });
      } catch {}
    }
  };

  // ======================== REAL-TIME NETWORK SPEED & LATENCY MONITOR ========================
  const netState = {
    cls: navigator.onLine ? "pill-green" : "pill-red",
    label: navigator.onLine ? "Connection: Mengukur..." : "Connection: Terputus",
    rttMs: null,
    detail: ""
  };

  const wifiSvg = `<svg class="lucide-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/></svg>`;

  function syncConnBadges() {
    document.querySelectorAll(".live-conn-badge").forEach((el) => {
      el.className = `pill live-conn-badge ${netState.cls}`;
      el.title = netState.detail || netState.label;
      el.innerHTML = `${wifiSvg} <span>${netState.label}</span>`;
    });
  }

  async function measureNetwork() {
    if (!navigator.onLine) {
      netState.cls = "pill-red";
      netState.label = "Connection: Terputus (Offline)";
      netState.rttMs = null;
      netState.detail = "Perangkat tidak terhubung ke jaringan internet.";
      syncConnBadges();
      return;
    }

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const effType = conn && conn.effectiveType ? conn.effectiveType.toUpperCase() : "";
    const downlink = conn && typeof conn.downlink === "number" ? conn.downlink : null;
    const netTag = effType ? ` • ${effType}` : "";
    const mbpsTag = downlink !== null ? ` (~${downlink} Mbps)` : "";

    const applyRtt = (rtt) => {
      netState.rttMs = rtt;
      netState.detail = `Latensi ping nyata ke server: ${rtt} ms${netTag}${mbpsTag}`;
      if (rtt > 1200 || effType === "2G" || effType === "SLOW-2G") {
        netState.cls = "pill-red";
        netState.label = `Connection: Sangat Lambat (${rtt} ms${netTag})`;
      } else if (rtt >= 450 || effType === "3G" || (downlink !== null && downlink > 0 && downlink < 1.5)) {
        netState.cls = "pill-amber";
        netState.label = `Connection: Lambat (${rtt} ms${netTag})`;
      } else {
        netState.cls = "pill-green";
        netState.label = `Connection: Normal (${rtt} ms${netTag})`;
      }
    };

    const controller = new AbortController();
    const tOut = setTimeout(() => controller.abort(), 8000);
    const t0 = performance.now();
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/app_users?select=id&limit=1`, {
        method: "GET",
        signal: controller.signal,
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        }
      });
      clearTimeout(tOut);
      if (!res.ok) throw new Error("HTTP " + res.status);
      applyRtt(Math.max(1, Math.round(performance.now() - t0)));
    } catch {
      clearTimeout(tOut);
      // Fallback: cek ping ke host halaman sendiri atau gunakan RTT dari browser jika online
      try {
        const t1 = performance.now();
        const fRes = await fetch(window.location.href.split("#")[0], { method: "GET", cache: "no-store" });
        if (fRes.ok) {
          applyRtt(Math.max(1, Math.round(performance.now() - t1)));
          syncConnBadges();
          return;
        }
      } catch {}

      if (conn && typeof conn.rtt === "number" && conn.rtt > 0) {
        applyRtt(conn.rtt);
      } else {
        netState.cls = "pill-amber";
        netState.label = `Connection: Tidak Stabil${netTag}`;
        netState.detail = "Jaringan perangkat aktif namun respon server lambat/terhambat.";
      }
    }
    syncConnBadges();
  }

  window.NetMonitor = {
    badgeHtml() {
      return `<span class="pill live-conn-badge ${netState.cls}" style="border:1px solid currentColor;display:inline-flex;align-items:center;gap:5px;" title="${netState.detail || netState.label}">${wifiSvg} <span>${netState.label}</span></span>`;
    },
    refresh: measureNetwork
  };

  window.addEventListener("online", measureNetwork);
  window.addEventListener("offline", measureNetwork);
  measureNetwork();
  setInterval(measureNetwork, 10000);
})();
