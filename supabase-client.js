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
              const strengths = tel
                .filter((t) => (t.score || 0) >= 75)
                .map((t) => `[${t.competency} — ${t.score}/100] Narasi reflektif kuat (${t.words || 0} kata)${t.hasFirstPerson ? ", peran pribadi ('Saya') jelas" : ""}${t.hasResultWord ? ", serta memuat dampak hasil konkret." : "."}`);
              const improvements = tel
                .filter((t) => !t.hasNumbers || !t.hasResultWord)
                .map((t) => `[${t.competency}] Perkuat kuantifikasi hasil (angka %, Rp, atau SLA) agar menembus BARS Level 4.5–5.0.`);
              if (!strengths.length) strengths.push(`Menyelesaikan instrumen CAP STAR dengan skor baik (${capScore}/100).`);
              if (!improvements.length) improvements.push("Pertahankan struktur STAR yang konsisten dengan metrik dampak bisnis terukur.");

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
                  strengths,
                  improvements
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
              const topDims = sortedDims.slice(0, 2).map(([k, v]) => `<strong>${k} (${v}/100)</strong> — menjadi modal kekuatan utama dalam gaya kepemimpinan & kolaborasi.`);
              const lowDim = sortedDims.length ? sortedDims[sortedDims.length - 1] : null;
              const focusLabel = pre.focusArea || (lowDim ? lowDim[0] : "");
              const improvements = focusLabel
                ? [`<strong>Area Fokus: ${focusLabel}${lowDim ? ` (${lowDim[1]}/100)` : ""}</strong> — latih inisiatif komunikasi asertif, visibilitas di forum lintas unit, dan penyampaian argumen secara proaktif dalam simulasi.`]
                : ["Jaga keseimbangan 5 dimensi kepribadian kerja dalam skenario tekanan tinggi."];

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
                  strengths: topDims.length ? topDims : [`Profil kepribadian kerja terbentuk dengan skor komposit ${pScore}/100.`],
                  improvements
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
                strengths: [`Menyelesaikan tes kognitif dengan capaian ${psyScore}/100.`],
                improvements: ["Terus latih kecepatan penalaran numerik & verbal berbasis batas waktu."]
              },
              recordOrigin: "pre_assessment"
            });
          }
        });

        // 3. Recover archived PortrAI Call / Presentation sessions from MEDIA_RECORDING
        // Deduplicate progressive snapshots by (nip + activity + calendar day), keeping longest/latest
        const mediaSessionMap = new Map();
        (medRows || []).forEach((row) => {
          const d = row && row.details && typeof row.details === "object" ? row.details : {};
          const rawAct = String(d.activity || "Simulasi PortrAI").trim();
          const cleanTitle = rawAct.replace(/^PortrAI\s+Call\s*[—–-]\s*/i, "").trim();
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
          const turns = ai.turns !== undefined ? Number(ai.turns) : 1;
          const words = transcript ? transcript.split(/\s+/).filter(Boolean).length : 0;

          // Compute objective score if row.score was 0 in legacy recording
          let derivedScore = Number(row.score) || 0;
          if (derivedScore <= 0) {
            let s = 68;
            if (pickup !== null && pickup <= 8) s += 6;
            if (words >= 35) s += 6;
            if (/data|historis|beban kerja|workload|timpang tindih|evaluasi|prioritas|ukur/i.test(transcript)) s += 5;
            if (turns >= 2) s += 3;
            derivedScore = Math.min(88, s);
          }

          const strengths = [
            pickup !== null ? `Responsif mengangkat panggilan krisis dalam <strong>${pickup} detik</strong> (standar respons eksekutif ≤ 10 detik).` : "Aktif berpartisipasi dalam koordinasi lisan simulasi.",
            `Menyampaikan arahan penataan ulang beban kerja berbasis <strong>data historis</strong> dan komitmen memastikan tidak ada beban kerja yang tumpang tindih (durasi ${durSec} detik, ${turns} putaran interaksi).`
          ];
          const improvements = [
            "Tambahkan pembagian PIC spesifik, batas waktu (SLA/deadline) konkret, serta jadwal evaluasi tindak lanjut agar arahan coaching mencapai BARS Level 4.5–5.0.",
            "Sesi ini tersimpan dari arsip panggilan PortrAI sebelum fitur auto-dossier aktif; sesi baru mulai sekarang otomatis menghasilkan Dossier 6-Dimensi BARS lengkap."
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
            status: "Arsip Simulasi PortrAI",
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
                { label: "Responsivitas & Pengendalian Panggilan", score: pickup !== null && pickup <= 8 ? 86 : 76 },
                { label: "Kualitas Arahan & Penataan Beban Kerja", score: derivedScore }
              ],
              strengths,
              improvements,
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
