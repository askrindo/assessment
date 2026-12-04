(function () {
  window.renderPortraiVirtualOffice = function ({
    root,
    gradeId,
    data,
    pool,
    state,
    startTimer,
    clearTimer,
    nextInFlow,
    renderReport,
    onSaveScenarioResult,
    onSwitchTheme
  }) {
    let idx = 0;
    let startedAssessment = false;
    let finishedReading = false;
    let preExamTab = "overview"; // compat | playbook | overview | instruct
    let preCompatStream = null;
    let activeMod = "home"; // home | email | chat | call | documents | eval
    let ws = createWorkspace(pool[0]);
    let ringtoneInterval = null;
    let ringAudioCtx = null;
    let callTriggerTimeout = null;
    let callDurationInterval = null;
    let callCamStream = null;
    let callAudioRecorder = null;
    let callAudioStream = null;
    let callSpeechRec = null;
    let isRecordingCallAudio = false;
    let isPartnerSpeaking = false;
    let isCallMicMuted = false;
    let activeTtsAudio = null;
    let activeTtsObjectUrl = null;
    let callIdleReminderTimer = null;
    let speechSessionSeq = 0;
    let liveFinalBuffer = "";
    let liveInterimBuffer = "";
    let silenceCommitTimer = null;
    let selectedVoiceName = "";
    let selectedSttLang = "id-ID"; // id-ID (Auto ID + Korporat/EN recovery) | en-US
    let micAudioCtx = null;
    let micAnalyser = null;
    let micMeterSource = null;
    let micMeterRaf = null;
    let micMeterLastDraw = 0;
    let draftPersistTimer = null;
    let lastSecondsLeft = null;
    let criticalDismissLevel = 0;

    function getVoDraftKey(itemRef) {
      const it = itemRef || pool[idx];
      const nip = (state.currentUser && state.currentUser.nip) || "guest";
      return `simeta_vo_draft_${nip}_${gradeId}_${(it && it.id) || idx}`;
    }

    function persistVoDraft(itemRef) {
      if (!startedAssessment || activeMod === "eval") return;
      const it = itemRef || pool[idx];
      if (!it) return;
      try {
        const payload = {
          savedAt: new Date().toISOString(),
          gradeId,
          scenarioId: it.id || "",
          scenarioTitle: it.title || "",
          startedAt: ws.startedAt || Date.now(),
          emailReplies: ws.emailReplies || { 0: "", 1: "" },
          emailSentMap: ws.emailSentMap || { 0: false, 1: false },
          emailThreads: (ws.emailThreads || []).map((t) => ({
            id: t.id,
            status: t.status,
            trust: t.trust,
            unread: Boolean(t.unread),
            messages: t.messages || []
          })),
          contacts: (ws.contacts || []).map((c) => ({
            messages: c.messages || [],
            turn: c.turn || 0,
            trust: c.trust,
            mood: c.mood
          })),
          chatFirstReplySec: ws.chatFirstReplySec,
          openedFilesSet: ws.openedFilesSet || { 0: true },
          docExecSummary: ws.docExecSummary || "",
          docAnalysis: ws.docAnalysis || "",
          docActionPlan: ws.docActionPlan || "",
          docSavedAt: ws.docSavedAt || null,
          formValues: ws.formValues || {},
          selectedTemplateIdx: ws.selectedTemplateIdx || 0,
          callTranscript: ws.callTranscript || [],
          callTrust: ws.callTrust,
          callMood: ws.callMood,
          callSeconds: ws.callSeconds || 0,
          callPickupDelaySec: ws.callPickupDelaySec,
          callEnded: Boolean(ws.callEnded),
          callResponse: ws.callResponse || ""
        };
        localStorage.setItem(getVoDraftKey(it), JSON.stringify(payload));
      } catch (_) {}
    }

    function scheduleVoDraftPersist(itemRef) {
      if (draftPersistTimer) clearTimeout(draftPersistTimer);
      draftPersistTimer = setTimeout(() => {
        draftPersistTimer = null;
        persistVoDraft(itemRef);
      }, 750);
    }

    function loadVoDraft(itemRef) {
      try {
        const raw = localStorage.getItem(getVoDraftKey(itemRef));
        if (!raw) return null;
        const d = JSON.parse(raw);
        if (!d || !d.savedAt) return null;
        return d;
      } catch (_) {
        return null;
      }
    }

    function clearVoDraft(itemRef) {
      if (draftPersistTimer) {
        clearTimeout(draftPersistTimer);
        draftPersistTimer = null;
      }
      try {
        localStorage.removeItem(getVoDraftKey(itemRef));
      } catch (_) {}
    }

    function applyVoDraftToWs(itemRef, d) {
      if (!d) return;
      const fresh = createWorkspace(itemRef);
      fresh.startedAt = d.startedAt || Date.now();
      if (d.emailReplies) fresh.emailReplies = { ...fresh.emailReplies, ...d.emailReplies };
      if (d.emailSentMap) fresh.emailSentMap = { ...fresh.emailSentMap, ...d.emailSentMap };
      if (Array.isArray(d.emailThreads) && Array.isArray(fresh.emailThreads)) {
        fresh.emailThreads.forEach((t, ti) => {
          const savedT = d.emailThreads[ti];
          if (savedT && Array.isArray(savedT.messages) && savedT.messages.length) {
            t.messages = savedT.messages;
            t.status = savedT.status || t.status;
            if (savedT.trust != null) t.trust = savedT.trust;
            t.unread = Boolean(savedT.unread);
            t.thinking = false;
          }
        });
      }
      if (Array.isArray(d.contacts)) {
        fresh.contacts.forEach((c, ci) => {
          const savedC = d.contacts[ci];
          if (savedC && Array.isArray(savedC.messages) && savedC.messages.length) {
            c.messages = savedC.messages;
            c.turn = savedC.turn || 0;
            if (savedC.trust != null) c.trust = savedC.trust;
            if (savedC.mood) c.mood = savedC.mood;
          }
        });
      }
      if (d.chatFirstReplySec != null) fresh.chatFirstReplySec = d.chatFirstReplySec;
      if (d.openedFilesSet) fresh.openedFilesSet = { ...d.openedFilesSet };
      if (typeof d.docExecSummary === "string") fresh.docExecSummary = d.docExecSummary;
      if (typeof d.docAnalysis === "string") fresh.docAnalysis = d.docAnalysis;
      if (typeof d.docActionPlan === "string") fresh.docActionPlan = d.docActionPlan;
      fresh.docSavedAt = d.docSavedAt || null;
      if (d.formValues && typeof d.formValues === "object") fresh.formValues = { ...d.formValues };
      if (typeof d.selectedTemplateIdx === "number") fresh.selectedTemplateIdx = d.selectedTemplateIdx;
      if (Array.isArray(d.callTranscript) && d.callTranscript.length) fresh.callTranscript = d.callTranscript;
      if (d.callTrust != null) fresh.callTrust = d.callTrust;
      if (d.callMood) fresh.callMood = d.callMood;
      if (d.callSeconds) fresh.callSeconds = d.callSeconds;
      if (d.callPickupDelaySec != null) fresh.callPickupDelaySec = d.callPickupDelaySec;
      fresh.callEnded = Boolean(d.callEnded);
      fresh.callResponse = d.callResponse || "";
      ws = fresh;
    }

    function renderMicVuBarsHtml() {
      return `<span class="mic-vu-bars" data-mic-vu aria-hidden="true"><span class="mic-vu-bar"></span><span class="mic-vu-bar"></span><span class="mic-vu-bar"></span><span class="mic-vu-bar"></span></span>`;
    }

    function setMicVuFlat() {
      document.querySelectorAll("[data-mic-vu] .mic-vu-bar").forEach((bar) => {
        bar.style.height = "22%";
        bar.classList.remove("hot");
      });
    }

    function stopMicLevelMeter() {
      if (micMeterRaf) {
        cancelAnimationFrame(micMeterRaf);
        micMeterRaf = null;
      }
      try { if (micMeterSource) micMeterSource.disconnect(); } catch (_) {}
      try { if (micAnalyser) micAnalyser.disconnect(); } catch (_) {}
      micMeterSource = null;
      micAnalyser = null;
      if (micAudioCtx) {
        try { micAudioCtx.close(); } catch (_) {}
        micAudioCtx = null;
      }
      setMicVuFlat();
    }

    function startMicLevelMeter(stream) {
      if (!stream || micAnalyser) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        micAudioCtx = new AC();
        if (micAudioCtx.state === "suspended") micAudioCtx.resume();
        micMeterSource = micAudioCtx.createMediaStreamSource(stream);
        micAnalyser = micAudioCtx.createAnalyser();
        micAnalyser.fftSize = 256;
        micAnalyser.smoothingTimeConstant = 0.72;
        micMeterSource.connect(micAnalyser);
        const samples = new Uint8Array(micAnalyser.fftSize);
        const weights = [0.65, 1.0, 0.85, 0.55];

        const tick = (ts) => {
          if (!micAnalyser) return;
          micMeterRaf = requestAnimationFrame(tick);
          if (ts - micMeterLastDraw < 70) return;
          micMeterLastDraw = ts;
          if (!ws.callStarted || isCallMicMuted || isPartnerSpeaking) {
            setMicVuFlat();
            return;
          }
          micAnalyser.getByteTimeDomainData(samples);
          let sumSq = 0;
          for (let i = 0; i < samples.length; i++) {
            const norm = (samples[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / samples.length);
          const level = Math.min(1, rms * 5.2);
          document.querySelectorAll("[data-mic-vu]").forEach((wrap) => {
            const bars = wrap.querySelectorAll(".mic-vu-bar");
            bars.forEach((bar, bi) => {
              const pct = Math.max(22, Math.min(100, Math.round(22 + level * 78 * weights[bi % 4])));
              bar.style.height = `${pct}%`;
              bar.classList.toggle("hot", level > 0.45);
            });
          });
        };
        micMeterRaf = requestAnimationFrame(tick);
      } catch (_) {}
    }

    function getModuleCompletionFlags() {
      const threads = Array.isArray(ws.emailThreads) ? ws.emailThreads : [];
      const unresolvedEmailCount = threads.length
        ? threads.filter((t) => t.status !== "resolved").length
        : ws.emailSentMap[0]
        ? 0
        : 1;
      const emailDone = threads.length ? unresolvedEmailCount === 0 : ws.emailSentMap[0] || ws.emailReplies[0].trim().length >= 25;
      const totalUserChats = ws.contacts.reduce((acc, c) => acc + c.messages.filter((m) => m.role === "user").length, 0);
      const chatDone = ws.contacts.length > 2 ? ws.contacts.every((c) => c.messages.some((m) => m.role === "user")) : totalUserChats >= 2;
      const callDone = ws.callTranscript.filter((t) => t.speaker === "Anda").length >= 1 || ws.callResponse.trim().length >= 20;
      const formFilledCount = Object.values(ws.formValues || {}).filter((v) => String(v || "").trim().length >= 3).length;
      const docDone = (ws.docExecSummary + ws.docAnalysis + ws.docActionPlan).trim().length >= 30 || formFilledCount >= 6;
      return { emailDone, unresolvedEmailCount, chatDone, callDone, docDone };
    }

    function getCallLiveBadgeSpec() {
      if (!ws.callStarted) {
        return {
          cls: "idle",
          html: `<span>📞 Klik <strong>Hubungkan Telepon</strong> untuk mulai — gunakan tombol <strong>Mic ON / Mic OFF</strong> saat ingin berbicara</span>`
        };
      }
      if (isPartnerSpeaking) {
        return {
          cls: "partner-talking",
          html: `<span class="pulse-dot"></span><span>🔊 Rekan kerja sedang berbicara... (Mic terjeda anti-gema${!isCallMicMuted ? ", otomatis aktif setelah selesai" : ""})</span>`
        };
      }
      if (isCallMicMuted) {
        return {
          cls: "muted",
          html: `<span>🔇 <strong>Mic OFF (Hening)</strong> • Klik <strong>Mic ON</strong> untuk berbicara (otomatis kirim saat dimatikan) atau ketik di bawah</span>`
        };
      }
      return {
        cls: "listening",
        html: `<span class="pulse-dot"></span>${renderMicVuBarsHtml()}<span>🎙️ <strong>Mic ON — Mendengarkan suara Anda...</strong> Klik <strong>Mic OFF</strong> jika selesai bicara, atau beri jeda 2 detik</span>`
      };
    }

    function renderFloatingCallBarHtml(item) {
      if (!ws.callStarted || activeMod === "call" || activeMod === "eval") return "";
      const persona = getCallPartnerPersona(item);
      const mm = String(Math.floor(ws.callSeconds / 60)).padStart(2, "0");
      const ss = String(ws.callSeconds % 60).padStart(2, "0");
      const micStateTxt = isPartnerSpeaking
        ? "🔊 Rekan bicara"
        : isCallMicMuted
        ? "🔇 Mic OFF"
        : "🎙️ Mic ON";
      return `
        <div class="portrai-floating-call ${isCallMicMuted ? "muted" : isPartnerSpeaking ? "speaking" : "listening"}" id="portraiFloatingCallBar">
          <div class="pfc-left">
            <span class="pulse-dot"></span>
            <div style="min-width:0;">
              <div class="pfc-title">Panggilan Aktif: ${persona.personName} <span style="font-weight:500;opacity:0.8;">(${persona.roleTitle})</span></div>
              <div class="pfc-sub" id="floatingCallStatus">${micStateTxt} • Durasi <strong id="floatingCallElapsed">${mm}:${ss}</strong></div>
            </div>
            ${!isCallMicMuted && !isPartnerSpeaking ? renderMicVuBarsHtml() : ""}
          </div>
          <div class="pfc-actions">
            <button type="button" class="btn ${isCallMicMuted ? "btn-danger" : "btn-emerald"} btn-sm" id="btnFloatMicToggle">
              ${isCallMicMuted ? "🔇 Mic OFF" : isPartnerSpeaking ? "🎙️ Potong Bicara" : "🎙️ Mic ON"}
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="btnFloatBackCall">📞 Buka Layar Call</button>
            <button type="button" class="btn btn-outline-dark btn-sm" id="btnFloatHangup" title="Akhiri Panggilan">⏹ Akhiri</button>
          </div>
        </div>
      `;
    }

    function renderCriticalBannerHtml(secondsLeft) {
      if (!startedAssessment || activeMod === "eval" || secondsLeft == null || secondsLeft <= 0 || secondsLeft > 300) return "";
      const lvl = secondsLeft <= 120 ? 120 : 300;
      if (criticalDismissLevel && criticalDismissLevel <= lvl) return "";
      const { emailDone, unresolvedEmailCount, chatDone, callDone, docDone } = getModuleCompletionFlags();
      const missing = [];
      if (!emailDone) missing.push({ mod: "email", label: "✉️ Email" });
      if (!chatDone) missing.push({ mod: "chat", label: "💬 Chat" });
      if (!callDone) missing.push({ mod: "call", label: "📞 Call" });
      if (!docDone) missing.push({ mod: "documents", label: "📁 Docs" });
      const mm = Math.floor(secondsLeft / 60);
      const ss = String(secondsLeft % 60).padStart(2, "0");
      return `
        <div class="vo-critical-banner ${lvl <= 120 ? "urgent" : "warn"}" id="voCriticalTimerBanner">
          <div class="vcb-main">
            <span>${lvl <= 120 ? "🚨 KRITIS" : "⏳ PERHATIAN"}: Sisa waktu tersisa <strong>${mm}m ${ss}d</strong>!</span>
            ${
              missing.length
                ? `<span class="vcb-missing">Belum lengkap: ${missing.map((m) => `<button type="button" class="vcb-jump-btn" data-jump-mod="${m.mod}">${m.label}</button>`).join("")}</span>`
                : `<span class="vcb-missing">✓ Semua kanal terisi — segera rapikan finalisasi sebelum waktu habis.</span>`
            }
          </div>
          <button type="button" class="vcb-close" id="btnDismissCritWarn" data-crit-lvl="${lvl}" aria-label="Tutup peringatan">✕</button>
        </div>
      `;
    }

    function cleanSpeechText(rawText, itemRef) {
      if (window.SimetaAI && typeof window.SimetaAI.normalizeCorporateMixedTranscript === "function") {
        return window.SimetaAI.normalizeCorporateMixedTranscript(rawText, itemRef || pool[idx]);
      }
      return String(rawText || "").replace(/\s+/g, " ").trim();
    }

    function detectSpeechLang(rawText) {
      if (window.SimetaAI && typeof window.SimetaAI.detectLanguageProfile === "function") {
        return window.SimetaAI.detectLanguageProfile(rawText);
      }
      return { code: "ID", ttsLang: "id", label: "Bahasa Indonesia", shortLabel: "ID" };
    }

    function getCallPartnerPersona(item) {
      const raw = ((item && item.call && item.call.partnerName) || "Rekan Kerja").replace(/\s*\((Virtual Call|AI Roleplay)\)\s*/gi, "").trim();
      const lower = raw.toLowerCase();
      let personName = "Budi Santoso";
      let gender = "male";
      if (/(klaim|akuntansi|treasury|perbendaharaan|remedial|communication)/i.test(lower)) {
        gender = "female";
        if (/klaim/.test(lower)) personName = "Sinta Maharani";
        else if (/akuntansi|perbendaharaan/.test(lower)) personName = "Ratna Pratiwi";
        else if (/treasury/.test(lower)) personName = "Nadya Kusuma";
        else personName = "Dewi Lestari";
      } else {
        gender = "male";
        if (/underwriting/.test(lower)) personName = /junior|analis/.test(lower) ? "Dimas Prakoso" : "Budi Santoso";
        else if (/subrogasi/.test(lower)) personName = "Hendra Wijaya";
        else if (/reasuransi|aktuaria/.test(lower)) personName = "Arif Pratama";
        else if (/it|operasional|pengadaan/.test(lower)) personName = "Rizky Darmawan";
        else if (/legal|adjuster/.test(lower)) personName = "Fajar Nugroho";
        else personName = "Rangga Saputra";
      }
      const initials = personName
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      return {
        personName,
        roleTitle: raw,
        fullLabel: `${personName} — ${raw}`,
        initials,
        gender
      };
    }

    function buildHumanCallOpening(item) {
      const persona = getCallPartnerPersona(item);
      const rawPrompt = ((item && item.call && item.call.prompt) || "").trim();
      if (!rawPrompt) {
        return `Halo selamat pagi Bapak/Ibu, saya ${persona.personName} dari ${persona.roleTitle}. Mohon arahan Bapak/Ibu terkait langkah prioritas yang perlu segera tim kami jalankan hari ini.`;
      }
      if (/^(halo|selamat|pak|bu|izin|mohon maaf)/i.test(rawPrompt)) {
        return rawPrompt;
      }
      let body = rawPrompt
        .replace(/^Berikan arahan teknis mengenai\s+/i, "Saat ini tim kami membutuhkan arahan teknis Bapak/Ibu mengenai ")
        .replace(/^Berikan arahan\s+/i, "Kami mohon arahan Bapak/Ibu terkait ")
        .replace(/^Analis Anda ragu karena\s+/i, "Jujur saat ini saya sedang cukup tertekan dan ragu, Pak/Bu, karena ")
        .replace(/\.?\s*Berikan arahan dan coaching yang tegas\.?$/i, ". Menurut Bapak/Ibu, sikap apa yang harus saya ambil sekarang?")
        .replace(/\.?\s*Sampaikan strategi\s+(.+?)\s+Anda\.?$/i, ". Kira-kira bagaimana strategi $1 yang sebaiknya segera kami jalankan, Pak/Bu?")
        .replace(/\.?\s*Sampaikan arahan strategis Anda\s+(.+)$/i, ". Mohon arahan strategis Bapak/Ibu $1")
        .replace(/^Arahkan\s+/i, "Kami ingin meminta arahan Bapak/Ibu terkait ")
        .replace(/^Diskusikan\s+/i, "Saya ingin mendiskusikan dengan Bapak/Ibu mengenai ")
        .replace(/^Instruksikan\s+/i, "Kami siap mengeksekusi instruksi Bapak/Ibu terkait ")
        .replace(/^Konfirmasikan\s+/i, "Kami perlu mengonfirmasi dengan Bapak/Ibu mengenai ")
        .replace(/^Koordinasikan\s+/i, "Saya ingin mengoordinasikan dengan Bapak/Ibu terkait ")
        .replace(/^Evaluasi\s+/i, "Kami mohon pandangan Bapak/Ibu untuk mengevaluasi ")
        .replace(/^Pimpin\s+/i, "Rekan-rekan sudah berkumpul dan menunggu arahan Bapak/Ibu untuk ");

      if (!/[?]$/.test(body)) {
        body = body.replace(/\.$/, "") + ". Bagaimana arahan dan prioritas dari Bapak/Ibu?";
      }
      return `Halo selamat pagi Pak/Bu, maaf mengganggu waktunya sebentar. Saya ${persona.personName}, ${persona.roleTitle}. ${body}`;
    }

    function buildHumanCallReply(item, userText, turnIdx) {
      const persona = getCallPartnerPersona(item);
      const lower = (userText || "").toLowerCase();
      const hasPriority = /(prioritas|triase|fokus|utama|klaster|pareto|segera|tahap)/i.test(lower);
      const hasRule = /(sop|sla|audit|regulasi|ojk|kepatuhan|syarat|agunan|appraisal|slik|verifikasi)/i.test(lower);
      const hasTarget = /(jam|hari|besok|minggu|target|deadline|pic|tim|monitoring|evaluasi)/i.test(lower);

      if (turnIdx <= 1) {
        if (hasPriority && hasRule) {
          return `Baik Pak/Bu, saya tangkap poin utamanya—kita jaga kepatuhan SOP sekaligus mengunci skala prioritasnya. Untuk target waktu penyelesaian dan mekanisme pengawasannya di lapangan, apakah ada batas waktu khusus yang Bapak/Ibu tetapkan untuk tim kami?`;
        }
        if (hasPriority) {
          return `Siap Pak/Bu, urutan prioritasnya sudah sangat jelas bagi tim kami. Namun jika di lapangan nanti ada desakan dari unit bisnis atau kendala dokumen yang belum lengkap, bagaimana batasan toleransi atau mitigasi risikonya menurut Bapak/Ibu?`;
        }
        if (hasRule) {
          return `Baik Pak/Bu, prinsip tata kelola dan kepatuhannya kami pegang teguh. Agar eksekusinya tidak menghambat layanan, bagaimana pembagian tugas tim dan target waktu penyelesaiannya yang Bapak/Ibu harapkan?`;
        }
        return `Baik Pak/Bu, sudah saya catat arahannya. Agar tim di lapangan langsung bergerak seragam hari ini, mohon ditegaskan kembali apa prioritas nomor satu serta batas waktu pelaporannya kepada Bapak/Ibu?`;
      }

      if (hasTarget || hasPriority || hasRule) {
        return `Siap, jelas sekali Pak/Bu. Seluruh arahan, target waktu, dan langkah mitigasinya sudah saya catat. Saya langsung koordinasikan dengan tim ${persona.roleTitle} sekarang dan progresnya akan saya laporkan kembali sore ini. Terima kasih banyak atas arahannya, Pak/Bu.`;
      }
      return `Baik Pak/Bu, terima kasih atas arahannya. Kami segera tindak lanjuti bersama tim hari ini dan akan terus memperbarui laporan perkembangannya kepada Bapak/Ibu.`;
    }

    function humanizeTextForSpeech(text, lang = "id") {
      if (window.SimetaAI && typeof window.SimetaAI.humanizeBilingualTextForSpeech === "function") {
        return window.SimetaAI.humanizeBilingualTextForSpeech(text, lang);
      }
      return String(text || "").replace(/[*_`#]/g, "").replace(/\s+/g, " ").trim();
    }

    function startCallElapsedTimer() {
      if (callDurationInterval) return;
      callDurationInterval = setInterval(() => {
        ws.callSeconds++;
        const mm = String(Math.floor(ws.callSeconds / 60)).padStart(2, "0");
        const ss = String(ws.callSeconds % 60).padStart(2, "0");
        const formatted = `${mm}:${ss}`;
        const el = document.getElementById("callElapsedEl");
        if (el) el.textContent = formatted;
        const floatEl = document.getElementById("floatingCallElapsed");
        if (floatEl) floatEl.textContent = formatted;
      }, 1000);
    }

    function playRingBeep() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!ringAudioCtx) ringAudioCtx = new AC();
        if (ringAudioCtx.state === "suspended") ringAudioCtx.resume();
        const now = ringAudioCtx.currentTime;
        [0, 0.22].forEach((offset) => {
          const osc = ringAudioCtx.createOscillator();
          const gain = ringAudioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(offset === 0 ? 523.25 : 659.25, now + offset);
          gain.gain.setValueAtTime(0.08, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
          osc.connect(gain);
          gain.connect(ringAudioCtx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.19);
        });
      } catch {}
    }

    function startRingtone() {
      stopRingtone();
      playRingBeep();
      ringtoneInterval = setInterval(playRingBeep, 1800);
    }

    function stopRingtone() {
      if (ringtoneInterval) {
        clearInterval(ringtoneInterval);
        ringtoneInterval = null;
      }
    }

    function isTrueNeuralOsVoice(v) {
      return Boolean(v && /natural|online/i.test(v.name) && !/andika/i.test(v.name));
    }

    function getIndonesianVoices() {
      if (!("speechSynthesis" in window)) return [];
      const all = window.speechSynthesis.getVoices() || [];
      const idVoices = all.filter((v) => /^id([-_]|$)/i.test(v.lang) || /indonesia|gadis|ardi|andika/i.test(v.name));
      return idVoices.sort((a, b) => {
        const score = (v) =>
          (/natural/i.test(v.name) ? 100 : 0) +
          (/online/i.test(v.name) ? 75 : 0) +
          (/gadis|ardi/i.test(v.name) ? 55 : 0) +
          (!v.localService ? 15 : 0) +
          (/google/i.test(v.name) ? 5 : 0) -
          (/andika/i.test(v.name) ? 120 : 0);
        return score(b) - score(a);
      });
    }

    function getEnglishVoices() {
      if (!("speechSynthesis" in window)) return [];
      const all = window.speechSynthesis.getVoices() || [];
      const enVoices = all.filter((v) => /^en([-_]|$)/i.test(v.lang));
      return enVoices.sort((a, b) => {
        const score = (v) =>
          (/natural/i.test(v.name) ? 100 : 0) +
          (/online/i.test(v.name) ? 75 : 0) +
          (/aria|jenny|guy|christopher|ryan|sonia/i.test(v.name) ? 45 : 0) +
          (!v.localService ? 15 : 0);
        return score(b) - score(a);
      });
    }

    if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = () => getIndonesianVoices();
    }

    function syncMicTrackEnabled() {
      if (callAudioStream) {
        try {
          callAudioStream.getAudioTracks().forEach((tr) => {
            tr.enabled = Boolean(ws.callStarted && !isCallMicMuted);
          });
        } catch {}
      }
    }

    function clearCallIdleReminder() {
      if (callIdleReminderTimer) {
        clearTimeout(callIdleReminderTimer);
        callIdleReminderTimer = null;
      }
    }

    function scheduleCallIdleReminder(itemRef) {
      clearCallIdleReminder();
      const curItem = itemRef || pool[idx];
      if (!ws.callStarted || ws.callEnded || isPartnerSpeaking || ws.callThinking || activeMod === "eval") return;
      const nudgeCount = Number(ws.callIdleNudgeCount) || 0;
      if (nudgeCount >= 2) return;

      const delayMs = nudgeCount === 0 ? 12000 : 20000;
      callIdleReminderTimer = setTimeout(() => {
        callIdleReminderTimer = null;
        if (!ws.callStarted || ws.callEnded || isPartnerSpeaking || ws.callThinking || activeMod === "eval") return;
        const liveBuf = `${liveFinalBuffer} ${liveInterimBuffer}`.trim();
        const box = document.getElementById("callRespInput");
        const typedNow = box ? box.value.trim() : (ws.callResponse || "").trim();
        if (liveBuf.length >= 3 || typedNow.length >= 3) {
          scheduleCallIdleReminder(curItem);
          return;
        }

        const persona = getCallPartnerPersona(curItem);
        const stage = nudgeCount + 1;
        ws.callIdleNudgeCount = stage;
        const userTurnCount = ws.callTranscript.filter((t) => t.speaker === "Anda").length;
        const reminderText =
          window.SimetaAI && typeof window.SimetaAI.buildCallIdleReminder === "function"
            ? window.SimetaAI.buildCallIdleReminder({
                stage,
                partnerName: persona.personName,
                roleTitle: persona.roleTitle,
                userTurnCount,
                item: curItem
              })
            : stage <= 1
            ? `Halo Bapak atau Ibu, apakah suara saya masih terdengar jelas? Tim sedang menunggu arahan Bapak atau Ibu untuk langkah selanjutnya.`
            : `Mohon maaf mengingatkan kembali Bapak atau Ibu, silakan klik Mic ON untuk berbicara atau ketik arahan singkat di kolom transkrip ya.`;

        ws.callTranscript.push({ speaker: persona.fullLabel, text: reminderText, isReminder: true });
        if (activeMod === "call") draw();
        speakIndonesian(reminderText, curItem);
      }, delayMs);
    }

    function updateCallListeningBadge() {
      const badge = document.getElementById("callAutoMicBadge");
      const partnerTile = document.getElementById("callPartnerTile");
      const selfTile = document.getElementById("callSelfTile");
      const toggleBtn = document.getElementById("btnToggleAutoMic");
      if (partnerTile) {
        partnerTile.classList.toggle("speaking", Boolean(ws.callStarted && isPartnerSpeaking));
      }
      if (selfTile) {
        selfTile.classList.toggle("speaking", Boolean(ws.callStarted && !isPartnerSpeaking && !isCallMicMuted));
      }
      const selfStatus = document.getElementById("callSelfStatus");
      if (selfStatus) {
        selfStatus.textContent = ws.callStarted
          ? isCallMicMuted
            ? "🔇 Mic OFF (Klik untuk bicara)"
            : isPartnerSpeaking
            ? "⏸️ Mic terjeda saat rekan berbicara"
            : "🎙️ Mic ON — Mendengarkan suara Anda"
          : "Peserta Assessment";
      }
      if (toggleBtn) {
        if (!ws.callStarted) {
          toggleBtn.className = "btn btn-outline btn-sm";
          toggleBtn.innerHTML = "🎙️ Mic Siap";
        } else if (isCallMicMuted) {
          toggleBtn.className = "btn btn-danger btn-sm";
          toggleBtn.innerHTML = "🔇 Mic OFF (Klik untuk Bicara)";
        } else if (isPartnerSpeaking) {
          toggleBtn.className = "btn btn-emerald btn-sm";
          toggleBtn.innerHTML = "🎙️ Mic ON (Klik Potong Bicara)";
        } else {
          toggleBtn.className = "btn btn-emerald btn-sm";
          toggleBtn.innerHTML = "🎙️ Mic ON (Klik Selesai / OFF)";
        }
      }
      const floatStatus = document.getElementById("floatingCallStatus");
      if (floatStatus && ws.callStarted) {
        const mm = String(Math.floor(ws.callSeconds / 60)).padStart(2, "0");
        const ss = String(ws.callSeconds % 60).padStart(2, "0");
        const micLabel = isPartnerSpeaking
          ? "🔊 Rekan bicara"
          : isCallMicMuted
          ? "🔇 Mic OFF"
          : "🎙️ Mic ON";
        floatStatus.innerHTML = `${micLabel} • Durasi <strong id="floatingCallElapsed">${mm}:${ss}</strong>`;
      }
      const floatMicBtn = document.getElementById("btnFloatMicToggle");
      if (floatMicBtn && ws.callStarted) {
        floatMicBtn.className = `btn ${isCallMicMuted ? "btn-danger" : "btn-emerald"} btn-sm`;
        floatMicBtn.textContent = isCallMicMuted ? "🔇 Mic OFF" : isPartnerSpeaking ? "🎙️ Potong Bicara" : "🎙️ Mic ON";
      }
      const floatBar = document.getElementById("portraiFloatingCallBar");
      if (floatBar) {
        floatBar.className = `portrai-floating-call ${isCallMicMuted ? "muted" : isPartnerSpeaking ? "speaking" : "listening"}`;
      }

      if (!badge) return;
      const spec = getCallLiveBadgeSpec();
      badge.className = `call-live-status ${spec.cls}`;
      badge.innerHTML = spec.html;
    }

    function stopActiveSpeech() {
      speechSessionSeq++;
      isPartnerSpeaking = false;
      if (activeTtsAudio) {
        try {
          activeTtsAudio.onended = null;
          activeTtsAudio.onerror = null;
          activeTtsAudio.pause();
          activeTtsAudio.src = "";
        } catch {}
        activeTtsAudio = null;
      }
      if (activeTtsObjectUrl) {
        try {
          URL.revokeObjectURL(activeTtsObjectUrl);
        } catch {}
        activeTtsObjectUrl = null;
      }
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      updateCallListeningBadge();
    }

    function speakIndonesian(text, itemRef) {
      clearCallIdleReminder();
      stopActiveSpeech();
      const mySeq = speechSessionSeq;
      const curItem = itemRef || pool[idx];
      const persona = getCallPartnerPersona(curItem);
      const rawClean = String(text || "").replace(/[*_`#]/g, "").replace(/\s+/g, " ").trim();
      const segments =
        window.SimetaAI && typeof window.SimetaAI.prepareSpeechSegments === "function"
          ? window.SimetaAI.prepareSpeechSegments(rawClean)
          : [{ lang: "id", raw: rawClean, spoken: humanizeTextForSpeech(rawClean, "id") }];
      if (!segments.length) return;

      // Pause live mic capture cleanly while partner speaks so speaker sound does not echo into transcript
      stopAutoCallListening(false);
      isPartnerSpeaking = true;
      updateCallListeningBadge();

      const finishSpeaking = () => {
        if (mySeq !== speechSessionSeq) return;
        isPartnerSpeaking = false;
        updateCallListeningBadge();
        if (ws.callStarted && !ws.callEnded && activeMod !== "eval") {
          if (!isCallMicMuted && activeMod === "call") {
            startAutoCallListening(curItem);
          }
          scheduleCallIdleReminder(curItem);
        }
      };

      const speakWithWebSpeech = (voices) => {
        if (mySeq !== speechSessionSeq || !("speechSynthesis" in window)) {
          finishSpeaking();
          return;
        }
        const enVoices = getEnglishVoices();
        let chosenId = null;
        if (selectedVoiceName && selectedVoiceName !== "__cloud_neural__" && selectedVoiceName !== "__studio_proxy__") {
          chosenId = voices.find((v) => v.name === selectedVoiceName) || null;
        }
        if (!chosenId && voices.length > 0) {
          const neuralList = voices.filter(isTrueNeuralOsVoice);
          const candidatePool = neuralList.length > 0 ? neuralList : voices;
          const genderMatch = candidatePool.find((v) =>
            persona.gender === "male" ? /ardi|male|pria/i.test(v.name) : /gadis|female|wanita/i.test(v.name)
          );
          chosenId = genderMatch || candidatePool[0];
        }
        let chosenEn = null;
        if (enVoices.length > 0) {
          const neuralEn = enVoices.filter(isTrueNeuralOsVoice);
          const enPool = neuralEn.length > 0 ? neuralEn : enVoices;
          chosenEn =
            enPool.find((v) =>
              persona.gender === "male" ? /guy|christopher|ryan|andrew|eric|male/i.test(v.name) : /aria|jenny|sonia|ava|female/i.test(v.name)
            ) || enPool[0];
        }

        // Group adjacent same-language segments up to ~220 chars to prevent choppy pauses
        const grouped = [];
        let curGrp = null;
        segments.forEach((seg) => {
          const txtSeg = (seg.spoken || "").trim();
          if (!txtSeg) return;
          if (curGrp && curGrp.lang === seg.lang && (curGrp.text + " " + txtSeg).length <= 220) {
            curGrp.text += " " + txtSeg;
          } else {
            if (curGrp) grouped.push(curGrp);
            curGrp = { lang: seg.lang, text: txtSeg };
          }
        });
        if (curGrp) grouped.push(curGrp);

        let remaining = grouped.length;
        if (remaining === 0) {
          finishSpeaking();
          return;
        }
        grouped.forEach((blk) => {
          const utt = new SpeechSynthesisUtterance(blk.text);
          const isEn = blk.lang === "en";
          const voiceObj = isEn ? chosenEn || chosenId : chosenId;
          utt.lang = isEn ? "en-US" : "id-ID";
          if (voiceObj) utt.voice = voiceObj;
          const useNeuralProsody = isTrueNeuralOsVoice(voiceObj);
          utt.rate = useNeuralProsody ? 1.02 : 1.0;
          utt.pitch = useNeuralProsody ? 1.0 : persona.gender === "male" ? 0.98 : 1.02;
          utt.onend = () => {
            if (mySeq !== speechSessionSeq) return;
            remaining--;
            if (remaining <= 0) finishSpeaking();
          };
          utt.onerror = () => {
            if (mySeq !== speechSessionSeq) return;
            remaining--;
            if (remaining <= 0) finishSpeaking();
          };
          window.speechSynthesis.speak(utt);
        });
      };

      const playPrebufferedCloudWaveNet = (voices) => {
        if (mySeq !== speechSessionSeq) return;

        // Pre-allocate Audio objects using per-segment detected language (id vs en)
        const preloaded = segments.map((seg, i) => {
          const a = new Audio();
          a.preload = i < 3 ? "auto" : "metadata";
          a.referrerPolicy = "no-referrer";
          const tl = seg.lang === "en" ? "en" : "id";
          a.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${tl}&client=tw-ob&q=${encodeURIComponent(seg.spoken)}`;
          a.playbackRate = 1.02;
          if (i < 2) {
            try { a.load(); } catch {}
          }
          return a;
        });

        let cIdx = 0;
        const playNextChunk = () => {
          if (mySeq !== speechSessionSeq || !isPartnerSpeaking || cIdx >= preloaded.length) {
            finishSpeaking();
            return;
          }
          const idxNow = cIdx++;
          const audio = preloaded[idxNow];
          if (preloaded[idxNow + 1]) {
            preloaded[idxNow + 1].preload = "auto";
            try { preloaded[idxNow + 1].load(); } catch {}
          }
          activeTtsAudio = audio;
          audio.onended = () => {
            if (mySeq !== speechSessionSeq) return;
            playNextChunk();
          };
          audio.onerror = () => {
            if (mySeq !== speechSessionSeq) return;
            activeTtsAudio = null;
            speakWithWebSpeech(voices);
          };
          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
              if (mySeq !== speechSessionSeq) return;
              activeTtsAudio = null;
              speakWithWebSpeech(voices);
            });
          }
        };
        playNextChunk();
      };

      const trySpeak = async () => {
        if (mySeq !== speechSessionSeq) return;
        const voices = getIndonesianVoices();
        const hasTrueNeural = voices.some(isTrueNeuralOsVoice);
        const manualOsSelected =
          selectedVoiceName && selectedVoiceName !== "__cloud_neural__" && selectedVoiceName !== "__studio_proxy__";

        // 1. Optional Studio Human Voice via Proxy /tts (natively handles ID + EN + Corporate!)
        if (!manualOsSelected && selectedVoiceName !== "__cloud_neural__" && navigator.onLine && window.SimetaAI && typeof window.SimetaAI.synthesizeHumanSpeech === "function") {
          const studio = await window.SimetaAI.synthesizeHumanSpeech({
            text: rawClean,
            gender: persona.gender,
            partnerName: persona.personName
          });
          if (mySeq !== speechSessionSeq || !isPartnerSpeaking) return;
          if (studio && studio.ok && studio.audioUrl) {
            const audio = new Audio(studio.audioUrl);
            if (studio.isObjectUrl) activeTtsObjectUrl = studio.audioUrl;
            activeTtsAudio = audio;
            audio.onended = () => finishSpeaking();
            audio.onerror = () => {
              activeTtsAudio = null;
              if (hasTrueNeural) speakWithWebSpeech(voices);
              else playPrebufferedCloudWaveNet(voices);
            };
            const p = audio.play();
            if (p && typeof p.catch === "function") {
              p.catch(() => {
                activeTtsAudio = null;
                if (hasTrueNeural) speakWithWebSpeech(voices);
                else playPrebufferedCloudWaveNet(voices);
              });
            }
            return;
          }
        }

        // 2. Microsoft Edge True Online Neural Voices (Ardi / Gadis + Jenny/Guy) OR user-picked OS voice
        if (manualOsSelected || (selectedVoiceName === "" && hasTrueNeural)) {
          speakWithWebSpeech(voices);
          return;
        }

        // 3. Zero-Gap Pre-Buffered Bilingual Cloud WaveNet TTS (id vs en per sentence + corporate phonetics)
        if (navigator.onLine) {
          playPrebufferedCloudWaveNet(voices);
          return;
        }

        // 4. Offline fallback
        speakWithWebSpeech(voices);
      };

      if ("speechSynthesis" in window && (window.speechSynthesis.getVoices() || []).length === 0) {
        setTimeout(trySpeak, 220);
      } else {
        trySpeak();
      }
    }

    function stopAutoCallListening(finalizeAudio = true) {
      if (silenceCommitTimer) {
        clearTimeout(silenceCommitTimer);
        silenceCommitTimer = null;
      }
      if (callSpeechRec) {
        const rec = callSpeechRec;
        callSpeechRec = null;
        rec.onend = null;
        try {
          rec.stop();
        } catch {}
      }
      syncMicTrackEnabled();
      if (finalizeAudio) {
        stopMicLevelMeter();
        if (callAudioRecorder && callAudioRecorder.state !== "inactive") {
          try {
            callAudioRecorder.stop();
          } catch {}
        }
        isRecordingCallAudio = false;
      } else {
        setMicVuFlat();
      }
    }

    async function commitCallTurn(textToSend, itemRef) {
      const curItem = itemRef || pool[idx];
      const persona = getCallPartnerPersona(curItem);
      const rawTxt = String(textToSend || "").trim();
      const txt = cleanSpeechText(rawTxt, curItem);
      if (txt.length < 4) return false;
      const userProfile = detectSpeechLang(txt);

      clearCallIdleReminder();
      ws.callIdleNudgeCount = 0;

      if (silenceCommitTimer) {
        clearTimeout(silenceCommitTimer);
        silenceCommitTimer = null;
      }
      liveFinalBuffer = "";
      liveInterimBuffer = "";
      ws.callResponse = "";

      ws.callTranscript.push({ speaker: "Anda", text: txt, langLabel: userProfile.shortLabel });
      ws.callThinking = true;
      if (activeMod === "call") draw();

      let reply = "";
      try {
        if (window.SimetaAI && typeof window.SimetaAI.generateStakeholderReply === "function") {
          const res = await window.SimetaAI.generateStakeholderReply({
            channel: "call",
            partnerName: persona.personName,
            partnerRole: persona.roleTitle,
            item: curItem,
            history: ws.callTranscript,
            userText: txt,
            currentTrust: typeof ws.callTrust === "number" ? ws.callTrust : 50,
            gradeId
          });
          reply = res.text;
          ws.callTrust = res.trust;
          ws.callMood = res.mood;
        } else {
          const userTurnCount = ws.callTranscript.filter((t) => t.speaker === "Anda").length;
          reply = buildHumanCallReply(curItem, txt, userTurnCount);
        }
      } catch {
        const userTurnCount = ws.callTranscript.filter((t) => t.speaker === "Anda").length;
        reply = buildHumanCallReply(curItem, txt, userTurnCount);
      } finally {
        ws.callThinking = false;
      }

      const replyProfile = detectSpeechLang(reply);
      ws.callTranscript.push({ speaker: persona.fullLabel, text: reply, langLabel: replyProfile.shortLabel });

      if (activeMod === "call") {
        draw();
      }
      speakIndonesian(reply, curItem);
      return true;
    }

    function renderLiveSpeechPreviewInDom(itemRef) {
      const combinedRaw = `${liveFinalBuffer} ${liveInterimBuffer}`.replace(/\s+/g, " ").trim();
      const combined = cleanSpeechText(combinedRaw, itemRef);
      if (combined) {
        ws.callResponse = combined;
      }
      const box = document.getElementById("callRespInput");
      if (box && combined) {
        box.value = combined;
      }
      const liveBubble = document.getElementById("callLiveSpeechBubble");
      const liveText = document.getElementById("callLiveSpeechText");
      const liveLang = document.getElementById("callLiveLangTag");
      const tBox = document.getElementById("callTranscriptBox");
      if (liveBubble && liveText) {
        if (combined) {
          const prof = detectSpeechLang(combined);
          if (liveLang) liveLang.textContent = `🌐 ${prof.label}`;
          liveBubble.style.display = "block";
          liveText.textContent = combined + (liveInterimBuffer ? " ..." : "");
          if (tBox) tBox.scrollTop = tBox.scrollHeight;
        } else {
          liveBubble.style.display = "none";
          liveText.textContent = "";
        }
      }
    }

    async function startAutoCallListening(itemRef) {
      const curItem = itemRef || pool[idx];

      // 1. Start continuous SpeechRecognition automatically when Mic ON and AI is not currently talking
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR && !callSpeechRec && !isCallMicMuted && !isPartnerSpeaking && ws.callStarted) {
        try {
          const rec = new SR();
          rec.lang = selectedSttLang || "id-ID";
          rec.continuous = true;
          rec.interimResults = true;

          rec.onresult = (ev) => {
            if (!ws.callStarted || isCallMicMuted || isPartnerSpeaking) return;
            clearCallIdleReminder();
            ws.callIdleNudgeCount = 0;

            let interim = "";
            for (let i = ev.resultIndex; i < ev.results.length; i++) {
              const seg = ev.results[i][0].transcript;
              if (ev.results[i].isFinal) {
                const normalizedFinal = cleanSpeechText(seg, curItem);
                liveFinalBuffer = cleanSpeechText(`${liveFinalBuffer} ${normalizedFinal}`, curItem);
              } else {
                interim += seg;
              }
            }
            liveInterimBuffer = cleanSpeechText(interim, curItem);
            renderLiveSpeechPreviewInDom(curItem);

            if (silenceCommitTimer) clearTimeout(silenceCommitTimer);
            const currentSpoken = cleanSpeechText(`${liveFinalBuffer} ${liveInterimBuffer}`, curItem);
            if (currentSpoken.length >= 12) {
              silenceCommitTimer = setTimeout(() => {
                const finalReady = cleanSpeechText(`${liveFinalBuffer} ${liveInterimBuffer}`, curItem);
                if (ws.callStarted && !isPartnerSpeaking && !isCallMicMuted && finalReady.length >= 12) {
                  commitCallTurn(finalReady, curItem);
                }
              }, 2200);
            }
          };

          rec.onerror = () => {};
          rec.onend = () => {
            if (callSpeechRec === rec && ws.callStarted && !isCallMicMuted && !isPartnerSpeaking && activeMod !== "eval") {
              setTimeout(() => {
                if (callSpeechRec === rec && ws.callStarted && !isCallMicMuted && !isPartnerSpeaking) {
                  try {
                    rec.start();
                  } catch {}
                }
              }, 250);
            }
          };

          callSpeechRec = rec;
          rec.start();
        } catch {}
      }

      // 2. Also maintain call audio recorder (muted when Mic OFF via track.enabled)
      if (!isRecordingCallAudio && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (!ws.callStarted) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          callAudioStream = stream;
          syncMicTrackEnabled();
          startMicLevelMeter(stream);
          const chunks = [];
          const opts =
            typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
              ? { mimeType: "audio/webm;codecs=opus", audioBitsPerSecond: 48000 }
              : { audioBitsPerSecond: 48000 };
          callAudioRecorder = new MediaRecorder(stream, opts);
          callAudioRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) chunks.push(e.data);
          };
          callAudioRecorder.onstop = async () => {
            stream.getTracks().forEach((t) => t.stop());
            callAudioStream = null;
            if (chunks.length === 0) return;
            const blob = new Blob(chunks, { type: "audio/webm" });
            ws.callAudioUrl = URL.createObjectURL(blob);
            ws.callAudioSavedLabel = "⏳ Mengunggah rekaman panggilan ke server...";
            if (activeMod === "call") draw();

            if (window.SupabaseService && state.currentUser) {
              const up = await window.SupabaseService.uploadMedia(blob, `call_${state.currentUser.nip}_${gradeId}.webm`);
              if (up.ok && up.url) {
                ws.callAudioUrl = up.url;
                ws.callAudioSavedLabel =
                  up.storage === "cloud" ? "✓ Rekaman panggilan tersimpan di Cloud Server" : "✓ Rekaman panggilan tersimpan di Database";
                await window.SupabaseService.saveMediaRecord({
                  nip: state.currentUser.nip,
                  fullName: state.currentUser.full_name,
                  grade: gradeId,
                  unit: state.currentUser.unit || state.unitFilter,
                  activity: `Virtual Office Call — ${curItem.title}`,
                  mediaType: "audio",
                  mediaUrl: up.url,
                  transcript:
                    ws.callTranscript
                      .filter((t) => t.speaker === "Anda")
                      .map((t) => t.text)
                      .join(" | ") || ws.callResponse,
                  durationSec: ws.callSeconds,
                  score: 0,
                  aiMetrics: {
                    pickupDelaySec: ws.callPickupDelaySec,
                    turns: ws.callTranscript.filter((t) => t.speaker === "Anda").length
                  }
                });
              } else {
                ws.callAudioSavedLabel = "✓ Rekaman panggilan tersimpan lokal";
              }
              if (activeMod === "call") draw();
            }
          };
          callAudioRecorder.start();
          isRecordingCallAudio = true;
        } catch {}
      }

      updateCallListeningBadge();
    }

    function startLiveCallSession(itemRef) {
      const curItem = itemRef || pool[idx];
      const persona = getCallPartnerPersona(curItem);
      const isReCall = Boolean(
        ws.callEnded ||
          (ws.callTranscript && ws.callTranscript.some((t) => t.speaker === "Anda")) ||
          (ws.callTranscript && ws.callTranscript.length > 1)
      );
      ws.callStarted = true;
      ws.callEnded = false;
      ws.callIdleNudgeCount = 0;
      isCallMicMuted = false;

      let lineToSpeak = "";
      if (isReCall) {
        lineToSpeak = `Halo ${persona.personName} di sini, sambungan telepon kita terhubung kembali. Silakan lanjutkan arahan atau tambahan informasi dari Bapak atau Ibu.`;
        ws.callTranscript.push({ speaker: persona.fullLabel, text: lineToSpeak });
      } else {
        lineToSpeak = (ws.callTranscript && ws.callTranscript[0] && ws.callTranscript[0].text) || buildHumanCallOpening(curItem);
      }

      startCallElapsedTimer();
      draw();
      speakIndonesian(lineToSpeak, curItem);
      startAutoCallListening(curItem);
    }

    function endLiveCallSession(itemRef) {
      const curItem = itemRef || pool[idx];
      clearCallIdleReminder();
      // Commit any remaining uncommitted spoken words before hanging up
      const rawPending = `${liveFinalBuffer} ${liveInterimBuffer}`.replace(/\s+/g, " ").trim() || (ws.callResponse || "").trim();
      const pending = cleanSpeechText(rawPending, curItem);
      if (pending.length >= 6) {
        const persona = getCallPartnerPersona(curItem);
        const pendingProf = detectSpeechLang(pending);
        ws.callTranscript.push({ speaker: "Anda", text: pending, langLabel: pendingProf.shortLabel });
        const userTurnCount = ws.callTranscript.filter((t) => t.speaker === "Anda").length;
        const closeReply = buildHumanCallReply(curItem, pending, userTurnCount);
        ws.callTranscript.push({ speaker: persona.fullLabel, text: closeReply, langLabel: detectSpeechLang(closeReply).shortLabel });
        liveFinalBuffer = "";
        liveInterimBuffer = "";
        ws.callResponse = "";
      }
      ws.callStarted = false;
      ws.callEnded = true;
      stopActiveSpeech();
      stopAutoCallListening(true);
      if (callDurationInterval) {
        clearInterval(callDurationInterval);
        callDurationInterval = null;
      }
      draw();
    }

    function bindTimerAndCallBarControls(item) {
      const floatMicBtn = document.getElementById("btnFloatMicToggle");
      if (floatMicBtn) floatMicBtn.addEventListener("click", () => toggleCallMic(item));
      const floatBackBtn = document.getElementById("btnFloatBackCall");
      if (floatBackBtn) {
        floatBackBtn.addEventListener("click", () => {
          saveDrafts();
          activeMod = "call";
          draw();
        });
      }
      const floatHangBtn = document.getElementById("btnFloatHangup");
      if (floatHangBtn) {
        floatHangBtn.addEventListener("click", () => {
          saveDrafts();
          endLiveCallSession(item);
        });
      }
      document.querySelectorAll("[data-jump-mod]").forEach((b) => {
        b.addEventListener("click", () => {
          saveDrafts();
          activeMod = b.getAttribute("data-jump-mod") || "home";
          draw();
        });
      });
      const dismissBtn = document.getElementById("btnDismissCritWarn");
      if (dismissBtn) {
        dismissBtn.addEventListener("click", () => {
          criticalDismissLevel = Number(dismissBtn.getAttribute("data-crit-lvl")) || 300;
          const slot = document.getElementById("voCriticalBannerSlot");
          if (slot) slot.innerHTML = "";
        });
      }
    }

    const handleTimerTick = (e) => {
      const det = e && e.detail;
      if (!det || det.elId !== "portraiTimer" || !startedAssessment || activeMod === "eval") return;
      lastSecondsLeft = det.secondsLeft;
      const slot = document.getElementById("voCriticalBannerSlot");
      if (!slot) return;
      const nextHtml = renderCriticalBannerHtml(lastSecondsLeft);
      const hasBannerNow = Boolean(slot.querySelector("#voCriticalTimerBanner"));
      const shouldShow = Boolean(nextHtml);
      if (shouldShow || hasBannerNow) {
        slot.innerHTML = nextHtml;
        if (shouldShow) bindTimerAndCallBarControls(pool[idx]);
      }
    };
    window.addEventListener("simeta:timer-tick", handleTimerTick);

    function toggleCallMic(item) {
      saveDrafts();
      if (!ws.callStarted) {
        startLiveCallSession(item);
        return;
      }
      isCallMicMuted = !isCallMicMuted;
      if (isCallMicMuted) {
        stopAutoCallListening(false);
        const spokenPending = `${liveFinalBuffer} ${liveInterimBuffer}`.replace(/\s+/g, " ").trim() || (ws.callResponse || "").trim();
        if (spokenPending.length >= 4) {
          commitCallTurn(spokenPending, item);
          return;
        }
        draw();
        scheduleCallIdleReminder(item);
      } else {
        if (isPartnerSpeaking) {
          stopActiveSpeech();
        }
        clearCallIdleReminder();
        ws.callIdleNudgeCount = 0;
        syncMicTrackEnabled();
        draw();
        startAutoCallListening(item);
      }
    }

    function stopCallTimers() {
      window.removeEventListener("simeta:timer-tick", handleTimerTick);
      if (draftPersistTimer) {
        clearTimeout(draftPersistTimer);
        draftPersistTimer = null;
      }
      clearCallIdleReminder();
      stopMicLevelMeter();
      if (callTriggerTimeout) {
        clearTimeout(callTriggerTimeout);
        callTriggerTimeout = null;
      }
      if (callDurationInterval) {
        clearInterval(callDurationInterval);
        callDurationInterval = null;
      }
      if (callCamStream) {
        callCamStream.getTracks().forEach((t) => t.stop());
        callCamStream = null;
      }
      stopActiveSpeech();
      stopAutoCallListening(true);
      const pop = document.getElementById("incomingCallPopup");
      if (pop) pop.remove();
      stopRingtone();
    }

    window.cleanupPortraiEngine = stopCallTimers;

    function randomCallDelay(minMs, maxMs) {
      return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
    }

    function scheduleIncomingCall(minMs = 15000, maxMs = 45000) {
      if (callTriggerTimeout) clearTimeout(callTriggerTimeout);
      if (!startedAssessment || ws.incomingCallShown || ws.callStarted || ws.callEnded || activeMod === "eval") return;
      const delayMs = randomCallDelay(minMs, maxMs);
      callTriggerTimeout = setTimeout(() => {
        if (!startedAssessment || ws.incomingCallShown || ws.callStarted || ws.callEnded || activeMod === "eval") return;
        ws.incomingCallActive = true;
        ws.incomingCallShown = true;
        ws.incomingCallShownAt = Date.now();
        startRingtone();
        renderIncomingCallPopup(pool[idx]);
      }, delayMs);
    }

    function renderIncomingCallPopup(item) {
      const existing = document.getElementById("incomingCallPopup");
      if (existing) existing.remove();
      if (!ws.incomingCallActive) return;
      const persona = getCallPartnerPersona(item);

      const div = document.createElement("div");
      div.id = "incomingCallPopup";
      div.className = "incoming-call-toast";
      div.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <div class="incoming-call-pulse">📞</div>
          <div>
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.6px;color:#7dd3fc;font-weight:700;">Panggilan Telepon Masuk</div>
            <div style="font-size:15px;font-weight:800;">${persona.personName}</div>
            <div style="font-size:12px;color:#cbd5e1;">${persona.roleTitle}</div>
          </div>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-emerald btn-sm" style="flex:1;" id="btnAnswerIncoming">📞 Angkat Telepon</button>
          <button class="btn btn-danger btn-sm" id="btnDismissIncoming">Tunda</button>
        </div>
      `;
      document.body.appendChild(div);

      document.getElementById("btnAnswerIncoming").addEventListener("click", () => {
        ws.incomingCallActive = false;
        if (ws.incomingCallShownAt && ws.callPickupDelaySec === null) {
          ws.callPickupDelaySec = Math.max(1, Math.round((Date.now() - ws.incomingCallShownAt) / 1000));
        }
        stopRingtone();
        div.remove();
        saveDrafts();
        activeMod = "call";
        startLiveCallSession(item);
      });

      document.getElementById("btnDismissIncoming").addEventListener("click", () => {
        ws.incomingCallActive = false;
        ws.callDismissedCount = (ws.callDismissedCount || 0) + 1;
        stopRingtone();
        div.remove();
      });
    }

    function createWorkspace(item) {
      const persona = getCallPartnerPersona(item);
      const openingSpeech = buildHumanCallOpening(item);
      const hasMultiEmails = Array.isArray(item.emails) && item.emails.length > 0;
      const hasMultiChats = Array.isArray(item.chats) && item.chats.length > 0;
      const hasFormTemplates = Array.isArray(item.formTemplates) && item.formTemplates.length > 0;

      const emailThreads = hasMultiEmails
        ? item.emails.map((em, ei) => {
            const fromStr = em.from || "Stakeholder <stakeholder@perusahaan.co.id>";
            const senderName = em.senderName || fromStr.split("<")[0].trim() || "Stakeholder";
            return {
              id: ei,
              caseCode: em.caseCode || `Case ${ei + 1}`,
              quadrant: em.quadrant || "",
              quadrantType: em.quadrantType || "q2",
              noCcNotice: Boolean(em.noCcNotice),
              from: fromStr,
              senderName,
              role: em.role || "Stakeholder",
              subject: em.subject || item.title,
              time: em.time || "09:00 AM",
              status: "open",
              trust: typeof em.trust === "number" ? em.trust : 50,
              unread: true,
              thinking: false,
              messages: [
                {
                  sender: senderName,
                  role: "ai",
                  time: em.time || "09:00 AM",
                  text: em.body || "",
                  isHtml: true
                }
              ]
            };
          })
        : (() => {
            const primaryFrom = (item.email && item.email.from) || "Stakeholder Utama <stakeholder@perusahaan.co.id>";
            const primarySenderName = primaryFrom.split("<")[0].trim() || "Stakeholder Utama";
            return [
              {
                id: 0,
                from: primaryFrom,
                senderName: primarySenderName,
                role: "Stakeholder Utama (Email)",
                subject: item.email.subject,
                time: "09:15 AM",
                status: "open", // open | awaiting_reply | resolved
                trust: 48,
                unread: true,
                thinking: false,
                messages: [
                  {
                    sender: primarySenderName,
                    role: "ai",
                    time: "09:15 AM",
                    text: item.email.body,
                    isHtml: true
                  }
                ]
              },
              {
                id: 1,
                from: "Divisi Kepatuhan & Tata Kelola <compliance@perusahaan.co.id>",
                senderName: "Divisi Kepatuhan & Tata Kelola",
                role: "Compliance & Tata Kelola",
                subject: "Konfirmasi Kepatuhan SOP & Laporan Mitigasi Risiko",
                time: "09:30 AM",
                status: "open",
                trust: 52,
                unread: true,
                thinking: false,
                messages: [
                  {
                    sender: "Divisi Kepatuhan & Tata Kelola",
                    role: "ai",
                    time: "09:30 AM",
                    text: `<p>Yth. Pimpinan Unit,<br/>Mohon konfirmasi singkat langkah kontrol kepatuhan dan batas kewenangan yang Anda terapkan pada kasus "${item.title}" agar dapat kami catat dalam laporan tata kelola mingguan.</p>`,
                    isHtml: true
                  }
                ]
              }
            ];
          })();

      const emailReplies = {};
      const emailSentMap = {};
      emailThreads.forEach((_, ei) => {
        emailReplies[ei] = "";
        emailSentMap[ei] = false;
      });

      const contacts = hasMultiChats
        ? item.chats.map((ch) => ({
            name: ch.partnerName,
            role: ch.role || "Stakeholder",
            quadrant: ch.quadrant || "",
            quadrantType: ch.quadrantType || "q3",
            keywords: ch.keywords || [],
            messages: [{ sender: ch.partnerName, role: "ai", text: ch.opening || "" }],
            turn: 0,
            trust: typeof ch.trust === "number" ? ch.trust : 50,
            mood: ch.mood || { code: "kritis", label: "🤔 Menunggu Arahan", color: "#d97706" },
            typing: false
          }))
        : [
            {
              name: item.chat.partnerName,
              role: "Stakeholder Utama",
              messages: [{ sender: item.chat.partnerName, role: "ai", text: item.chat.opening }],
              turn: 0,
              trust: 46,
              mood: { code: "kritis", label: "😠 Menekan / Mendesak", color: "#dc2626" },
              typing: false
            },
            {
              name: "Grup Koordinasi Internal",
              role: "Tim Operasional & Risiko",
              messages: [
                {
                  sender: "Koordinator Tim",
                  role: "ai",
                  text: `Halo Pak/Bu, kami sudah membaca arahan awal terkait "${item.title}". Apa langkah prioritas yang harus tim kami eksekusi hari ini?`
                }
              ],
              turn: 0,
              trust: 56,
              mood: { code: "kritis", label: "🤔 Menunggu Arahan", color: "#d97706" },
              typing: false
            }
          ];

      const chatDrafts = {};
      contacts.forEach((_, ci) => {
        chatDrafts[ci] = "";
      });

      return {
        emailTab: "inbox", // inbox | draft
        selectedEmail: 0,
        emailReplies,
        emailSentMap,
        emailThreads,
        activeContact: 0,
        chatDrafts,
        aiDraft: "",
        contacts,
        incomingCallActive: false,
        incomingCallShown: false,
        incomingCallShownAt: null,
        callPickupDelaySec: null,
        callDismissedCount: 0,
        startedAt: Date.now(),
        chatFirstReplySec: null,
        openedFilesSet: { 0: true },
        aiPromptsCount: 0,
        callStarted: false,
        callEnded: false,
        callSeconds: 0,
        callResponse: "",
        callIdleNudgeCount: 0,
        callTrust: 50,
        callMood: { code: "kritis", label: "🤔 Menunggu Arahan Lisan", color: "#d97706" },
        callThinking: false,
        callAudioUrl: null,
        callAudioSavedLabel: "",
        callTranscript: [{ speaker: persona.fullLabel, text: openingSpeech }],
        docView: hasFormTemplates ? "forms" : "files", // forms | files | editor
        selectedTemplateIdx: 0,
        formValues: {},
        openedFileIdx: 0,
        docExecSummary: "",
        docAnalysis: "",
        docActionPlan: "",
        docSavedAt: null,
        aiThinking: false,
        evalDossier: null,
        evalLoading: false,
        debriefChat: [],
        debriefThinking: false,
        aiChat: [
          {
            role: "ai",
            text: (() => {
              const co = window.SIMETA_COMPANIES ? window.SIMETA_COMPANIES.get(item && item.companyId) : { name: "AMBOJA" };
              return `Halo! Saya Your AI Assistant berbasis RAG. Anda dapat menanyakan data dokumen kasus "${item.title}", struktur organisasi & produk ${co.name} (10 halaman), maupun simulasi perhitungan rasio.`;
            })(),
            sources: [
              "Dokumen Kasus Aktif",
              `Latar Belakang Perusahaan ${window.SIMETA_COMPANIES ? window.SIMETA_COMPANIES.get(item && item.companyId).name : "AMBOJA"}`
            ]
          }
        ]
      };
    }

    function getActiveCompany(item) {
      const co = window.SIMETA_COMPANIES
        ? window.SIMETA_COMPANIES.get((item && item.companyId) || "amboja")
        : {
            id: "amboja",
            name: "AMBOJA",
            shortLabel: "AMBOJA",
            foundedYear: "20XX-30",
            defaultRoleBod3: "GM of Earth Manufacturing",
            defaultRoleBod4: "AVP of Earth Operation"
          };
      const simRole = gradeId === "BOD-3" ? co.defaultRoleBod3 || "GM of Earth Manufacturing" : co.defaultRoleBod4 || "AVP of Earth Operation";
      return { ...co, simRole };
    }

    function draw() {
      const item = pool[idx];
      const activeCo = getActiveCompany(item);
      const activeEl = document.activeElement;
      const restoreFocusId =
        activeEl && ["chatInput", "aiCopilotInput", "emailReplyInput", "callRespInput"].includes(activeEl.id)
          ? activeEl.id
          : null;
      const restoreSelStart = restoreFocusId && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
      const restoreSelEnd = restoreFocusId && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;
      if (startedAssessment) saveDrafts();

      // SLIDE 1: HARI-H PERSIAPAN PRA-ASESMEN (Kompatibilitas, Latar Belakang Perusahaan, Instruksi Umum)
      if (!startedAssessment) {
        const simRole = activeCo.simRole;
        const savedDraft = loadVoDraft(item);
        root.innerHTML = `
          <div class="pt-pre-shell">
            <!-- Top Header Bar (Clean 3-Column Alignment) -->
            <div class="pt-pre-header">
              <div class="pt-pre-brand">
                <div class="pb-logo-mark">P</div>
                <div>
                  <div class="pt-pre-brand-title">SIMETA <span style="font-weight:500;color:#64748b;font-size:12px;">Virtual Assessment Center</span></div>
                  <div style="font-size:11.5px;color:#64748b;">Peran: <strong>${simRole}</strong> — ${activeCo.name} (${data.title})</div>
                </div>
              </div>

              <div class="pt-pre-timer-center">
                <div class="pt-pre-timer-label">Anda siap untuk memulai simulasi tes</div>
                <div class="pt-pre-timer-pill">00:00:00</div>
              </div>

              <div class="pt-pre-actions">
                <button type="button" class="pt-btn-start-exam" id="btnStartPortraiNow" ${finishedReading ? "" : "disabled"} title="${finishedReading ? "Mulai Asesmen Sekarang" : "Centang persetujuan pada tab Instruksi Umum terlebih dahulu"}">
                  Mulai asesmen →
                </button>
              </div>
            </div>

            <!-- Dedicated Colorful Active Theme Ribbon -->
            <div class="pt-theme-ribbon">
              <div class="pt-theme-ribbon-left">
                <span class="pt-theme-tag">🎯 TEMA SIMULASI • ${activeCo.name}</span>
                <strong class="pt-theme-name">${item.title}</strong>
              </div>
              ${
                typeof onSwitchTheme === "function"
                  ? `<button type="button" class="pt-btn-switch-theme" id="btnSwitchPreTheme">🔄 Ganti Tema Lain</button>`
                  : ""
              }
            </div>
            ${
              savedDraft
                ? `<div class="pt-draft-resume-bar" id="ptDraftResumeBanner">
                    <div>
                      <div class="pdr-title">💾 Draf Progres Tersimpan Otomatis</div>
                      <div class="pdr-sub">Sesi terakhir pada tema ini tersimpan (${new Date(savedDraft.savedAt).toLocaleString("id-ID")}). Anda dapat melanjutkan isi Email, Chat, Call, &amp; Docs sebelumnya.</div>
                    </div>
                    <div class="pdr-actions">
                      <button type="button" class="btn btn-primary btn-sm" id="btnResumeVoPrecheck">▶ Lanjutkan Progres Sebelumnya</button>
                      <button type="button" class="btn btn-outline-dark btn-sm" id="btnDiscardVoPrecheck">🗑 Reset Draf</button>
                    </div>
                  </div>`
                : ""
            }

            <!-- 3-Tab Centered Stepper Bar -->
            <div class="pt-pre-tabs" role="tablist">
              <button type="button" class="pt-pre-tab ${preExamTab === "compat" ? "active" : ""}" data-pre-tab="compat">
                <span class="pt-tab-check">✓</span>
                <span>Kompatibilitas</span>
              </button>
              <button type="button" class="pt-pre-tab ${preExamTab === "overview" ? "active" : ""}" data-pre-tab="overview">
                <span class="pt-tab-check">📖</span>
                <span>Latar Belakang (${activeCo.name})</span>
              </button>
              <button type="button" class="pt-pre-tab ${preExamTab === "instruct" ? "active" : ""}" data-pre-tab="instruct">
                <span class="pt-tab-check">${finishedReading ? "✓" : "3"}</span>
                <span>Instruksi Umum</span>
              </button>
            </div>

            <!-- Tab Content Body -->
            <div class="pt-pre-body" id="ptPreTabBody"></div>
          </div>
        `;

        const stopPreCam = () => {
          if (preCompatStream) {
            preCompatStream.getTracks().forEach((t) => t.stop());
            preCompatStream = null;
          }
        };

        const tabBody = document.getElementById("ptPreTabBody");

        if (preExamTab === "compat") {
          tabBody.innerHTML = `
            <div class="pt-compat-card">
              <div class="pt-compat-head">
                <div>
                  <h3>Kompatibilitas Perangkat</h3>
                  <p>Kami ingin memastikan perangkat Anda berfungsi dengan baik agar asesmen berjalan lancar. Klik tombol <strong>Periksa Perangkat</strong> untuk memeriksa kamera, mikrofon, dan speaker.</p>
                </div>
                <button type="button" class="pb-btn pb-btn-primary" id="btnRunCompatCheck">Periksa Perangkat</button>
              </div>

              <div class="pt-compat-grid">
                <div class="pt-compat-cam-box">
                  <video id="preCompatVideo" autoplay muted playsinline style="width:100%;height:100%;object-fit:cover;border-radius:12px;display:none;"></video>
                  <div id="preCompatCamPlaceholder" class="pt-compat-placeholder">
                    <div class="pt-silhouette">👤</div>
                    <div style="font-size:12.5px;color:#64748b;margin-top:8px;">Pratinjau Kamera Perangkat</div>
                  </div>
                </div>

                <div class="pt-compat-results">
                  <h4>Hasil Pemeriksaan Kompatibilitas</h4>

                  <div class="pt-compat-item">
                    <div class="pt-compat-status"><span class="ok-icon">✓</span> <strong>Camera - Kompatibel</strong></div>
                    <select class="select-input" style="width:100%;margin-top:6px;font-size:12.5px;">
                      <option>Integrated HD Webcam (Default)</option>
                    </select>
                  </div>

                  <div class="pt-compat-item">
                    <div class="pt-compat-status"><span class="ok-icon">✓</span> <strong>Microphone - Kompatibel</strong></div>
                    <div style="display:flex;gap:8px;margin-top:6px;">
                      <select class="select-input" style="flex:1;font-size:12.5px;">
                        <option>Default Microphone Array (id-ID)</option>
                      </select>
                      <button type="button" class="pb-btn pb-btn-secondary" id="btnTestMicTone">Test</button>
                    </div>
                    <div id="micTestFeedback" style="font-size:11.5px;color:#1f8a5b;margin-top:4px;display:none;">✓ Input mikrofon terdeteksi normal &amp; siap digunakan.</div>
                  </div>

                  <div class="pt-compat-item">
                    <div class="pt-compat-status"><span class="ok-icon">✓</span> <strong>Speaker - Kompatibel</strong></div>
                    <div style="display:flex;gap:8px;margin-top:6px;">
                      <select class="select-input" style="flex:1;font-size:12.5px;">
                        <option>Default System Speaker / Headphone</option>
                      </select>
                      <button type="button" class="pb-btn pb-btn-secondary" id="btnTestSpeakerTone">Test</button>
                    </div>
                    <div id="spkTestFeedback" style="font-size:11.5px;color:#1f8a5b;margin-top:4px;display:none;">🔊 Nada uji speaker berhasil diputar.</div>
                  </div>

                  <div style="display:flex;justify-content:flex-end;margin-top:16px;">
                    <button type="button" class="pb-btn pb-btn-primary" id="btnCompatNextTab">Lanjut ke Latar Belakang Perusahaan →</button>
                  </div>
                </div>
              </div>
            </div>
          `;

          const startPreviewCam = async () => {
            try {
              if (!preCompatStream && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                preCompatStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
              }
              const v = document.getElementById("preCompatVideo");
              const ph = document.getElementById("preCompatCamPlaceholder");
              if (v && preCompatStream) {
                v.srcObject = preCompatStream;
                v.style.display = "block";
                if (ph) ph.style.display = "none";
              }
            } catch {}
          };
          startPreviewCam();

          const bCheck = document.getElementById("btnRunCompatCheck");
          if (bCheck) bCheck.addEventListener("click", startPreviewCam);

          const bMic = document.getElementById("btnTestMicTone");
          if (bMic) {
            bMic.addEventListener("click", () => {
              const fb = document.getElementById("micTestFeedback");
              if (fb) fb.style.display = "block";
            });
          }
          const bSpk = document.getElementById("btnTestSpeakerTone");
          if (bSpk) {
            bSpk.addEventListener("click", () => {
              playRingBeep();
              const fb = document.getElementById("spkTestFeedback");
              if (fb) fb.style.display = "block";
            });
          }
          const bNext = document.getElementById("btnCompatNextTab");
          if (bNext) {
            bNext.addEventListener("click", () => {
              stopPreCam();
              preExamTab = "overview";
              draw();
            });
          }
        } else if (preExamTab === "overview") {
          stopPreCam();
          if (window.PortraiPlaybook) {
            window.PortraiPlaybook.renderCompanyOverviewWidget(tabBody, {
              companyId: activeCo.id,
              roleLabel: simRole,
              defaultViewAll: false,
              onContinueToInstructions: () => {
                preExamTab = "instruct";
                draw();
              }
            });
          }
        } else if (preExamTab === "instruct") {
          stopPreCam();
          tabBody.innerHTML = `
            <div class="pt-instruct-sheet">
              <div class="pt-instruct-header">
                <h2>INSTRUKSI UMUM</h2>
                <p>SIMETA — Virtual Assessment Center • PT Asuransi Kredit Indonesia</p>
              </div>

              <div class="pt-instruct-section">
                <h4>APA YANG AKAN ANDA KERJAKAN</h4>
                <p>
                  Anda akan mengikuti simulasi kerja interaktif dimana Anda berperan sebagai <strong>${simRole}</strong> (${data.roleLabel}) di perusahaan <strong>${activeCo.name}</strong>.
                  Selama sesi berlangsung, Anda akan menghadapi berbagai situasi bisnis dan operasional yang menuntut analisis tajam, pengambilan keputusan, serta koordinasi tim.
                </p>
                <p>Anda akan bekerja menggunakan fitur-fitur utama pada platform kerja virtual:</p>
                <ul>
                  <li><strong>Beranda (Home):</strong> Membaca arahan eksekutif (<em>Message from the Executives</em>) dan memantau ringkasan notifikasi masuk pada <em>Notification Center</em>.</li>
                  <li><strong>Email:</strong> Membaca pesan masuk, meninjau lampiran, menyusun draf balasan, dan mengirim keputusan tertulis. <em>(Draf email tersimpan otomatis, namun pastikan Anda menekan tombol Kirim/Send)</em>.</li>
                  <li><strong>Chat:</strong> Berdiskusi cepat dengan rekan kerja dan pemangku kepentingan di ruang obrolan (channel), atau langsung menelepon rekan kerja.</li>
                  <li><strong>Call (Panggilan Suara):</strong> Mengangkat telepon masuk dari rekan kerja dan memberikan arahan lisan secara langsung (suara Anda otomatis menjadi transkrip).</li>
                  <li><strong>Documents:</strong> Membaca dokumen latar belakang perusahaan &amp; laporan kerja, serta menyusun dokumen analisis &amp; rencana aksi Anda <em>(tersimpan otomatis / auto-save)</em>.</li>
                  <li><strong>Your AI Assistant:</strong> Menggunakan asisten AI internal platform untuk mencari informasi cepat dari dokumen referensi.</li>
                </ul>
              </div>

              <div class="pt-instruct-section">
                <h4>BANTUAN TEKNIS DAN TROUBLESHOOTING</h4>
                <ul>
                  <li><strong>Jika Koneksi Internet Terputus:</strong> Sistem akan menyimpan progres terakhir Anda secara otomatis. Segera periksa jaringan Anda hingga status kembali terhubung.</li>
                  <li><strong>Jika Perlu Membaca Ulang Profil Perusahaan:</strong> Anda dapat membuka kembali dokumen <strong>Latar Belakang Perusahaan (${activeCo.name} — 10 Halaman)</strong> kapan saja selama ujian melalui tombol <strong>📖 Profil</strong> di bar kiri atau di dalam menu <strong>Docs</strong>.</li>
                </ul>
              </div>

              <div class="pt-time-note-box">
                <div class="pt-time-note-title">📌 Catatan Penting tentang Waktu pada Simulasi:</div>
                <p>Seluruh dokumen latar belakang perusahaan dan kasus menggunakan penanda tahun relatif sebagai berikut:</p>
                <ul>
                  <li><strong>20XX</strong> = Tahun ini (tahun berjalan saat simulasi berlangsung)</li>
                  <li><strong>20XX-1</strong> = Tahun lalu (1 tahun sebelum tahun ini)</li>
                  <li><strong>20XX-2</strong> = Dua tahun yang lalu (dan seterusnya, mis. <strong>${activeCo.foundedYear}</strong> saat ${activeCo.name} didirikan)</li>
                </ul>
              </div>

              ${
                window.SimetaAI && typeof window.SimetaAI.renderSimulationDisclaimerHtml === "function"
                  ? window.SimetaAI.renderSimulationDisclaimerHtml("full")
                  : ""
              }

              <div class="pt-instruct-confirm-bar">
                <label class="pt-confirm-checkbox-label">
                  <input type="checkbox" id="chkFinishedRead" ${finishedReading ? "checked" : ""} />
                  <span>Saya telah selesai membaca bagian ini (Kompatibilitas, Latar Belakang Perusahaan, dan Instruksi Umum).</span>
                </label>
                <button type="button" class="pt-btn-start-exam" id="btnStartPortraiBottom" ${finishedReading ? "" : "disabled"}>
                  Mulai asesmen →
                </button>
              </div>
            </div>
          `;

          const chk = document.getElementById("chkFinishedRead");
          if (chk) {
            chk.addEventListener("change", (e) => {
              finishedReading = e.target.checked;
              const bTop = document.getElementById("btnStartPortraiNow");
              const bBot = document.getElementById("btnStartPortraiBottom");
              if (bTop) bTop.disabled = !finishedReading;
              if (bBot) bBot.disabled = !finishedReading;
            });
          }
        }

        document.querySelectorAll("[data-pre-tab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            stopPreCam();
            preExamTab = btn.getAttribute("data-pre-tab");
            draw();
          });
        });

        const launchExamNow = () => {
          if (!finishedReading) {
            preExamTab = "instruct";
            draw();
            return;
          }
          stopPreCam();
          startedAssessment = true;
          ws.startedAt = ws.startedAt || Date.now();
          persistVoDraft(pool[idx]);
          startTimer(pool[0].durationSec, "portraiTimer", () => {
            clearVoDraft(pool[idx]);
            stopCallTimers();
            activeMod = "eval";
            draw();
          });
          scheduleIncomingCall(15000, 45000);
          draw();
        };

        const bResumePre = document.getElementById("btnResumeVoPrecheck");
        if (bResumePre && savedDraft) {
          bResumePre.addEventListener("click", () => {
            applyVoDraftToWs(item, savedDraft);
            finishedReading = true;
            launchExamNow();
          });
        }
        const bDiscardPre = document.getElementById("btnDiscardVoPrecheck");
        if (bDiscardPre) {
          bDiscardPre.addEventListener("click", () => {
            clearVoDraft(item);
            ws = createWorkspace(item);
            draw();
          });
        }

        const bStartTop = document.getElementById("btnStartPortraiNow");
        if (bStartTop) bStartTop.addEventListener("click", launchExamNow);
        const bStartBot = document.getElementById("btnStartPortraiBottom");
        if (bStartBot) bStartBot.addEventListener("click", launchExamNow);
        const bSwitch = document.getElementById("btnSwitchPreTheme");
        if (bSwitch && typeof onSwitchTheme === "function") {
          bSwitch.addEventListener("click", async () => {
            bSwitch.disabled = true;
            bSwitch.textContent = "⏳ Mengambil Tema Baru...";
            stopPreCam();
            await onSwitchTheme(item);
          });
        }
        return;
      }

      const { emailDone, unresolvedEmailCount, chatDone, callDone, docDone } = getModuleCompletionFlags();

      if (activeMod === "eval") {
        stopCallTimers();
        if (!ws.evalDossier && !ws.evalLoading) {
          ws.evalLoading = true;
          root.innerHTML = `
            <div class="card ai-eval-loader">
              <div class="ai-loader-orb">🧠</div>
              <h3>AI Master Assessor Sedang Mengevaluasi Kinerja Anda...</h3>
              <p>Menjalankan ekstraksi bukti perilaku STAR, kalibrasi matriks BARS (Skala 1.0–5.0), triangulasi 4 modul (Email × Chat × Call × Docs), dan penyusunan 30-60-90 Day IDP.</p>
              <div class="ai-loader-steps">
                <span class="pill pill-green">✓ 1. Ekstraksi Bukti STAR</span>
                <span class="pill pill-amber">⏳ 2. Kalibrasi BARS 1–5</span>
                <span class="pill" style="background:#f1eaff;color:#6d28d9;">⏳ 3. Triangulasi Lintas Modul</span>
                <span class="pill" style="background:#e0f2fe;color:#0369a1;">⏳ 4. Executive Report &amp; IDP</span>
              </div>
            </div>
          `;
          (async () => {
            try {
              if (window.SimetaAI && typeof window.SimetaAI.evaluatePortraiSession === "function") {
                ws.evalDossier = await window.SimetaAI.evaluatePortraiSession({ item, ws, gradeId });
              }
            } catch {}
            ws.evalLoading = false;
            if (ws.evalDossier && !ws.savedToHistory && typeof onSaveScenarioResult === "function") {
              ws.savedToHistory = true;
              try {
                const saveRes = await onSaveScenarioResult({ item, dossier: ws.evalDossier, gradeId });
                ws.saveStatusLabel =
                  saveRes && saveRes.cloudOk
                    ? "✓ Hasil & Feedback Tersimpan Otomatis (Server & Lokal) — Tema ini tidak akan diulang lagi"
                    : "✓ Hasil & Feedback Tersimpan di Riwayat Lokal — Tema ini tidak akan diulang lagi";
              } catch {
                ws.saveStatusLabel = "✓ Hasil & Feedback Tersimpan Lokal";
              }
            }
            draw();
          })();
          return;
        }

        if (ws.evalLoading) return;

        root.innerHTML = `<div class="card ai-dossier-root">${renderExecutiveDossier(item, ws.evalDossier)}</div>`;

        const btnNext = document.getElementById("btnNextPortrai");
        if (btnNext) {
          btnNext.addEventListener("click", () => {
            if (idx + 1 < pool.length) {
              idx++;
              ws = createWorkspace(pool[idx]);
              activeMod = "home";
              startTimer(pool[idx].durationSec, "portraiTimer", () => {
                activeMod = "eval";
                draw();
              });
              scheduleIncomingCall(15000, 45000);
              draw();
            } else {
              if (state.fullFlow) nextInFlow();
              else renderReport();
            }
          });
        }

        const btnPrint = document.getElementById("btnPrintDossier");
        if (btnPrint) {
          btnPrint.addEventListener("click", () => window.print());
        }

        const btnGenNext = document.getElementById("btnGenerateAnotherAiCase");
        if (btnGenNext && window.SimetaAI) {
          btnGenNext.addEventListener("click", () => {
            window.SimetaAI.openScenarioGeneratorModal({
              gradeId,
              onLaunchScenario: (_gId, newScenario) => {
                pool.push(newScenario);
                idx = pool.length - 1;
                ws = createWorkspace(pool[idx]);
                activeMod = "home";
                startTimer(pool[idx].durationSec, "portraiTimer", () => {
                  activeMod = "eval";
                  draw();
                });
                scheduleIncomingCall(15000, 45000);
                draw();
              }
            });
          });
        }

        const sendDebrief = async (presetQ) => {
          const inp = document.getElementById("debriefInput");
          const q = (presetQ || (inp ? inp.value : "")).trim();
          if (!q || ws.debriefThinking) return;
          if (inp) inp.value = "";
          ws.debriefChat.push({ role: "user", text: q });
          ws.debriefThinking = true;
          draw();
          if (window.SimetaAI) {
            const res = await window.SimetaAI.askAssessorDebrief({
              question: q,
              dossier: ws.evalDossier,
              item,
              gradeId
            });
            ws.debriefChat.push({ role: "ai", text: res.text, engine: res.engine });
          }
          ws.debriefThinking = false;
          draw();
        };

        const btnSendDebrief = document.getElementById("btnSendDebrief");
        if (btnSendDebrief) btnSendDebrief.addEventListener("click", () => sendDebrief());
        const debriefInp = document.getElementById("debriefInput");
        if (debriefInp) {
          debriefInp.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendDebrief();
            }
          });
        }
        document.querySelectorAll("[data-debrief-q]").forEach((b) => {
          b.addEventListener("click", () => sendDebrief(b.getAttribute("data-debrief-q")));
        });
        const dBox = document.getElementById("debriefChatBox");
        if (dBox) dBox.scrollTop = dBox.scrollHeight;
        return;
      }

      root.innerHTML = `
        <div class="portrai-shell">
          <!-- Left App Rail (Persis Slide: Home, Chat, Email, Call, Documents) -->
          <aside class="portrai-rail">
            <button class="rail-btn ${activeMod === "home" ? "active" : ""}" data-mod="home">
              <span class="rail-icon">🏠</span>
              <span>Home</span>
            </button>
            <button class="rail-btn ${activeMod === "chat" ? "active" : ""}" data-mod="chat">
              <span class="rail-icon">💬</span>
              <span>Chat</span>
              <span class="rail-badge ${chatDone ? "done" : ""}">${chatDone ? "✓" : ws.contacts.length}</span>
            </button>
            <button class="rail-btn ${activeMod === "email" ? "active" : ""}" data-mod="email">
              <span class="rail-icon">✉️</span>
              <span>Email</span>
              <span class="rail-badge ${emailDone ? "done" : ""}">${emailDone ? "✓" : String(unresolvedEmailCount)}</span>
            </button>
            <button class="rail-btn ${activeMod === "call" ? "active" : ""}" data-mod="call">
              <span class="rail-icon">📞</span>
              <span>Call</span>
              <span class="rail-badge ${callDone ? "done" : ""}">${callDone ? "✓" : "!"}</span>
            </button>
            <button class="rail-btn ${activeMod === "documents" ? "active" : ""}" data-mod="documents">
              <span class="rail-icon">📁</span>
              <span>Docs</span>
              <span class="rail-badge ${docDone ? "done" : ""}">${docDone ? "✓" : Array.isArray(item.formTemplates) ? item.formTemplates.length + 3 : "4"}</span>
            </button>
            <div class="portrai-rail-divider" style="margin-top:auto;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);display:flex;flex-direction:column;gap:8px;width:100%;">
              <button class="rail-btn" type="button" id="btnRailOverview" title="Buka Latar Belakang Perusahaan (${activeCo.name} & 3 Perusahaan Lainnya)">
                <span class="rail-icon">📖</span>
                <span>Profil</span>
              </button>
            </div>
          </aside>

          <!-- Main Virtual Workplace -->
          <section class="portrai-main">
            <div class="portrai-topbar">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span class="pill" style="background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;white-space:nowrap;">● Proctoring &nbsp;|&nbsp; <span style="color:#34d399;">Strong</span></span>
                <span style="font-weight:800;font-size:13px;color:var(--primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${data.title} (${idx + 1}/${pool.length})</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                <div class="timer-pill" id="portraiTimer" title="Sisa Waktu Assessment">25:00</div>
                <button class="btn btn-accent btn-sm" id="btnFinishPortrai" style="white-space:nowrap;">Selesaikan Assessment</button>
              </div>
            </div>
            <div id="voCriticalBannerSlot">${renderCriticalBannerHtml(lastSecondsLeft)}</div>
            ${renderFloatingCallBarHtml(item)}

            <div class="portrai-body">
              ${renderModuleBody(item, emailDone, chatDone, docDone)}
            </div>
          </section>

          <!-- Docked Virtual Assistant (Slide 7: Your AI Assistant — Grounded RAG) -->
          <aside class="portrai-assistant">
            <div class="assistant-head">
              <span>✨ Your AI Assistant</span>
              <span style="font-size:10.5px;background:rgba(255,255,255,0.18);padding:2px 7px;border-radius:99px;">${window.SimetaAI && window.SimetaAI.isLiveLlmReady() ? "🟢 Neural LLM" : "🟣 RAG AI"}</span>
            </div>
            <div style="padding:7px 10px;background:#f8f7fc;border-bottom:1px solid #e6e4ef;font-size:11px;color:#475569;line-height:1.4;">
              <span style="color:#1f8a5b;font-weight:700;">✓ AI Assistant platform diperbolehkan</span> &bull;
              <span style="color:#dc2626;font-weight:700;">✗ AI eksternal dilarang</span>
            </div>
            <div style="padding:8px 10px;border-bottom:1px solid var(--border);background:#fff;">
              <div class="tag-row" style="margin:0;">
                ${(item.aiHints || [])
                  .map((h, i) => `<button class="btn btn-outline-dark btn-sm" style="font-size:11px;padding:4px 8px;" data-ai-hint="${i}">${h.q}</button>`)
                  .join("")}
              </div>
            </div>
            <div class="assistant-messages" id="aiMessages">
              ${ws.aiChat
                .map((m) => {
                  const srcs = Array.isArray(m.sources) && m.sources.length ? m.sources : [`Dokumen ${activeCo.name} & Brief Kasus`];
                  return `
                <div class="chat-msg ${m.role}" style="max-width:94%;font-size:12.5px;">
                  <div class="chat-sender">${m.role === "ai" ? "Your AI Assistant" : "Anda"}</div>
                  <div class="chat-msg-text">${String(m.text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
                  ${
                    m.role === "ai"
                      ? `<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">${srcs
                          .slice(0, 2)
                          .map((s) => `<span class="pill" style="background:#f1eaff;color:#6d28d9;font-size:10px;padding:2px 7px;border:1px solid #d9c6ff;">📄 ${s}</span>`)
                          .join("")}</div>`
                      : ""
                  }
                </div>
              `;
                })
                .join("")}
              ${
                ws.aiThinking
                  ? `<div class="chat-msg ai" style="max-width:90%;font-size:12px;opacity:0.85;">✨ <em>Menelusuri pengetahuan ${activeCo.name} &amp; dokumen kasus...</em></div>`
                  : ""
              }
            </div>
            <div class="assistant-foot">
              <div class="chat-composer compact">
                <textarea id="aiCopilotInput" class="chat-textarea" rows="2" placeholder="Ketik pertanyaan Anda untuk AI Assistant...">${String(ws.aiDraft || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</textarea>
                <div class="chat-composer-foot">
                  <span class="chat-composer-hint">Enter: baris baru • Ctrl+Enter: kirim</span>
                  <button class="btn btn-primary btn-sm" id="btnAskAi">Kirim ➤</button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      `;

      bindEvents(item);
      if (restoreFocusId) {
        const refEl = document.getElementById(restoreFocusId);
        if (refEl && typeof refEl.focus === "function") {
          refEl.focus();
          if (typeof restoreSelStart === "number" && typeof refEl.setSelectionRange === "function") {
            try {
              refEl.setSelectionRange(restoreSelStart, restoreSelEnd);
            } catch {}
          }
        }
      }
    }

    function renderModuleBody(item, emailDone, chatDone, docDone) {
      // SLIDE 2 & 9: HOME DASHBOARD (Message from the Executives + Notification Center)
      if (activeMod === "home") {
        const uname = state.currentUser ? state.currentUser.full_name : "Peserta";
        const activeCo = getActiveCompany(item);
        const simRole = activeCo ? activeCo.simRole : (gradeId === "BOD-3" ? "GM of Earth Manufacturing" : "AVP of Earth Operation");
        const emailCount = (ws.emailThreads || []).length;
        const tplCount = Array.isArray(item.formTemplates) ? item.formTemplates.length : 0;
        return `
          <div style="margin-bottom:16px;">
            <div style="font-size:13px;color:var(--text-muted);font-weight:600;">Hi ${uname}</div>
            <h2 style="font-size:22px;color:var(--primary);font-weight:800;">Welcome, ${simRole}</h2>
          </div>

          <div class="grid-2 portrai-home-grid" style="align-items:start;">
            <div class="card" style="padding:0;overflow:hidden;margin-bottom:0;">
              <div style="background:linear-gradient(135deg,#002B49,#0A3D62);color:#fff;padding:12px 16px;font-weight:700;font-size:13.5px;display:flex;justify-content:space-between;">
                <span>📌 Message from the Executives</span>
                <span style="font-size:11.5px;opacity:0.85;">${activeCo ? activeCo.name : "SIMETA"} • Page 1 / 1</span>
              </div>
              <div style="padding:18px;font-size:13.5px;line-height:1.65;">
                <div style="font-weight:800;color:var(--primary);margin-bottom:8px;">President Director — Arahan Awal Sesi</div>
                <p style="margin-bottom:10px;">Dear ${uname},</p>
                <p style="margin-bottom:10px;">
                  Selamat bergabung dalam peran Anda sebagai <strong>${simRole}</strong>. Fokus utama kita adalah menangani seluruh isu strategis terkait:
                  <strong>"${item.title}"</strong> (Unit: ${item.unit}).
                </p>
                <p style="margin-bottom:10px;">
                  Mohon tinjau seluruh dokumen referensi di menu <strong>Docs</strong>${tplCount ? ` (termasuk <strong>${tplCount} Template Formulir</strong> wajib isi)` : ""}, balas setiap <strong>Email (${emailCount} kasus)</strong> dan <strong>Chat (${ws.contacts.length} channel)</strong> yang masuk secara tepat menggunakan <strong>Matriks Eisenhower</strong>,
                  serta berikan arahan tegas pada sesi <strong>Call</strong> bersama rekan kerja Anda.
                </p>
                <p style="font-weight:700;color:var(--primary);">Best regards,<br/>President Director</p>
              </div>
            </div>

            <div>
              <h4 style="color:var(--primary);margin-bottom:10px;">Notification Center</h4>
              <div style="display:flex;flex-direction:column;gap:10px;">
                <div class="memo-box" style="margin:0;border-left-color:var(--primary-light);background:#fff;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>💬 Chats (${ws.contacts.length} channel)</strong>
                    <button class="btn btn-outline-dark btn-sm" data-mod="chat">View Chats</button>
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${ws.contacts.map((c) => c.name).slice(0, 3).join(", ")}${ws.contacts.length > 3 ? ` +${ws.contacts.length - 3} lainnya` : ""} menunggu respon.</div>
                </div>

                <div class="memo-box" style="margin:0;border-left-color:var(--accent);background:#fff;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>✉️ Emails (${emailCount} pesan masuk)</strong>
                    <button class="btn btn-outline-dark btn-sm" data-mod="email">View Mails</button>
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${emailCount > 2 ? `${emailCount} Kasus In-Basket (Kuadran I, II, IV Matriks Eisenhower)` : item.email.subject}</div>
                </div>

                <div class="memo-box" style="margin:0;border-left-color:var(--emerald);background:#fff;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>📁 Documents${tplCount ? ` &amp; ${tplCount} Template Formulir` : ""}</strong>
                    <button class="btn btn-outline-dark btn-sm" data-mod="documents">Open Docs</button>
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${item.documents.title}${tplCount ? ` • ${tplCount} Formulir Kerja Interaktif` : ""}</div>
                </div>

                <div class="memo-box" style="margin:0;border-left-color:#ef4444;background:#fff;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>📞 Coming Up Call</strong>
                    <button class="btn btn-outline-dark btn-sm" data-mod="call">Open Call</button>
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${item.call.partnerName} siap menghubungi Anda.</div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // SLIDE 3: EMAIL (Interactive Multi-Turn Thread — Balas Terus Hingga Kasus Selesai)
      if (activeMod === "email") {
        const threads = ws.emailThreads || [];
        const cur = threads[ws.selectedEmail] || threads[0];
        const escMail = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>");
        const awaitingCount = threads.filter((t) => t.status === "awaiting_reply").length;
        const resolvedCount = threads.filter((t) => t.status === "resolved").length;
        const statusMeta = (t, i) => {
          if (t.thinking) return { label: "⏳ MENUNGGU BALASAN...", bg: "#dbeafe", color: "#1d4ed8" };
          if (t.status === "resolved") return { label: "✓ KASUS SELESAI", bg: "var(--emerald-soft)", color: "#065f46" };
          if (t.status === "awaiting_reply") return { label: "📩 BALASAN BARU • JAWAB LAGI", bg: "#fee2e2", color: "#991b1b" };
          return { label: i === 0 ? "PRIORITAS TINGGI" : "PERLU RESPON", bg: "#fef3c7", color: "#92400e" };
        };

        return `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn ${ws.emailTab === "inbox" ? "btn-primary" : "btn-outline-dark"} btn-sm" id="btnTabInbox">📥 Inbox (${threads.length})</button>
              <button class="btn ${ws.emailTab === "draft" ? "btn-primary" : "btn-outline-dark"} btn-sm" id="btnTabDraft">📝 Draft</button>
            </div>
            <span style="font-size:12px;color:${awaitingCount > 0 ? "#b91c1c" : "var(--text-muted)"};font-weight:${awaitingCount > 0 ? "700" : "500"};">
              ${
                awaitingCount > 0
                  ? `📩 Ada ${awaitingCount} balasan lanjutan dari stakeholder — jawab terus hingga kasus selesai!`
                  : resolvedCount === threads.length
                  ? "✓ Seluruh utas email telah selesai & disepakati stakeholder."
                  : "Balas seluruh email & tanggapi setiap balasan lanjutan hingga kasus selesai."
              }
            </span>
          </div>

          <div class="email-layout">
            <div class="email-list">
              ${threads
                .map((em, i) => {
                  const st = statusMeta(em, i);
                  const lastMsg = em.messages[em.messages.length - 1];
                  return `
                <div class="email-item ${ws.selectedEmail === i ? "active" : ""}" data-email-idx="${i}">
                  <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);">
                    <span class="email-item-sender">${em.caseCode ? `[${em.caseCode}] ` : ""}${em.senderName}</span>
                    <span>${(lastMsg && lastMsg.time) || em.time}</span>
                  </div>
                  <div class="email-item-subj">${em.subject}</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:5px;flex-wrap:wrap;">
                    <span class="tag" style="background:${st.bg};color:${st.color};font-weight:700;">${st.label}</span>
                    ${em.quadrant ? `<span class="eisenhower-pill ${em.quadrantType || "q2"}">${em.quadrant}</span>` : `<span style="font-size:10.5px;color:var(--text-muted);">${em.messages.length} pesan</span>`}
                  </div>
                </div>
              `;
                })
                .join("")}
            </div>
            <div>
              <div style="margin-bottom:10px;padding:10px 14px;border-radius:10px;background:var(--ent-surface-subtle,#f8fafc);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
                    ${cur.caseCode ? `<span class="pill" style="background:#0f172a;color:#fff;font-size:10.5px;padding:2px 8px;">${cur.caseCode}</span>` : ""}
                    ${cur.quadrant ? `<span class="eisenhower-pill ${cur.quadrantType || "q2"}">${cur.quadrant}</span>` : ""}
                  </div>
                  <h4 style="margin:0;font-size:15px;color:var(--primary);">${cur.subject}</h4>
                  <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;"><strong>Dari:</strong> ${cur.from}</div>
                </div>
                <span class="tag" style="background:${statusMeta(cur, ws.selectedEmail).bg};color:${statusMeta(cur, ws.selectedEmail).color};font-weight:700;">
                  ${statusMeta(cur, ws.selectedEmail).label}
                </span>
              </div>
              ${
                cur.noCcNotice
                  ? `<div class="feedback-box warn" style="margin:0 0 10px;padding:9px 12px;font-size:12px;">
                       <strong>⚠ Kendala Teknis Sistem Email (Tanpa Fitur CC):</strong> Fitur <em>Carbon Copy (CC)</em> tidak berfungsi pada kasus ini. Pastikan Anda mengirimkan arahan secara terpisah/paralel kepada masing-masing pihak terkait agar koordinasi tetap sinkron.
                     </div>`
                  : ""
              }

              <!-- Full Chronological Email Thread -->
              <div id="emailThreadBox" style="display:flex;flex-direction:column;gap:10px;max-height:320px;overflow-y:auto;margin-bottom:12px;padding-right:2px;">
                ${cur.messages
                  .map(
                    (m, mi) => `
                  <div class="memo-box" style="margin:0;border-left-color:${m.role === "user" ? "#0284c7" : mi > 0 ? "#d97706" : "var(--primary)"};background:${m.role === "user" ? "linear-gradient(135deg,#eff6ff 0%,#f8fafc 100%)" : mi > 0 ? "linear-gradient(135deg,#fffbeb 0%,#ffffff 100%)" : "#ffffff"};">
                    <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--text-muted);margin-bottom:6px;">
                      <strong>${m.role === "user" ? "📤 Anda (Balasan Terkirim)" : mi > 0 ? `📩 Re: ${m.sender}` : `📨 ${m.sender}`}</strong>
                      <span>${m.time || ""}</span>
                    </div>
                    <div style="font-size:13px;line-height:1.58;color:var(--ent-text,#0f172a);">${m.isHtml ? m.text : escMail(m.text)}</div>
                  </div>
                `
                  )
                  .join("")}
                ${
                  cur.thinking
                    ? `<div class="memo-box" style="margin:0;border-left-color:#3b82f6;background:#eff6ff;font-size:12.5px;color:#1e40af;">
                         ✉️ <em>${cur.senderName} sedang membaca balasan Anda dan mengetik respon email...</em>
                       </div>`
                    : ""
                }
              </div>

              ${
                cur.status === "awaiting_reply"
                  ? `<div class="feedback-box warn" style="margin:0 0 10px;padding:9px 12px;font-size:12.5px;">
                       <strong>📩 Ada Balasan Lanjutan — Kasus Belum Selesai:</strong> Jawab poin klarifikasi/keberatan terbaru dari <strong>${cur.senderName}</strong> di bawah ini hingga disepakati &amp; tuntas.
                     </div>`
                  : cur.status === "resolved"
                  ? `<div class="feedback-box" style="margin:0 0 10px;padding:9px 12px;font-size:12.5px;border-left-color:#10b981;background:#ecfdf5;color:#065f46;">
                       <strong>✓ Kasus pada Utas Email Ini Selesai!</strong> Stakeholder telah menyepakati arahan Anda. Anda dapat beralih ke email/modul lain atau tetap mengirim catatan tambahan bila perlu.
                     </div>`
                  : ""
              }

              <label for="emailReplyInput" style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">
                ${cur.status === "awaiting_reply" ? "Tulis Balasan Lanjutan Anda:" : "Balasan Email Anda:"}
              </label>
              <textarea class="textarea-box" id="emailReplyInput" style="min-height:110px;" placeholder="Yth. Bapak/Ibu...\n\nMenindaklanjuti email di atas, berikut keputusan, PIC, mitigasi risiko, dan timeline kami...">${ws.emailReplies[ws.selectedEmail] || ""}</textarea>
              <div style="display:flex;justify-content:flex-end;margin-top:10px;">
                <button class="btn btn-primary btn-sm" id="btnSendEmail" ${cur.thinking ? "disabled" : ""}>
                  ${cur.thinking ? "⏳ Mengirim..." : cur.status === "awaiting_reply" ? "Kirim Balasan Lanjutan ➤" : cur.status === "resolved" ? "Kirim Catatan Tambahan ➤" : "Kirim Balasan Email ➤"}
                </button>
              </div>
            </div>
          </div>
        `;
      }

      // SLIDE 4: CHAT (Multi-contact sidebar + Live chat)
      if (activeMod === "chat") {
        const curC = ws.contacts[ws.activeContact];
        const callPersona = getCallPartnerPersona(item);
        return `
          <div class="email-layout">
            <div class="email-list">
              <div style="padding:10px 12px;font-weight:800;font-size:12px;color:var(--primary);border-bottom:1px solid var(--border);background:#fff;display:flex;justify-content:space-between;align-items:center;">
                <span># Koordinasi Tim</span>
                <span class="pill" style="background:#f1eaff;color:#6d28d9;font-size:10.5px;padding:2px 7px;">${ws.contacts.length} Channel</span>
              </div>
              ${ws.contacts
                .map(
                  (c, i) => `
                <div class="email-item ${ws.activeContact === i ? "active" : ""}" data-contact-idx="${i}">
                  <div class="email-item-sender">${c.name}</div>
                  <div style="font-size:11.5px;color:var(--text-muted);">${c.role}</div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px;">
                    <span class="tag" style="display:inline-block;">${c.messages.filter((m) => m.role === "user").length} balasan</span>
                    ${c.quadrant ? `<span class="eisenhower-pill ${c.quadrantType || "q3"}">${c.quadrant}</span>` : ""}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
            <div>
              <div style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div>
                  <strong style="color:var(--primary);">${curC.name}</strong>
                  <span class="pill" style="background:#f1eaff;color:#6d28d9;margin-left:6px;font-size:11px;">${curC.role}</span>
                  <span class="pill pill-green" style="margin-left:4px;">● Online</span>
                </div>
                <button type="button" class="btn btn-emerald btn-sm" id="btnCallFromChat" style="padding:5px 12px;font-size:12px;">
                  📞 Panggil ${callPersona.personName}
                </button>
              </div>
              <div class="ai-trust-strip">
                <div class="ai-trust-left">
                  <span class="ai-trust-label">Psikologi Stakeholder:</span>
                  <span class="ai-mood-pill" style="background:${(curC.mood && curC.mood.color) || "#d97706"}18;color:${(curC.mood && curC.mood.color) || "#d97706"};border-color:${(curC.mood && curC.mood.color) || "#d97706"}44;">${(curC.mood && curC.mood.label) || "🤔 Kritis"}</span>
                </div>
                <div class="ai-trust-meter">
                  <span>Kepercayaan: <strong>${typeof curC.trust === "number" ? curC.trust : 50}%</strong></span>
                  <div class="ai-trust-track">
                    <div class="ai-trust-fill" style="width:${typeof curC.trust === "number" ? curC.trust : 50}%;background:${(curC.mood && curC.mood.color) || "#0077B6"};"></div>
                  </div>
                </div>
              </div>
              <div class="chat-box" id="chatBox" style="max-height:340px;">
                ${curC.messages
                  .map(
                    (m) => `
                  <div class="chat-msg ${m.role}">
                    <div class="chat-sender">${m.sender}</div>
                    <div class="chat-msg-text">${String(m.text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
                  </div>
                `
                  )
                  .join("")}
                ${
                  curC.typing
                    ? `<div class="chat-msg ai" style="opacity:0.85;font-style:italic;">✨ ${curC.name} sedang mengetik tanggapan...</div>`
                    : ""
                }
              </div>
              <div class="chat-composer">
                <textarea id="chatInput" class="chat-textarea" rows="3" placeholder="Ketik pesan balasan Anda di sini... (Tekan Enter untuk membuat paragraf baru)">${String((ws.chatDrafts && ws.chatDrafts[ws.activeContact]) || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</textarea>
                <div class="chat-composer-foot">
                  <span class="chat-composer-hint">↵ Enter untuk paragraf baru • Ctrl + Enter untuk kirim</span>
                  <button class="btn btn-primary btn-sm" id="btnSendChat">Kirim Pesan ➤</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // SLIDE 5: CALL (Left Video Tiles + Right Live Auto-Transcript)
      if (activeMod === "call") {
        const persona = getCallPartnerPersona(item);
        const voices = getIndonesianVoices();
        return `
          <div class="grid-2 portrai-call-grid" style="align-items:start;">
            <div>
              <div class="call-stage" style="margin-bottom:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
                  <span class="pill ${ws.callStarted ? "pill-green" : "pill-amber"}">
                    ${
                      ws.callStarted
                        ? "● Sambungan Telepon Aktif • <span id='callElapsedEl'>" +
                          String(Math.floor(ws.callSeconds / 60)).padStart(2, "0") +
                          ":" +
                          String(ws.callSeconds % 60).padStart(2, "0") +
                          "</span>"
                        : ws.callEnded
                        ? "Panggilan Selesai"
                        : "Siap Terhubung"
                    }
                  </span>
                  <button class="btn ${ws.callStarted ? "btn-danger" : "btn-emerald"} btn-sm" id="btnToggleCall">
                    ${ws.callStarted ? "📞 Akhiri Telepon" : "📞 Hubungkan Telepon"}
                  </button>
                </div>

                <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:12px;">
                  <div class="call-tile ${ws.callStarted && isPartnerSpeaking ? "speaking" : ""}" id="callPartnerTile">
                    <div class="call-avatar" style="background:linear-gradient(135deg,#0077B6,#002B49);">${persona.initials}</div>
                    <div style="font-weight:800;font-size:14.5px;">${persona.personName}</div>
                    <div style="font-size:12px;color:#cbd5e1;">${persona.roleTitle}</div>
                    <div style="margin-top:6px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                      <span class="pill" style="background:rgba(255,255,255,0.12);color:#f8fafc;font-size:10.5px;padding:2px 8px;">
                        ${ws.callThinking ? "🧠 Merespon arahan Anda..." : (ws.callMood && ws.callMood.label) || "🤔 Menunggu Arahan"}
                      </span>
                      <span class="pill" style="background:rgba(16,185,129,0.22);color:#86efac;font-size:10.5px;padding:2px 8px;">
                        Trust: ${typeof ws.callTrust === "number" ? ws.callTrust : 50}%
                      </span>
                    </div>
                  </div>
                  <div class="call-tile ${ws.callStarted && !isPartnerSpeaking && !isCallMicMuted ? "speaking" : ""}" id="callSelfTile">
                    ${
                      callCamStream
                        ? `<video id="callSelfCam" autoplay muted playsinline style="width:100%;max-height:110px;border-radius:8px;object-fit:cover;background:#000;margin-bottom:6px;"></video>`
                        : `<div class="call-avatar" style="background:linear-gradient(135deg,#F37021,#FF8C38);">ANDA</div>`
                    }
                    <div style="font-weight:700;font-size:14px;">${state.currentUser ? state.currentUser.full_name : "Peserta"}</div>
                    <div id="callSelfStatus" style="font-size:11.5px;color:#94a3b8;">${
                      ws.callStarted
                        ? isCallMicMuted
                          ? "🔇 Mic OFF (Klik untuk bicara)"
                          : isPartnerSpeaking
                          ? "⏸️ Mic terjeda saat rekan berbicara"
                          : "🎙️ Mic ON — Mendengarkan suara Anda"
                        : "Peserta Assessment"
                    }</div>
                  </div>
                </div>

                <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                  <button class="btn ${!ws.callStarted ? "btn-outline" : isCallMicMuted ? "btn-danger" : "btn-emerald"} btn-sm" id="btnToggleAutoMic">
                    ${
                      !ws.callStarted
                        ? "🎙️ Mic Siap"
                        : isCallMicMuted
                        ? "🔇 Mic OFF (Klik untuk Bicara)"
                        : isPartnerSpeaking
                        ? "🎙️ Mic ON (Klik Potong Bicara)"
                        : "🎙️ Mic ON (Klik Selesai / OFF)"
                    }
                  </button>
                  <button class="btn btn-outline btn-sm" id="btnReplayVoice">🔊 Putar Ulang Suara</button>
                  <button class="btn btn-outline btn-sm" id="btnToggleCallCam">${callCamStream ? "Matikan Kamera" : "📹 Kamera"}</button>
                </div>
                ${
                  ws.callAudioUrl
                    ? `<div style="margin-top:10px;text-align:center;">
                         <audio controls src="${ws.callAudioUrl}" style="width:100%;height:32px;"></audio>
                         <div style="font-size:11px;color:#86efac;margin-top:3px;">${ws.callAudioSavedLabel || "✓ Rekaman panggilan tersimpan"}</div>
                       </div>`
                    : ""
                }
                <div style="margin-top:10px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                  <select id="voiceSelect" class="select-input" style="width:100%;max-width:290px;min-width:0;padding:5px 10px;font-size:11.5px;background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.22);">
                    <option value="" style="color:#0f172a;" ${selectedVoiceName === "" ? "selected" : ""}>Suara AI: Otomatis Dwibahasa (${persona.personName})</option>
                    <option value="__cloud_neural__" style="color:#0f172a;" ${selectedVoiceName === "__cloud_neural__" ? "selected" : ""}>Suara AI: Cloud WaveNet (ID + EN)</option>
                    ${voices
                      .map(
                        (v) =>
                          `<option value="${v.name}" style="color:#0f172a;" ${selectedVoiceName === v.name ? "selected" : ""}>${isTrueNeuralOsVoice(v) ? "✨ Neural: " : "Suara Perangkat: "}${v.name}</option>`
                      )
                      .join("")}
                  </select>
                  <select id="sttLangSelect" class="select-input" style="width:100%;max-width:290px;min-width:0;padding:5px 10px;font-size:11.5px;background:rgba(255,255,255,0.12);color:#e2e8f0;border-color:rgba(255,255,255,0.22);" title="Bahasa pengenalan suara mikrofon">
                    <option value="id-ID" style="color:#0f172a;" ${selectedSttLang === "id-ID" ? "selected" : ""}>🎙️ Dengar: Auto (ID + EN + Korporat)</option>
                    <option value="en-US" style="color:#0f172a;" ${selectedSttLang === "en-US" ? "selected" : ""}>🎙️ Dengar: English Penuh (en-US)</option>
                  </select>
                </div>
                ${
                  !voices.some(isTrueNeuralOsVoice)
                    ? `<div style="font-size:10.5px;color:#cbd5e1;margin-top:5px;line-height:1.35;text-align:center;">Deteksi bahasa aktif: <strong>Indonesia, English, Campuran &amp; Korporat (PIC/SLA/Timeline)</strong> • Suara neural Microsoft paling jernih di <strong>Edge</strong> atau Proxy <code>/tts</code>.</div>`
                    : `<div style="font-size:10.5px;color:#86efac;margin-top:5px;line-height:1.35;text-align:center;">✨ Neural Dwibahasa Aktif (Indonesia + English + Istilah Rapat Korporat)</div>`
                }
              </div>
            </div>

            <div>
              <div class="card" style="padding:16px;margin-bottom:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
                  <h4 style="color:var(--primary);margin:0;">Live Call Transcript</h4>
                  <span style="font-size:11.5px;color:var(--text-muted);font-weight:600;">Paham ID, English, Campuran &amp; Istilah Rapat • Pengingat diam aktif</span>
                </div>

                <div id="callAutoMicBadge" class="call-live-status ${getCallLiveBadgeSpec().cls}">
                  ${getCallLiveBadgeSpec().html}
                </div>

                <div class="chat-box" id="callTranscriptBox" style="max-height:280px;background:#f8fafc;margin-top:10px;">
                  ${ws.callTranscript
                    .map((t) => {
                      const lbl = t.langLabel || (t.text ? detectSpeechLang(t.text).shortLabel : "");
                      return `
                    <div style="padding:10px 12px;background:${
                      t.speaker === "Anda"
                        ? "linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)"
                        : t.isReminder
                        ? "#fffbeb"
                        : "#ffffff"
                    };border-radius:10px;border:1px solid ${
                      t.speaker === "Anda" ? "#93c5fd" : t.isReminder ? "#fcd34d" : "var(--border)"
                    };font-size:13px;line-height:1.55;">
                      <div style="font-weight:800;color:${
                        t.speaker === "Anda" ? "var(--accent)" : t.isReminder ? "#b45309" : "var(--primary)"
                      };margin-bottom:3px;font-size:11.5px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <span>${t.speaker}</span>
                        <span style="display:inline-flex;gap:5px;align-items:center;">
                          ${lbl ? `<span style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(15,23,42,0.07);color:#334155;font-weight:700;">🌐 ${lbl}</span>` : ""}
                          ${t.isReminder ? `<span style="font-size:10.5px;font-weight:700;">⏰ Menunggu Respon</span>` : ""}
                        </span>
                      </div>
                      <div class="chat-msg-text">${t.text}</div>
                    </div>
                  `;
                    })
                    .join("")}
                  <div id="callLiveSpeechBubble" style="display:${
                    liveFinalBuffer || liveInterimBuffer ? "block" : "none"
                  };padding:10px 12px;background:#fff7ed;border-radius:10px;border:1.5px dashed #fb923c;font-size:13px;line-height:1.55;">
                    <div style="font-weight:800;color:#ea580c;margin-bottom:3px;font-size:11.5px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <span>🎙️ Anda (sedang berbicara — klik Mic OFF atau jeda 2 dtk)...</span>
                      <span id="callLiveLangTag" style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(234,88,12,0.12);color:#c2410c;">🌐 ${(liveFinalBuffer || liveInterimBuffer) ? detectSpeechLang(`${liveFinalBuffer} ${liveInterimBuffer}`).label : "Auto ID/EN/Korporat"}</span>
                    </div>
                    <div id="callLiveSpeechText" class="chat-msg-text" style="color:#0f172a;">${cleanSpeechText(`${liveFinalBuffer} ${liveInterimBuffer}`, item)}</div>
                  </div>
                </div>

                <div class="chat-composer compact" style="margin-top:10px;">
                  <textarea class="chat-textarea" id="callRespInput" rows="2" placeholder="Suara Anda otomatis muncul di sini saat Mic ON (atau ketik manual jika tanpa mikrofon)...">${ws.callResponse}</textarea>
                  <div class="chat-composer-foot">
                    <span class="chat-composer-hint">Mic ON untuk bicara → klik Mic OFF saat selesai • atau jeda 2 detik / tekan Enter</span>
                    <button class="btn btn-primary btn-sm" id="btnSendCallReply">Kirim Sekarang ➤</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // SLIDE 6: DOCUMENTS (Folders + All Files Table + Working Editor)
      function getDocFiles(it) {
        return [
          { name: it.documents.title, date: "Hari ini • 08:30", owner: "Executive Office", loc: "Project_X", content: it.documents.brief },
          { name: "Pedoman Tata Kelola & Batas Kewenangan", date: "Hari ini • 08:45", owner: "Compliance Div", loc: "Policy_Docs", content: "Setiap keputusan bisnis wajib mempertimbangkan keseimbangan antara target pertumbuhan, kepatuhan SOP/regulasi, serta mitigasi risiko operasional." },
          { name: "Ringkasan KPI & SLA Layanan Mitra", date: "Hari ini • 09:00", owner: "Operations", loc: "Reports", content: "Target SLA layanan minimal 90% tepat waktu dengan tingkat akurasi dokumen 100%. Eskalasi anomali wajib didokumentasikan secara tertulis." }
        ];
      }

      if (activeMod === "documents") {
        const activeCo = getActiveCompany(item);
        const files = getDocFiles(item);
        const opened = files[ws.openedFileIdx] || files[0];
        const templates = Array.isArray(item.formTemplates) ? item.formTemplates : [];
        const hasForms = templates.length > 0;
        const activeTplIdx = Math.min(ws.selectedTemplateIdx || 0, Math.max(0, templates.length - 1));
        const activeTpl = templates[activeTplIdx];
        const escAttr = (v) => String(v || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const escHtml = (v) => String(v || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const fv = ws.formValues || {};

        const renderTemplateBody = (tpl) => {
          if (!tpl) return "";
          return (tpl.sections || [])
            .map((sec) => {
              if (sec.type === "comparison") {
                return `
                  <div class="vo-form-section">
                    <h4 class="vo-form-sec-title">${sec.heading}</h4>
                    <div class="mobile-table-wrap">
                      <table class="data-table vo-form-table">
                        <thead>
                          <tr>
                            <th style="width:18%;">Aspek Analisis</th>
                            <th style="width:41%;">${sec.col1Title}</th>
                            <th style="width:41%;">${sec.col2Title}</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${(sec.rows || [])
                            .map(
                              (r) => `
                            <tr>
                              <td><strong>${r.label}</strong></td>
                              <td><textarea class="vo-form-input" data-form-field="${r.key}_c1" placeholder="${escAttr(r.ph1)}">${escHtml(fv[`${r.key}_c1`] || "")}</textarea></td>
                              <td><textarea class="vo-form-input" data-form-field="${r.key}_c2" placeholder="${escAttr(r.ph2)}">${escHtml(fv[`${r.key}_c2`] || "")}</textarea></td>
                            </tr>
                          `
                            )
                            .join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `;
              }
              if (sec.type === "grid") {
                return `
                  <div class="vo-form-section">
                    <h4 class="vo-form-sec-title">${sec.heading}</h4>
                    <div class="mobile-table-wrap">
                      <table class="data-table vo-form-table">
                        <thead>
                          <tr>${(sec.columns || []).map((col) => `<th>${col}</th>`).join("")}</tr>
                        </thead>
                        <tbody>
                          ${(sec.rows || [])
                            .map(
                              (r) => `
                            <tr>
                              <td style="width:12%;font-weight:700;">${r.label}</td>
                              ${(r.fields || [])
                                .map(
                                  (ph, fi) => `
                                <td><textarea class="vo-form-input" data-form-field="${r.key}_f${fi}" placeholder="${escAttr(ph)}">${escHtml(fv[`${r.key}_f${fi}`] || "")}</textarea></td>
                              `
                                )
                                .join("")}
                            </tr>
                          `
                            )
                            .join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `;
              }
              return `
                <div class="vo-form-section">
                  <h4 class="vo-form-sec-title">${sec.heading}</h4>
                  <div class="mobile-table-wrap">
                    <table class="data-table vo-form-table">
                      <thead><tr><th style="width:28%;">Komponen Rencana</th><th>Isian Eksekutif Anda</th></tr></thead>
                      <tbody>
                        ${(sec.rows || [])
                          .map(
                            (r) => `
                          <tr>
                            <td><strong>${r.label}</strong></td>
                            <td><textarea class="vo-form-input" data-form-field="${r.key}" placeholder="${escAttr(r.ph)}">${escHtml(fv[r.key] || "")}</textarea></td>
                          </tr>
                        `
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                </div>
              `;
            })
            .join("");
        };

        return `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${hasForms ? `<button class="btn ${ws.docView === "forms" ? "btn-primary" : "btn-outline-dark"} btn-sm" id="btnDocForms">📋 Isi Formulir (${templates.length})</button>` : ""}
              <button class="btn ${ws.docView === "files" ? "btn-primary" : "btn-outline-dark"} btn-sm" id="btnDocFiles">📁 Folders &amp; All Files</button>
              <button class="btn ${ws.docView === "editor" ? "btn-primary" : "btn-outline-dark"} btn-sm" id="btnDocEditor">📝 Buat / Edit Dokumen Kerja</button>
              <button class="btn btn-accent btn-sm" type="button" id="btnDocOpenOverview">📖 Buka Latar Belakang Perusahaan (${activeCo.name} — 10 Halaman)</button>
            </div>
            <span style="font-size:12px;color:var(--text-muted);">${ws.docSavedAt ? "✓ Disimpan otomatis " + ws.docSavedAt : "✓ Auto-save aktif"}</span>
          </div>

          ${
            ws.docView === "forms" && hasForms
              ? `
            <div class="vo-tpl-tabs">
              ${templates
                .map(
                  (t, ti) => `
                <button type="button" class="btn ${activeTplIdx === ti ? "btn-primary" : "btn-outline-dark"} btn-sm" data-tpl-idx="${ti}">
                  ${ti === 0 ? "📄 Template 1 (Case 1)" : `📄 Template ${ti + 1} (Case 6)`}
                </button>
              `
                )
                .join("")}
            </div>
            <div class="memo-box" style="margin:0 0 12px;border-left-color:var(--primary);background:#f8fafc;">
              <div style="font-weight:800;color:var(--primary);font-size:14px;">${activeTpl.title}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${activeTpl.subtitle}</div>
            </div>
            ${renderTemplateBody(activeTpl)}
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button class="btn btn-primary btn-sm" id="btnSaveForms">💾 Simpan Isian Formulir</button>
            </div>
          `
              : ws.docView === "files"
              ? `
            <div class="portrai-folders-grid">
              <div class="rubric-item" style="text-align:center;">📁 <strong>Company_Overview</strong></div>
              <div class="rubric-item" style="text-align:center;">📁 <strong>Project_X</strong></div>
              <div class="rubric-item" style="text-align:center;">📁 <strong>Policy_Docs</strong></div>
              <div class="rubric-item" style="text-align:center;">📁 <strong>Reports</strong></div>
            </div>

            <div class="mobile-table-wrap">
            <table class="data-table">
              <thead><tr><th>File Name</th><th>Date Created</th><th>Owner</th><th>Location</th><th>Aksi</th></tr></thead>
              <tbody>
                <tr style="background:#f0fdf4;">
                  <td><strong>📘 Latar Belakang Perusahaan — ${activeCo.name} (10 Halaman Lengkap)</strong></td>
                  <td>20XX • 08:00</td>
                  <td>SIMETA Assessment Center</td>
                  <td>📁 Company_Overview</td>
                  <td><button class="btn btn-emerald btn-sm" type="button" id="btnTableOpenOverview">Buka Booklet</button></td>
                </tr>
                ${files
                  .map(
                    (f, fi) => `
                  <tr style="background:${ws.openedFileIdx === fi ? "#eff6ff" : "#fff"};">
                    <td><strong>📄 ${f.name}</strong></td>
                    <td>${f.date}</td>
                    <td>${f.owner}</td>
                    <td>📁 ${f.loc}</td>
                    <td><button type="button" class="btn ${ws.openedFileIdx === fi ? "btn-primary" : "btn-outline-dark"} btn-sm" data-open-file="${fi}">📖 Baca</button></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
            </div>

            <div id="docPreviewBox" class="memo-box" style="margin-top:14px;border-left-color:var(--emerald);background:#f0fdf4;">
              <h4>📄 Pratinjau Dokumen: ${opened.name}</h4>
              <p>${opened.content}</p>
            </div>
          `
              : `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div>
                <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">1. Ringkasan Eksekutif &amp; Keputusan Utama</label>
                <textarea class="textarea-box" id="docExecInput" style="min-height:85px;" placeholder="Ringkasan keputusan strategis/manajerial Anda...">${ws.docExecSummary}</textarea>
              </div>
              <div>
                <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">2. Analisa Data, Rasio, &amp; Risiko</label>
                <textarea class="textarea-box" id="docAnalInput" style="min-height:95px;" placeholder="Analisa angka portofolio, SLA, atau kepatuhan...">${ws.docAnalysis}</textarea>
              </div>
              <div>
                <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">3. Rencana Aksi &amp; Mitigasi (PIC &amp; Timeline)</label>
                <textarea class="textarea-box" id="docPlanInput" style="min-height:95px;" placeholder="Langkah implementasi, target waktu, dan kontrol...">${ws.docActionPlan}</textarea>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:10px;">
              <button class="btn btn-primary btn-sm" id="btnSaveDoc">Simpan Dokumen Kerja</button>
            </div>
          `
          }
        `;
      }
      return "";
    }

    function saveDrafts() {
      const em = document.getElementById("emailReplyInput");
      if (em) ws.emailReplies[ws.selectedEmail] = em.value;
      const ch = document.getElementById("chatInput");
      if (ch) {
        if (!ws.chatDrafts) ws.chatDrafts = {};
        ws.chatDrafts[ws.activeContact] = ch.value;
      }
      const aiIn = document.getElementById("aiCopilotInput");
      if (aiIn) ws.aiDraft = aiIn.value;
      const cl = document.getElementById("callRespInput");
      if (cl) ws.callResponse = cl.value;
      const d1 = document.getElementById("docExecInput");
      if (d1) ws.docExecSummary = d1.value;
      const d2 = document.getElementById("docAnalInput");
      if (d2) ws.docAnalysis = d2.value;
      const d3 = document.getElementById("docPlanInput");
      if (d3) ws.docActionPlan = d3.value;
      document.querySelectorAll("[data-form-field]").forEach((el) => {
        const key = el.getAttribute("data-form-field");
        if (!ws.formValues) ws.formValues = {};
        if (key) ws.formValues[key] = el.value;
      });
      persistVoDraft(pool[idx]);
    }

    function bindEvents(item) {
      bindTimerAndCallBarControls(item);
      document.querySelectorAll("[data-form-field]").forEach((el) => {
        el.addEventListener("input", () => {
          const key = el.getAttribute("data-form-field");
          if (!ws.formValues) ws.formValues = {};
          if (key) ws.formValues[key] = el.value;
          scheduleVoDraftPersist(item);
        });
      });
      ["emailReplyInput", "docExecInput", "docAnalInput", "docPlanInput", "chatInput"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", () => {
          if (id === "emailReplyInput") ws.emailReplies[ws.selectedEmail] = el.value;
          else if (id === "docExecInput") ws.docExecSummary = el.value;
          else if (id === "docAnalInput") ws.docAnalysis = el.value;
          else if (id === "docPlanInput") ws.docActionPlan = el.value;
          scheduleVoDraftPersist(item);
        });
      });
      const activeCo = getActiveCompany(item);
      const simRole = activeCo.simRole;
      const openOv = () => {
        if (window.SimetaOverview) window.SimetaOverview.openModal("overview", simRole, activeCo.id);
      };
      ["btnRailOverview", "btnTopOverview", "btnDocOpenOverview", "btnTableOpenOverview"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", openOv);
      });

      const btnCallFromChat = document.getElementById("btnCallFromChat");
      if (btnCallFromChat) {
        btnCallFromChat.addEventListener("click", () => {
          saveDrafts();
          activeMod = "call";
          if (!ws.callStarted) {
            startLiveCallSession(item);
          } else {
            draw();
          }
        });
      }

      document.querySelectorAll("[data-mod]").forEach((b) => {
        b.addEventListener("click", () => {
          saveDrafts();
          const targetMod = b.getAttribute("data-mod");
          activeMod = targetMod;
          if (targetMod === "call" && !ws.callStarted && !ws.callEnded) {
            if (ws.incomingCallActive) {
              ws.incomingCallActive = false;
              if (ws.incomingCallShownAt && ws.callPickupDelaySec === null) {
                ws.callPickupDelaySec = Math.max(1, Math.round((Date.now() - ws.incomingCallShownAt) / 1000));
              }
              stopRingtone();
              const pop = document.getElementById("incomingCallPopup");
              if (pop) pop.remove();
            }
            startLiveCallSession(item);
            return;
          }
          draw();
        });
      });

      document.querySelectorAll("[data-email-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          saveDrafts();
          ws.selectedEmail = Number(el.getAttribute("data-email-idx"));
          draw();
        });
      });

      const bInbox = document.getElementById("btnTabInbox");
      if (bInbox) bInbox.addEventListener("click", () => { ws.emailTab = "inbox"; draw(); });
      const bDraft = document.getElementById("btnTabDraft");
      if (bDraft) bDraft.addEventListener("click", () => { ws.emailTab = "draft"; draw(); });

      const emailThreadBox = document.getElementById("emailThreadBox");
      if (emailThreadBox) emailThreadBox.scrollTop = emailThreadBox.scrollHeight;

      const btnSendEmail = document.getElementById("btnSendEmail");
      if (btnSendEmail) {
        btnSendEmail.addEventListener("click", async () => {
          saveDrafts();
          const curIdx = ws.selectedEmail;
          const curThread = ws.emailThreads && ws.emailThreads[curIdx];
          const replyTxt = (ws.emailReplies[curIdx] || "").trim();
          if (replyTxt.length < 20) {
            window.SimetaDialog.alert({
              variant: "warning",
              icon: "edit",
              badge: "VALIDASI EMAIL",
              title: "Balasan Email Terlalu Singkat",
              message: "Mohon tulis balasan email minimal 20 karakter agar keputusan dan arahan Anda tersampaikan dengan jelas.",
              confirmText: "Lengkapi Balasan"
            });
            return;
          }
          if (!curThread || curThread.thinking) return;
          const nowStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
          curThread.messages.push({ sender: "Anda", role: "user", time: nowStr, text: replyTxt, isHtml: false });
          ws.emailReplies[curIdx] = "";
          ws.emailSentMap[curIdx] = true;
          curThread.thinking = true;
          curThread.unread = false;
          persistVoDraft(item);
          scheduleIncomingCall(3000, 12000);
          draw();

          try {
            let replyText = "";
            let isResolved = false;
            if (window.SimetaAI && typeof window.SimetaAI.generateStakeholderReply === "function") {
              const res = await window.SimetaAI.generateStakeholderReply({
                channel: "email",
                partnerName: curThread.senderName,
                partnerRole: curThread.role,
                item,
                history: curThread.messages,
                userText: replyTxt,
                currentTrust: curThread.trust || 50,
                gradeId
              });
              replyText = res.text;
              curThread.trust = res.trust;
              isResolved = Boolean(res.resolved);
            } else {
              const userTurns = curThread.messages.filter((m) => m.role === "user").length;
              isResolved = userTurns >= 2;
              replyText = isResolved
                ? `Yth. Bapak/Ibu,\n\nTerima kasih atas klarifikasi lengkapnya. Arahan, PIC, dan jadwal eksekusi sudah sangat jelas dan segera kami jalankan. Kasus ini kami nyatakan selesai.\n\nSalam,\n${curThread.senderName}`
                : `Yth. Bapak/Ibu,\n\nTerima kasih atas balasan awal Anda. Mohon konfirmasi lebih lanjut mengenai PIC pelaksana, batas waktu penyelesaian (SLA), serta mitigasi risiko kepatuhan agar tim dapat langsung mengeksekusi.\n\nSalam,\n${curThread.senderName}`;
            }
            const repTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
            curThread.messages.push({ sender: curThread.senderName, role: "ai", time: repTime, text: replyText, isHtml: false });
            curThread.status = isResolved ? "resolved" : "awaiting_reply";
            curThread.unread = activeMod !== "email" || ws.selectedEmail !== curIdx;
            if (window.SimetaUX && typeof window.SimetaUX.showToast === "function" && (activeMod !== "email" || ws.selectedEmail !== curIdx)) {
              window.SimetaUX.showToast({
                title: isResolved ? `✓ Email Selesai: ${curThread.senderName}` : `📩 Balasan Email Baru: ${curThread.senderName}`,
                message: isResolved
                  ? `Utas "${curThread.subject}" telah disepakati & selesai.`
                  : `Ada pertanyaan lanjutan pada "${curThread.subject}" — mohon balas hingga kasus selesai.`,
                variant: isResolved ? "success" : "warning"
              });
            }
          } catch {
            const repTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
            curThread.messages.push({
              sender: curThread.senderName,
              role: "ai",
              time: repTime,
              text: `Yth. Bapak/Ibu,\n\nTerima kasih atas arahannya. Mohon konfirmasi ulang target waktu dan langkah mitigasi risikonya agar tim dapat segera menutup permasalahan ini.\n\nSalam,\n${curThread.senderName}`,
              isHtml: false
            });
            curThread.status = "awaiting_reply";
          } finally {
            curThread.thinking = false;
            persistVoDraft(item);
            if (activeMod !== "eval") draw();
          }
        });
      }

      document.querySelectorAll("[data-contact-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          saveDrafts();
          ws.activeContact = Number(el.getAttribute("data-contact-idx"));
          draw();
        });
      });

      const btnChat = document.getElementById("btnSendChat");
      if (btnChat) {
        const send = async () => {
          const inp = document.getElementById("chatInput");
          const txt = inp ? inp.value.trim() : "";
          const curC = ws.contacts[ws.activeContact];
          if (!txt || curC.typing) return;
          if (ws.chatFirstReplySec === null) {
            ws.chatFirstReplySec = Math.max(1, Math.round((Date.now() - (ws.startedAt || Date.now())) / 1000));
          }
          if (!ws.chatDrafts) ws.chatDrafts = {};
          ws.chatDrafts[ws.activeContact] = "";
          if (inp) inp.value = "";
          curC.messages.push({ sender: "Anda", role: "user", text: txt });
          curC.turn++;
          curC.typing = true;
          draw();

          try {
            if (window.SimetaAI && typeof window.SimetaAI.generateStakeholderReply === "function") {
              const res = await window.SimetaAI.generateStakeholderReply({
                channel: "chat",
                partnerName: curC.name,
                partnerRole: curC.role,
                item,
                history: curC.messages,
                userText: txt,
                currentTrust: typeof curC.trust === "number" ? curC.trust : 50,
                gradeId
              });
              curC.trust = res.trust;
              curC.mood = res.mood;
              curC.messages.push({ sender: curC.name, role: "ai", text: res.text });
            } else {
              curC.messages.push({ sender: curC.name, role: "ai", text: "Baik Pak/Bu, arahan Anda sudah saya catat untuk segera ditindaklanjuti." });
            }
          } catch {
            curC.messages.push({ sender: curC.name, role: "ai", text: "Baik Pak/Bu, pesan Anda sudah kami terima dan sedang kami tindak lanjuti." });
          } finally {
            curC.typing = false;
            draw();
          }
        };
        btnChat.addEventListener("click", send);
        const chatInpEl = document.getElementById("chatInput");
        const chatBoxEl = document.getElementById("chatBox");
        if (chatBoxEl) chatBoxEl.scrollTop = chatBoxEl.scrollHeight;
        if (chatInpEl) {
          chatInpEl.addEventListener("input", () => {
            if (!ws.chatDrafts) ws.chatDrafts = {};
            ws.chatDrafts[ws.activeContact] = chatInpEl.value;
            chatInpEl.style.height = "auto";
            chatInpEl.style.height = Math.min(240, Math.max(88, chatInpEl.scrollHeight)) + "px";
          });
          chatInpEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              send();
            }
          });
        }
      }

      const callTBox = document.getElementById("callTranscriptBox");
      if (callTBox) callTBox.scrollTop = callTBox.scrollHeight;

      if (activeMod === "call" && ws.callStarted && !isCallMicMuted && !isPartnerSpeaking) {
        startAutoCallListening(item);
      }

      const btnToggleCall = document.getElementById("btnToggleCall");
      if (btnToggleCall) {
        btnToggleCall.addEventListener("click", () => {
          saveDrafts();
          if (!ws.callStarted) {
            startLiveCallSession(item);
          } else {
            endLiveCallSession(item);
          }
        });
      }

      const selfCamEl = document.getElementById("callSelfCam");
      if (selfCamEl && callCamStream) selfCamEl.srcObject = callCamStream;

      const btnCam = document.getElementById("btnToggleCallCam");
      if (btnCam) {
        btnCam.addEventListener("click", async () => {
          saveDrafts();
          if (!callCamStream) {
            try {
              callCamStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
              draw();
            } catch {
              window.SimetaDialog.alert({
                variant: "warning",
                icon: "camera",
                badge: "AKSES KAMERA",
                title: "Kamera Tidak Tersedia",
                message: "Kamera tidak terdeteksi atau izin akses ditolak oleh browser. Anda tetap dapat melanjutkan sesi Call tanpa kamera.",
                confirmText: "Mengerti"
              });
            }
          } else {
            callCamStream.getTracks().forEach((t) => t.stop());
            callCamStream = null;
            draw();
          }
        });
      }

      const btnToggleAutoMic = document.getElementById("btnToggleAutoMic");
      if (btnToggleAutoMic) {
        btnToggleAutoMic.addEventListener("click", () => toggleCallMic(item));
      }

      const submitCallTextNow = () => {
        saveDrafts();
        const txt = (ws.callResponse || `${liveFinalBuffer} ${liveInterimBuffer}`).trim();
        if (txt.length < 10) {
          window.SimetaDialog.alert({
            variant: "warning",
            icon: "mic",
            badge: "VALIDASI CALL",
            title: "Arahan Call Terlalu Singkat",
            message: "Silakan aktifkan Mic ON untuk berbicara atau ketik arahan minimal 10 karakter.",
            confirmText: "Mengerti"
          });
          return;
        }
        if (!ws.callStarted) {
          ws.callStarted = true;
          startCallElapsedTimer();
          startAutoCallListening(item);
        }
        commitCallTurn(txt, item);
      };

      const btnSendCallReply = document.getElementById("btnSendCallReply");
      if (btnSendCallReply) {
        btnSendCallReply.addEventListener("click", submitCallTextNow);
      }

      const callRespInp = document.getElementById("callRespInput");
      if (callRespInp) {
        callRespInp.addEventListener("input", () => {
          ws.callResponse = callRespInp.value;
          if (callRespInp.value.trim().length > 0) {
            clearCallIdleReminder();
          } else if (ws.callStarted && !isPartnerSpeaking) {
            scheduleCallIdleReminder(item);
          }
        });
        callRespInp.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submitCallTextNow();
          }
        });
      }

      const btnReplay = document.getElementById("btnReplayVoice");
      if (btnReplay) {
        btnReplay.addEventListener("click", () => {
          const partnerMsgs = (ws.callTranscript || []).filter((t) => t.speaker !== "Anda");
          const lastPartnerText =
            partnerMsgs.length > 0 ? partnerMsgs[partnerMsgs.length - 1].text : buildHumanCallOpening(item);
          speakIndonesian(lastPartnerText, item);
        });
      }

      const voiceSel = document.getElementById("voiceSelect");
      if (voiceSel) {
        voiceSel.addEventListener("change", (e) => {
          selectedVoiceName = e.target.value;
          const partnerMsgs = (ws.callTranscript || []).filter((t) => t.speaker !== "Anda");
          const lastPartnerText =
            partnerMsgs.length > 0 ? partnerMsgs[partnerMsgs.length - 1].text : buildHumanCallOpening(item);
          speakIndonesian(lastPartnerText, item);
        });
      }

      const sttSel = document.getElementById("sttLangSelect");
      if (sttSel) {
        sttSel.addEventListener("change", (e) => {
          selectedSttLang = e.target.value || "id-ID";
          if (ws.callStarted && !isCallMicMuted && !isPartnerSpeaking) {
            stopAutoCallListening(false);
            startAutoCallListening(item);
          }
          draw();
        });
      }

      const bDocForms = document.getElementById("btnDocForms");
      if (bDocForms) bDocForms.addEventListener("click", () => { saveDrafts(); ws.docView = "forms"; draw(); });
      const bDocF = document.getElementById("btnDocFiles");
      if (bDocF) bDocF.addEventListener("click", () => { saveDrafts(); ws.docView = "files"; draw(); });
      const bDocE = document.getElementById("btnDocEditor");
      if (bDocE) bDocE.addEventListener("click", () => { saveDrafts(); ws.docView = "editor"; draw(); });
      document.querySelectorAll("[data-tpl-idx]").forEach((b) => {
        b.addEventListener("click", () => {
          saveDrafts();
          ws.selectedTemplateIdx = Number(b.getAttribute("data-tpl-idx")) || 0;
          draw();
        });
      });
      const btnSaveForms = document.getElementById("btnSaveForms");
      if (btnSaveForms) {
        btnSaveForms.addEventListener("click", () => {
          saveDrafts();
          ws.docSavedAt = new Date().toLocaleTimeString("id-ID");
          draw();
        });
      }

      document.querySelectorAll("[data-open-file]").forEach((b) => {
        b.addEventListener("click", () => {
          const fIdx = Number(b.getAttribute("data-open-file"));
          ws.openedFileIdx = fIdx;
          if (!ws.openedFilesSet) ws.openedFilesSet = {};
          ws.openedFilesSet[fIdx] = true;
          const docFiles = [
            { name: item.documents.title, owner: "Executive Office", loc: "Project_X", content: item.documents.brief },
            { name: "Pedoman Tata Kelola & Batas Kewenangan", owner: "Compliance Div", loc: "Policy_Docs", content: "Setiap keputusan bisnis wajib mempertimbangkan keseimbangan antara target pertumbuhan, kepatuhan SOP/regulasi, serta mitigasi risiko operasional." },
            { name: "Ringkasan KPI & SLA Layanan Mitra", owner: "Operations", loc: "Reports", content: "Target SLA layanan minimal 90% tepat waktu dengan tingkat akurasi dokumen 100%. Eskalasi anomali wajib didokumentasikan secara tertulis." }
          ];
          const chosen = docFiles[fIdx];
          draw();
          const prevEl = document.getElementById("docPreviewBox");
          if (prevEl && typeof prevEl.scrollIntoView === "function") {
            prevEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
          if (chosen && window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
            window.SimetaDialog.alert({
              variant: "info",
              icon: "info",
              badge: `📁 ${chosen.loc} • ${chosen.owner}`,
              title: chosen.name,
              message: chosen.content,
              confirmText: "Tutup Dokumen"
            });
          }
        });
      });

      const btnSaveDoc = document.getElementById("btnSaveDoc");
      if (btnSaveDoc) {
        btnSaveDoc.addEventListener("click", () => {
          saveDrafts();
          ws.docSavedAt = new Date().toLocaleTimeString("id-ID");
          draw();
        });
      }

      const runCopilotQuery = async (questionText) => {
        const q = String(questionText || "").trim();
        if (!q || ws.aiThinking) return;
        ws.aiDraft = "";
        ws.aiPromptsCount = (ws.aiPromptsCount || 0) + 1;
        ws.aiChat.push({ role: "user", text: q });
        ws.aiThinking = true;
        draw();

        try {
          if (window.SimetaAI && typeof window.SimetaAI.askCopilot === "function") {
            const res = await window.SimetaAI.askCopilot({
              query: q,
              item,
              gradeId,
              history: ws.aiChat
            });
            ws.aiChat.push({ role: "ai", text: res.text, sources: res.sources });
          } else {
            ws.aiChat.push({
              role: "ai",
              text: `Berdasarkan konteks "${item.title}", pastikan seluruh Email, Chat, Call, dan Documents terisi berbasis data.`,
              sources: ["Dokumen Kasus Aktif"]
            });
          }
        } catch {
          ws.aiChat.push({
            role: "ai",
            text: `Maaf, koneksi AI sedang sibuk. Anda tetap dapat merujuk pada dokumen "${item.title}" dan profil perusahaan.`,
            sources: ["Dokumen Kasus Aktif"]
          });
        } finally {
          ws.aiThinking = false;
          draw();
        }
      };

      document.querySelectorAll("[data-ai-hint]").forEach((b) => {
        b.addEventListener("click", () => {
          const h = item.aiHints[Number(b.getAttribute("data-ai-hint"))];
          if (h) runCopilotQuery(h.q);
        });
      });

      const btnAskAi = document.getElementById("btnAskAi");
      const askAi = () => {
        const inp = document.getElementById("aiCopilotInput");
        const q = inp ? inp.value.trim() : "";
        if (!q) return;
        if (inp) inp.value = "";
        runCopilotQuery(q);
      };
      btnAskAi.addEventListener("click", askAi);
      const aiMsgEl = document.getElementById("aiMessages");
      if (aiMsgEl) aiMsgEl.scrollTop = aiMsgEl.scrollHeight;
      const aiInpEl = document.getElementById("aiCopilotInput");
      if (aiInpEl) {
        aiInpEl.addEventListener("input", () => {
          aiInpEl.style.height = "auto";
          aiInpEl.style.height = Math.min(140, Math.max(54, aiInpEl.scrollHeight)) + "px";
        });
        aiInpEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            askAi();
          }
        });
      }

      document.getElementById("btnFinishPortrai").addEventListener("click", async () => {
        saveDrafts();
        const pendingSpeech = `${liveFinalBuffer} ${liveInterimBuffer}`.replace(/\s+/g, " ").trim() || (ws.callResponse || "").trim();
        if (pendingSpeech.length >= 6) {
          const persona = getCallPartnerPersona(item);
          ws.callTranscript.push({ speaker: "Anda", text: pendingSpeech });
          const userTurnCount = ws.callTranscript.filter((t) => t.speaker === "Anda").length;
          ws.callTranscript.push({ speaker: persona.fullLabel, text: buildHumanCallReply(item, pendingSpeech, userTurnCount) });
          liveFinalBuffer = "";
          liveInterimBuffer = "";
          ws.callResponse = "";
        }
        const threads = ws.emailThreads || [];
        const totalEmails = threads.length || 2;
        const emailsResolved = threads.filter((t) => t.status === "resolved").length;
        const emailsAwaiting = threads.filter((t) => t.status === "awaiting_reply").length;
        const emailsSent = threads.filter((_, ei) => ws.emailSentMap && ws.emailSentMap[ei]).length;
        const emailDrafts = threads.filter((_, ei) => !(ws.emailSentMap && ws.emailSentMap[ei]) && ((ws.emailReplies && ws.emailReplies[ei]) || "").trim().length >= 10).length;
        const chatTotal = (ws.contacts || []).length;
        const chatReplied = (ws.contacts || []).filter((c) => c.messages.some((m) => m.role === "user")).length;
        const callReplies = (ws.callTranscript || []).filter((t) => t.speaker === "Anda").length;
        const callHandled = ws.callStarted || ws.callEnded || callReplies > 0;
        const docParts = [ws.docExecSummary, ws.docAnalysis, ws.docActionPlan].filter((s) => (s || "").trim().length >= 10).length;
        const filledFormCount = Object.values(ws.formValues || {}).filter((v) => String(v || "").trim().length >= 3).length;
        const hasFormTemplates = Array.isArray(item.formTemplates) && item.formTemplates.length > 0;

        const checklist = [
          {
            label: "📧 Email",
            status: threads.length && emailsResolved >= threads.length ? "done" : emailsSent > 0 || emailDrafts > 0 ? "warn" : "pending",
            detail:
              threads.length && emailsResolved >= threads.length
                ? `${emailsResolved}/${threads.length} Utas Email selesai & tuntas`
                : emailsAwaiting > 0
                ? `${emailsResolved}/${threads.length} Selesai • ${emailsAwaiting} balasan stakeholder menunggu dijawab!`
                : emailsSent > 0
                ? `${emailsSent}/${totalEmails} Terkirim${emailDrafts ? ` • ${emailDrafts} Draft` : ""}`
                : emailDrafts > 0
                ? `${emailDrafts} Draft belum dikirim`
                : "Belum dibalas"
          },
          {
            label: "💬 Chat",
            status: chatReplied >= chatTotal && chatTotal > 0 ? "done" : chatReplied > 0 ? "warn" : "pending",
            detail: chatReplied > 0 ? `${chatReplied}/${chatTotal} Kontak dibalas` : "Belum ada balasan"
          },
          {
            label: "📞 Call",
            status: callHandled && callReplies > 0 ? "done" : callHandled ? "warn" : "pending",
            detail:
              callHandled && callReplies > 0
                ? `Ditangani (${callReplies} arahan)`
                : callHandled
                ? "Diangkat • Belum ada arahan"
                : "Belum ditangani"
          },
          {
            label: "📄 Documents",
            status: hasFormTemplates ? (filledFormCount >= 8 ? "done" : filledFormCount > 0 || docParts > 0 ? "warn" : "pending") : (docParts >= 3 ? "done" : docParts > 0 ? "warn" : "pending"),
            detail: hasFormTemplates
              ? `${filledFormCount} sel formulir terisi${docParts > 0 ? ` • ${docParts}/3 Dokumen` : ""}`
              : docParts > 0 ? `${docParts}/3 Bagian terisi` : "Belum diisi"
          }
        ];

        const allDone = checklist.every((c) => c.status === "done");
        const confirmed = await window.SimetaDialog.confirm({
          variant: allDone ? "emerald" : "accent",
          icon: allDone ? "check" : "flag",
          badge: "KONFIRMASI SELESAI ASSESSMENT",
          title: "Selesaikan Sesi Assessment Ini?",
          message: "Pastikan seluruh aktivitas Email, Chat, Call, dan Documents sudah Anda tangani sebelum masuk ke tahap evaluasi.",
          checklist,
          callout: allDone
            ? { type: "success", text: "✓ Seluruh modul kerja telah ditangani dengan lengkap! Anda siap melanjutkan ke hasil evaluasi." }
            : { type: "warning", text: "⚠ Beberapa modul masih belum lengkap. Anda bisa kembali melengkapi terlebih dahulu atau tetap menyelesaikan sesi sekarang." },
          cancelText: "← Kembali Kerjakan",
          confirmText: "✓ Ya, Selesaikan & Evaluasi"
        });
        if (!confirmed) return;
        clearVoDraft(item);
        stopCallTimers();
        clearTimer();
        activeMod = "eval";
        draw();
      });
    }

    function renderEval(item) {
      const countWords = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

      // 1. Analisis Email Aktual (dinamis 2 atau 6 utas email + draf belum terkirim)
      const threadsEval = ws.emailThreads || [];
      const totalEmailsEval = threadsEval.length || 2;
      const perThreadUserTexts = threadsEval.map((t, ti) => {
        const msgs = (t.messages || []).filter((m) => m.role === "user").map((m) => m.text);
        const draft = ((ws.emailReplies && ws.emailReplies[ti]) || "").trim();
        return [...msgs, draft].filter(Boolean).join(" ").trim();
      });
      const e1 = perThreadUserTexts[0] || "";
      const e2 = perThreadUserTexts[1] || "";
      const emailTxt = perThreadUserTexts.filter(Boolean).join(" ").trim();
      const email1Words = countWords(e1);
      const email2Words = countWords(e2);
      const emailTotalWords = countWords(emailTxt);
      const emailsSentCount = threadsEval.filter((_, ti) => ws.emailSentMap && ws.emailSentMap[ti]).length;
      const emailsDraftOnly = threadsEval.filter((_, ti) => !(ws.emailSentMap && ws.emailSentMap[ti]) && (perThreadUserTexts[ti] || "").length >= 10).length;
      const emailHasDecision = /(putus|rekomendasi|setuju|tolak|tunda|prioritas|strategi|langkah|tindak lanjut|eskalasi|mitigasi)/i.test(emailTxt);
      const emailHasPicTimeline = /(pic|tim|divisi|pukul|jam|hari ini|besok|minggu|target|deadline|sla|h\+\d)/i.test(emailTxt);
      const emailHasNumbers = /\d+/.test(emailTxt);

      // 2. Analisis Chat Aktual (kecepatan, jumlah kontak dibalas, panjang pesan)
      const userChatMsgs = ws.contacts.flatMap((c) => c.messages.filter((m) => m.role === "user").map((m) => m.text));
      const chatTxt = userChatMsgs.join(" ").trim();
      const chatContactsReplied = ws.contacts.filter((c) => c.messages.some((m) => m.role === "user")).length;
      const unrepliedContacts = ws.contacts.filter((c) => !c.messages.some((m) => m.role === "user")).map((c) => c.name);
      const chatAvgWords = userChatMsgs.length > 0 ? Math.round(userChatMsgs.reduce((acc, t) => acc + countWords(t), 0) / userChatMsgs.length) : 0;
      const chatFirstReplySec = ws.chatFirstReplySec;

      // 3. Analisis Call Aktual
      const callUserMsgs = ws.callTranscript.filter((t) => t.speaker === "Anda").map((t) => t.text);
      const callTxt = `${callUserMsgs.join(" ")} ${ws.callResponse || ""}`.trim();
      const callWords = countWords(callTxt);
      const callHandled = ws.callStarted || ws.callEnded || callUserMsgs.length > 0;
      const callHasAction = /(prioritas|coaching|sop|sla|audit|mitigasi|target|pic|koordinasi|evaluasi|solusi)/i.test(callTxt);

      // 4. Analisis Dokumen Kerja Aktual
      const secExec = (ws.docExecSummary || "").trim();
      const secAnal = (ws.docAnalysis || "").trim();
      const secPlan = (ws.docActionPlan || "").trim();
      const docCombined = `${secExec} ${secAnal} ${secPlan}`.trim();
      const docWords = countWords(docCombined);
      const docFilledSections = [
        secExec.length >= 15 ? "Ringkasan Eksekutif" : null,
        secAnal.length >= 15 ? "Analisa Data & Risiko" : null,
        secPlan.length >= 15 ? "Rencana Aksi & Timeline" : null
      ].filter(Boolean);
      const docMissingSections = [
        secExec.length < 15 ? "Ringkasan Eksekutif" : null,
        secAnal.length < 15 ? "Analisa Data & Risiko" : null,
        secPlan.length < 15 ? "Rencana Aksi & Timeline" : null
      ].filter(Boolean);
      const docFilesOpenedCount = ws.openedFilesSet ? Object.keys(ws.openedFilesSet).length : 1;

      // 5. Analisis Substansi, Anti-Spam & Skor Berbasis Bukti Nyata
      const combined = `${emailTxt} ${chatTxt} ${callTxt} ${docCombined}`.toLowerCase();
      const combinedWords = combined.split(/\s+/).filter(Boolean);
      const uniqueRatio = combinedWords.length > 0 ? new Set(combinedWords.map((w) => w.replace(/[^a-z0-9]/g, ""))).size / combinedWords.length : 0;
      const isSpammy = combinedWords.length >= 20 && uniqueRatio < 0.36;
      const matched = item.keywords.filter((k) => combined.includes(k.toLowerCase()));
      const missingKeywords = item.keywords.filter((k) => !combined.includes(k.toLowerCase()));
      const hasMetrics = /\d+/.test(combined);
      const elapsedSec = Math.max(1, Math.round((Date.now() - (ws.startedAt || Date.now())) / 1000));

      const emailOk = emailsSentCount >= 1 && email1Words + email2Words >= 18;
      const chatOk = chatContactsReplied >= 1 && userChatMsgs.length >= 1 && chatAvgWords >= 5;
      const callOk = callHandled && callWords >= 12;
      const docOk = docFilledSections.length >= 2 && docWords >= 25;
      const modulesCompleted = [emailOk, chatOk, callOk, docOk].filter(Boolean).length;

      // Skor benar-benar dihitung dari kualitas & kelengkapan nyata tiap modul (bukan angka asal)
      const emailRatio = emailsSentCount / Math.max(1, totalEmailsEval);
      const emailScore =
        (emailRatio >= 1 ? 12 : emailRatio >= 0.5 ? 7 : emailsSentCount > 0 || emailTxt.length >= 15 ? 4 : 0) +
        (emailHasDecision ? 5 : 0) +
        (emailHasPicTimeline ? 4 : 0) +
        (emailHasNumbers ? 4 : 0); // max 25
      const chatScore =
        (chatContactsReplied === ws.contacts.length ? 10 : chatContactsReplied >= 1 ? 6 : 0) +
        (userChatMsgs.length >= 2 ? 5 : userChatMsgs.length === 1 ? 3 : 0) +
        (chatAvgWords >= 6 && chatAvgWords <= 75 ? 5 : chatAvgWords > 75 ? 3 : chatAvgWords > 0 ? 2 : 0) +
        (chatFirstReplySec !== null && chatFirstReplySec <= 180 ? 5 : chatFirstReplySec !== null ? 2 : 0); // max 25
      const callScore =
        (callHandled ? 8 : 0) +
        (callUserMsgs.length >= 1 && callWords >= 12 ? 7 : callWords > 0 ? 3 : 0) +
        (callHasAction ? 5 : 0); // max 20
      const formFilledCountEval = Object.values(ws.formValues || {}).filter((v) => String(v || "").trim().length >= 3).length;
      const docScore =
        Math.min(12, docFilledSections.length * 4 + Math.min(8, formFilledCountEval)) + // max 12
        (docWords >= 45 || formFilledCountEval >= 8 ? 4 : docWords >= 20 || formFilledCountEval >= 3 ? 2 : 0) +
        (docFilesOpenedCount >= 2 ? 2 : 0); // max 18
      const substScore = Math.min(12, Math.round((matched.length / Math.max(5, item.keywords.length * 0.6)) * 12)); // max 12

      let score = emailScore + chatScore + callScore + docScore + substScore;
      if (isSpammy) score = Math.min(score, 35);
      score = Math.min(99, Math.max(20, score));

      if (!state.flowResults.potrai) state.flowResults.potrai = [];
      state.flowResults.potrai[idx] = score;

      // Susun Kekuatan & Perbaikan 100% dari Bukti Aktual Pengerjaan Peserta
      const strengths = [];
      const improvements = [];

      // -- Evaluasi Email --
      if (emailsSentCount >= totalEmailsEval) {
        strengths.push({
          area: "Email (Decision Making)",
          detail: `Seluruh email masuk (${emailsSentCount}/${totalEmailsEval}) sudah Anda balas & kirim (${emailTotalWords} kata)${emailHasDecision ? " dengan arahan keputusan yang jelas" : ""}${emailHasPicTimeline ? " serta menyertakan PIC/timeline" : ""}.`
        });
      } else if (emailsSentCount >= 1) {
        improvements.push({
          area: `Email Belum Lengkap (${emailsSentCount}/${totalEmailsEval} Terkirim)`,
          detail: `Masih ada ${totalEmailsEval - emailsSentCount} email masuk yang belum dikirim balasannya. Pada asesmen resmi, seluruh email di Inbox wajib dibalas agar semua indikator kompetensi tercatat.`
        });
      } else {
        improvements.push({
          area: "Email Belum Terkirim (0/2)",
          detail: emailsDraftOnly > 0
            ? `Anda sempat menulis draft pada ${emailsDraftOnly} email tetapi lupa menekan tombol "Kirim Balasan". Pastikan selalu kirim sebelum mengakhiri sesi.`
            : "Belum ada email yang dibalas. Segera tanggapi email masuk dengan struktur: Keputusan → Dasar Data → Langkah Aksi + PIC/Deadline."
        });
      }
      if (emailTxt.length >= 10 && !emailHasPicTimeline) {
        improvements.push({
          area: "Struktur Tindak Lanjut Email",
          detail: "Balasan email Anda belum mencantumkan PIC atau batas waktu (jam/hari/SLA). Tambahkan siapa yang bertanggung jawab dan kapan target selesainya."
        });
      }

      // -- Evaluasi Chat --
      if (userChatMsgs.length === 0) {
        improvements.push({
          area: "Chat Belum Direspon (0 Pesan)",
          detail: `Belum ada kontak chat yang dibalas (${unrepliedContacts.join(", ")}). Saat notifikasi chat masuk, segera balas cepat dan ringkas agar stakeholder tidak menunggu.`
        });
      } else {
        if (chatContactsReplied === ws.contacts.length) {
          strengths.push({
            area: "Chat Responsif (Customer & Partnerships)",
            detail: `Anda membalas seluruh kontak chat (${chatContactsReplied}/${ws.contacts.length}, total ${userChatMsgs.length} pesan, rata-rata ${chatAvgWords} kata/pesan)${chatFirstReplySec <= 180 ? ` dengan respon awal cepat (${chatFirstReplySec} detik)` : ""}.`
          });
        } else {
          improvements.push({
            area: `Kontak Chat Terlewat (${chatContactsReplied}/${ws.contacts.length})`,
            detail: `Anda belum membalas chat dari: ${unrepliedContacts.join(", ")}. Pastikan seluruh tab kontak di menu Chat mendapat arahan.`
          });
        }
        if (chatFirstReplySec > 180) {
          improvements.push({
            area: `Kecepatan Respon Chat (${Math.round(chatFirstReplySec / 60)} menit)`,
            detail: `Chat pertama baru dibalas pada menit ke-${Math.round(chatFirstReplySec / 60)}. Pada simulasi PortrAI, biasakan merespon chat segera (idealnya < 3 menit) agar tidak dianggap lamban.`
          });
        }
        if (chatAvgWords > 80) {
          improvements.push({
            area: `Pesan Chat Terlalu Panjang (Rata-rata ${chatAvgWords} kata/pesan)`,
            detail: "Chat Anda terlalu panjang seperti format email. Gunakan kalimat ringkas 2–4 kalimat yang langsung pada komitmen aksi & jam follow-up."
          });
        } else if (chatAvgWords < 6) {
          improvements.push({
            area: `Pesan Chat Terlalu Singkat (Rata-rata ${chatAvgWords} kata/pesan)`,
            detail: "Balasan chat terlalu singkat sehingga kurang menunjukkan empati dan arah solusi. Sertakan minimal 1 langkah konkret & target waktu."
          });
        }
      }

      // -- Evaluasi Call --
      if (!callHandled) {
        improvements.push({
          area: "Telepon (Call) Tidak Diangkat",
          detail: ws.callDismissedCount > 0
            ? `Anda menunda panggilan masuk (${ws.callDismissedCount}x) dan belum mengangkatnya hingga selesai. Pada asesmen nyata, panggilan masuk wajib diangkat untuk menilai kompetensi kepemimpinan & coaching.`
            : "Anda belum melakukan interaksi pada fitur Call. Aktifkan/angkat panggilan dan sampaikan arahan prioritas secara jelas."
        });
      } else if (callUserMsgs.length === 0 || callWords < 12) {
        improvements.push({
          area: "Arahan Lisan di Call Kurang Mendalam",
          detail: `Panggilan sudah diangkat${ws.callPickupDelaySec ? ` dalam ${ws.callPickupDelaySec} detik` : ""}, namun belum ada arahan lisan konkret yang dikirim di Transcript (${callWords} kata). Sampaikan prioritas, pembagian tugas, dan batas waktu.`
        });
      } else {
        strengths.push({
          area: "Penanganan Call (Coaching & Inspiring)",
          detail: `Anda menangani panggilan masuk${ws.callPickupDelaySec ? ` (diangkat dalam ${ws.callPickupDelaySec} detik)` : ""} dengan ${callUserMsgs.length} giliran arahan (${callWords} kata)${callHasAction ? " yang memuat prioritas & langkah aksi jelas" : ""}.`
        });
      }

      // -- Evaluasi Dokumen --
      if (docFilledSections.length === 3) {
        strengths.push({
          area: "Kelengkapan Dokumen Analisa (3/3 Bagian)",
          detail: `Ketiga bagian dokumen kerja (Ringkasan Eksekutif, Analisa Data/Risiko, Rencana Aksi) terisi lengkap (${docWords} kata) dan Anda membuka ${docFilesOpenedCount}/3 file referensi.`
        });
      } else {
        improvements.push({
          area: `Dokumen Kerja Belum Lengkap (${docFilledSections.length}/3 Bagian)`,
          detail: `Bagian yang masih kosong/terlalu singkat: ${docMissingSections.join(", ")}. Lengkapi seluruh struktur agar kompetensi Planning & Organizing dinilai optimal.`
        });
      }
      if (docFilesOpenedCount < 2) {
        improvements.push({
          area: `Referensi Dokumen Kurang Dibaca (${docFilesOpenedCount}/3 File)`,
          detail: "Anda baru membuka 1 file referensi. Biasakan memeriksa Pedoman Tata Kelola dan Ringkasan KPI/SLA agar keputusan Anda tidak bertentangan dengan aturan perusahaan."
        });
      }

      // -- Evaluasi Data Kuantitatif & Konsep Kunci --
      if (hasMetrics) {
        strengths.push({
          area: "Keputusan Berbasis Data Kuantitatif",
          detail: `Respon Anda sudah menyertakan angka/metrik konkret serta memenuhi ${matched.length} kata kunci strategis (${matched.slice(0, 5).join(", ")}).`
        });
      } else {
        improvements.push({
          area: gradeId === "BOD-3" ? "Business Acumen & Driving for Results (Tanpa Angka)" : "Business Awareness & Analysis (Tanpa Angka)",
          detail: "Belum ditemukan angka/metrik kuantitatif dalam jawaban Anda. Selalu kutip angka (%, Rp, target hari SLA, kapasitas) untuk memperkuat argumentasi."
        });
      }
      if (missingKeywords.length > 0 && matched.length < 5) {
        improvements.push({
          area: "Kedalaman Substansi Kasus",
          detail: `Beberapa aspek penting pada skenario ini belum disentuh dalam jawaban Anda, antara lain: ${missingKeywords.slice(0, 4).join(", ")}.`
        });
      }

      const telemetry = {
        scenarioTitle: item.title,
        score,
        subScores: { emailScore, chatScore, callScore, docScore, substScore },
        emailsSentCount,
        emailWords: email1Words + email2Words,
        chatContactsReplied,
        chatTotalContacts: ws.contacts.length,
        chatUserMsgCount: userChatMsgs.length,
        chatAvgWords,
        chatFirstReplySec,
        unrepliedContacts,
        callHandled,
        callWords,
        callPickupDelaySec: ws.callPickupDelaySec,
        callDismissedCount: ws.callDismissedCount || 0,
        docFilledSections,
        docMissingSections,
        docWords,
        docFilesOpenedCount,
        aiPromptsCount: ws.aiPromptsCount || 0,
        hasMetrics,
        matchedKeywords: matched,
        missingKeywords: missingKeywords.slice(0, 4),
        elapsedSec,
        strengths,
        improvements
      };

      if (!state.flowResults.potraiTelemetry) state.flowResults.potraiTelemetry = [];
      state.flowResults.potraiTelemetry[idx] = telemetry;

      const trails = [
        { name: `Email (${emailsSentCount}/2 terkirim)`, ok: emailOk },
        { name: `Chat (${chatContactsReplied}/${ws.contacts.length} kontak • ${chatAvgWords} kata/psn)`, ok: chatOk },
        { name: `Call (${callOk ? "Diangkat & Arahan Jelas" : callHandled ? "Arahan Kurang" : "Tidak Diangkat"})`, ok: callOk },
        { name: `Documents (${docFilledSections.length}/3 bagian • ${docFilesOpenedCount}/3 file dibaca)`, ok: docOk }
      ];

      return `
        <div class="feedback-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong>Evaluasi Perilaku Aktual — Behavioral Trails (${modulesCompleted}/4 Modul Tuntas)</strong>
              <div style="font-size:13px;color:var(--text-muted);">
                Durasi kerja: ${Math.floor(elapsedSec / 60)} mnt ${elapsedSec % 60} dtk • Konsep kunci terdeteksi: ${matched.length}/${item.keywords.length} • Skor Sub-modul: Email ${emailScore}/25 · Chat ${chatScore}/25 · Call ${callScore}/20 · Docs ${docScore}/18 · Substansi ${substScore}/12
              </div>
            </div>
            <div class="score-big">${score}<span style="font-size:16px;color:var(--text-muted);">/100</span></div>
          </div>
          <div class="tag-row">
            ${trails.map((t) => `<span class="tag" style="background:${t.ok ? "var(--emerald-soft)" : "var(--rose-soft)"};color:${t.ok ? "#065f46" : "#991b1b"};">${t.ok ? "✓" : "✕"} ${t.name}</span>`).join("")}
          </div>
          ${matched.length > 0 ? `<div class="tag-row">${matched.map((m) => `<span class="tag">✓ ${m}</span>`).join("")}</div>` : ""}
        </div>

        <div class="grid-2" style="margin-top:14px;">
          <div class="feedback-box info" style="margin-top:0;">
            <strong>✅ Kekuatan Nyata dari Pengerjaan Anda (${gradeId}):</strong>
            <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
              ${
                strengths.length > 0
                  ? strengths.map((s) => `<li><strong>${s.area}:</strong> ${s.detail}</li>`).join("")
                  : `<li>Belum ada modul yang tuntas sepenuhnya pada sesi ini. Fokus selesaikan Email, Chat, Call, dan Documents secara berurutan.</li>`
              }
            </ul>
          </div>

          <div class="feedback-box warn" style="margin-top:0;">
            <strong>🛠️ Perbaikan Spesifik Berdasarkan Aktivitas Anda:</strong>
            <ul style="margin-left:18px;margin-top:6px;font-size:13px;line-height:1.6;">
              ${
                improvements.length > 0
                  ? improvements.map((im) => `<li><strong>${im.area}:</strong> ${im.detail}</li>`).join("")
                  : `<li>Seluruh modul Email, Chat, Call, dan Dokumen Analisa sudah Anda tangani secara lengkap, cepat, dan berbasis angka!</li>`
              }
            </ul>
          </div>
        </div>

        <div class="rubric-grid">
          ${item.rubric
            .map((r) => {
              const rl = r.toLowerCase();
              const toks = rl.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t.length >= 4);
              const hit =
                toks.some((t) => combined.includes(t)) ||
                (/email|decision|analysis|judgment/.test(rl) && emailOk) ||
                (/chat|customer|partner/.test(rl) && chatOk) ||
                (/call|coaching|inspir/.test(rl) && callOk) ||
                (/plan|organ|work|doc/.test(rl) && docOk);
              return `<div class="rubric-item" style="border-left:3px solid ${hit ? "#10b981" : "#f59e0b"};"><label style="color:${hit ? "#047857" : "#b45309"};">${hit ? "✓ Terbukti" : "✕ Belum Tampak"} (${gradeId})</label><div style="font-size:13px;">${r}</div></div>`;
            })
            .join("")}
        </div>
        <div class="memo-box" style="margin-top:16px;border-left-color:var(--emerald);background:#f0fdf4;">
          <h4>Benchmark Jawaban Ideal (${gradeId})</h4>
          <p>${item.benchmark}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button class="btn btn-emerald" id="btnNextPortrai">
            ${idx + 1 < pool.length ? "Skenario Berikutnya" : state.fullFlow ? "Lanjut ke Laporan Akhir" : "Lihat Ringkasan Hasil"}
          </button>
        </div>
      `;
    }

    function renderExecutiveDossier(item, dossier) {
      if (!dossier) return renderEval(item);

      // Sync score & full feedback telemetry to state.flowResults so final Report & History stay 100% consistent
      const derivedStrengths = (dossier.competencies || [])
        .filter((c) => c.score >= dossier.targetBench)
        .map((c) => ({ area: `${c.name} (${c.score.toFixed(1)}/5.0)`, detail: c.rationale }));
      const derivedImprovements = (dossier.competencies || [])
        .filter((c) => c.score < dossier.targetBench)
        .map((c) => ({ area: `${c.name} (${c.score.toFixed(1)}/5.0)`, detail: c.rationale }));

      if (!state.flowResults.potrai) state.flowResults.potrai = [];
      state.flowResults.potrai[idx] = dossier.overallScore100;
      if (!state.flowResults.potraiTelemetry) state.flowResults.potraiTelemetry = [];
      state.flowResults.potraiTelemetry[idx] = {
        scenarioId: item.id,
        scenarioTitle: item.title,
        score: dossier.overallScore100,
        compositeBars: dossier.compositeBars,
        readinessTier: dossier.readinessTier.label,
        executiveSummary: dossier.executiveSummary,
        competencies: dossier.competencies,
        starEvidence: dossier.starEvidence,
        idp: dossier.idp,
        channelAudit: dossier.channelAudit || [],
        matchedKeywords: dossier.matchedKeywords || [],
        missingKeywords: dossier.missingKeywords || [],
        shortcomings: dossier.shortcomings || [],
        concreteImprovements: dossier.concreteImprovements || [],
        tipsAndTricks: dossier.tipsAndTricks || null,
        strengths: derivedStrengths,
        improvements: derivedImprovements,
        telemetry: dossier.telemetry,
        engineLabel: dossier.engineLabel,
        alreadySavedIndividually: Boolean(ws.savedToHistory)
      };

      const radarSvg =
        window.SimetaAI && typeof window.SimetaAI.renderBarsRadarSvg === "function"
          ? window.SimetaAI.renderBarsRadarSvg(dossier.competencies, dossier.targetBench)
          : "";
      const t = dossier.telemetry || {};
      const tone = t.toneProfile || { analytical: 0, collaborative: 0, governance: 0, execution: 0 };
      const triCell = (st) =>
        st === "strong"
          ? `<span class="tri-dot strong" title="Bukti Perilaku Kuat">●●</span>`
          : st === "developing"
          ? `<span class="tri-dot dev" title="Bukti Parsial / Berkembang">●○</span>`
          : `<span class="tri-dot gap" title="Belum Teramati">○○</span>`;

      const escHtml = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

      return `
        <div class="ai-dossier">
          <!-- Executive Dossier Header -->
          <div class="ai-dossier-hero">
            <div class="ai-dossier-hero-left">
              <div class="ai-dossier-kicker">
                <span class="ai-engine-chip ${dossier.mode === "llm" ? "llm" : "hybrid"}">${dossier.mode === "llm" ? "⚡" : "🧠"} ${escHtml(dossier.engineLabel)}</span>
                <span class="ai-tier-chip" style="background:${dossier.readinessTier.color}22;color:${dossier.readinessTier.color};border-color:${dossier.readinessTier.color}55;">${escHtml(dossier.readinessTier.badge)}</span>
                ${
                  ws.saveStatusLabel
                    ? `<span class="pill pill-green" style="font-size:11px;">${escHtml(ws.saveStatusLabel)}</span>`
                    : ""
                }
              </div>
              <h2 class="ai-dossier-title">Executive Assessment Center Dossier — ${escHtml(gradeId)}</h2>
              <div class="ai-dossier-sub">Skenario: <strong>${escHtml(item.title)}</strong> (${escHtml(item.unit || "Simulasi Terpadu")}) • Peserta: <strong>${escHtml(state.currentUser ? state.currentUser.full_name : "Peserta")}</strong></div>
              <div class="ai-readiness-banner" style="border-left-color:${dossier.readinessTier.color};">
                <div style="font-size:11.5px;font-weight:800;letter-spacing:0.5px;color:${dossier.readinessTier.color};text-transform:uppercase;">Kesiapan Kepemimpinan (Leadership Readiness)</div>
                <div style="font-size:16px;font-weight:800;color:#0f172a;margin-top:2px;">${escHtml(dossier.readinessTier.label)}</div>
              </div>
              <p class="ai-exec-summary">${escHtml(dossier.executiveSummary)}</p>
            </div>

            <div class="ai-dossier-score-box">
              <div class="ai-bars-ring" style="--ring-color:${dossier.readinessTier.color};--ring-pct:${Math.round((dossier.compositeBars / 5) * 100)}%;">
                <div class="ai-bars-ring-inner">
                  <div class="ai-bars-val">${dossier.compositeBars.toFixed(2)}</div>
                  <div class="ai-bars-max">dari 5.00 BARS</div>
                </div>
              </div>
            <div class="ai-score-meta">
                <div>Konversi Skor: <strong>${dossier.overallScore100}/100</strong></div>
                <div>Target ${escHtml(gradeId)}: <strong>${dossier.targetBench.toFixed(1)}/5.0</strong></div>
              </div>
            </div>
          </div>

          ${
            window.SimetaAI &&
            typeof window.SimetaAI.renderContinuitySynthesisHtml === "function" &&
            state.flowResults &&
            (state.flowResults.personality || state.flowResults.capTelemetry)
              ? window.SimetaAI.renderContinuitySynthesisHtml({
                  personality: state.flowResults.personality || null,
                  cap: typeof state.flowResults.cap === "number" ? state.flowResults.cap : null,
                  capTelemetry: state.flowResults.capTelemetry || null,
                  potraiTelemetry: state.flowResults.potraiTelemetry || null,
                  gradeId
                })
              : ""
          }

          <!-- Behavioral & Psycholinguistic Telemetry Strip -->
          <div class="ai-tele-grid">
            <div class="ai-tele-card">
              <div class="ai-tele-lbl">Data &amp; Angka Dikutip</div>
              <div class="ai-tele-val">${t.metricsCount || 0} <span class="sub">metrik</span></div>
              <div class="ai-tele-hint">${t.metricsSample && t.metricsSample.length ? escHtml(t.metricsSample.slice(0, 3).join(", ")) : "Belum ada angka spesifik"}</div>
            </div>
            <div class="ai-tele-card">
              <div class="ai-tele-lbl">Kepercayaan Stakeholder</div>
              <div class="ai-tele-val" style="color:${(t.overallTrust || 50) >= 70 ? "#059669" : "#d97706"};">${t.overallTrust || 50}%</div>
              <div class="ai-tele-hint">Rata-rata akhir Chat &amp; Call</div>
            </div>
            <div class="ai-tele-card">
              <div class="ai-tele-lbl">Ketuntasan 4 Kanal</div>
              <div class="ai-tele-val">${[t.emailsSentCount > 0, t.chatContactsReplied > 0, t.callHandled, t.docParts > 0].filter(Boolean).length}/4 <span class="sub">modul</span></div>
              <div class="ai-tele-hint">Email ${t.emailsSentCount || 0}/2 • Chat ${t.chatContactsReplied || 0}/${t.chatTotalContacts || 2} • Docs ${t.docParts || 0}/3</div>
            </div>
            <div class="ai-tele-card">
              <div class="ai-tele-lbl">Autentisitas &amp; Variasi Kata</div>
              <div class="ai-tele-val">${t.lexicalDiversity || 0}%</div>
              <div class="ai-tele-hint">${escHtml(t.authenticityStatus || "✓ Terverifikasi")} (${t.totalWords || 0} kata)</div>
            </div>
          </div>

          <!-- Radar Chart + Executive Tone Mix + Triangulation Matrix -->
          <div class="ai-analytics-grid">
            <div class="ai-panel-card">
              <div class="ai-panel-head">
                <h4>🕸️ Peta Kompetensi BARS (6 Dimensi Kompetensi IFG)</h4>
                <span style="font-size:11px;color:#64748b;">Biru: Anda • Ungu Putus: Target ${escHtml(gradeId)} (${dossier.targetBench.toFixed(1)})</span>
              </div>
              ${radarSvg}
              <div class="ai-tone-bars">
                <div style="font-size:11.5px;font-weight:800;color:#002B49;margin-bottom:6px;">Profil Gaya Komunikasi Eksekutif (Psycholinguistic Mix)</div>
                <div class="ai-tone-row"><span>Analitis &amp; Data</span><div class="bar"><div style="width:${tone.analytical}%;background:#0077B6;"></div></div><b>${tone.analytical}%</b></div>
                <div class="ai-tone-row"><span>Kolaboratif &amp; Empati</span><div class="bar"><div style="width:${tone.collaborative}%;background:#10b981;"></div></div><b>${tone.collaborative}%</b></div>
                <div class="ai-tone-row"><span>Tata Kelola &amp; Risiko</span><div class="bar"><div style="width:${tone.governance}%;background:#7b3fe4;"></div></div><b>${tone.governance}%</b></div>
                <div class="ai-tone-row"><span>Eksekusi &amp; Akuntabilitas</span><div class="bar"><div style="width:${tone.execution}%;background:#F37021;"></div></div><b>${tone.execution}%</b></div>
              </div>
            </div>

            <div class="ai-panel-card">
              <div class="ai-panel-head">
                <h4>🔬 Matriks Triangulasi Multi-Exercise &amp; STAR</h4>
                <span style="font-size:11px;color:#64748b;">●● Kuat • ●○ Parsial • ○○ Gap</span>
              </div>
              <div class="mobile-table-wrap">
              <table class="data-table ai-tri-table">
                <thead>
                  <tr>
                    <th>Kompetensi BARS</th>
                    <th style="text-align:center;">Skor</th>
                    <th style="text-align:center;">Email</th>
                    <th style="text-align:center;">Chat</th>
                    <th style="text-align:center;">Call</th>
                    <th style="text-align:center;">Docs</th>
                  </tr>
                </thead>
                <tbody>
                  ${dossier.competencies
                    .map(
                      (c) => `
                    <tr>
                      <td>
                        <strong>${escHtml(c.shortName)}</strong>
                        <div style="font-size:10.5px;color:#64748b;">${escHtml(c.ifgDomain)}</div>
                      </td>
                      <td style="text-align:center;">
                        <span class="pill ${c.score >= dossier.targetBench ? "pill-green" : c.score >= dossier.targetBench - 0.6 ? "pill-amber" : "pill-red"}" style="font-size:11px;">${c.score.toFixed(1)}</span>
                      </td>
                      <td style="text-align:center;">${triCell(c.triangulation.email)}</td>
                      <td style="text-align:center;">${triCell(c.triangulation.chat)}</td>
                      <td style="text-align:center;">${triCell(c.triangulation.call)}</td>
                      <td style="text-align:center;">${triCell(c.triangulation.documents)}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
              </div>

              <div class="ai-star-summary">
                <div style="font-size:12px;font-weight:800;color:#002B49;margin-bottom:8px;">📋 Ekstraksi Bukti STAR Keseluruhan</div>
                <div class="ai-star-item"><span class="star-tag s">S</span><div><strong>Situation:</strong> ${escHtml(dossier.starEvidence.situation)}</div></div>
                <div class="ai-star-item"><span class="star-tag t">T</span><div><strong>Task:</strong> ${escHtml(dossier.starEvidence.task)}</div></div>
                <div class="ai-star-item"><span class="star-tag a">A</span><div><strong>Action:</strong> "${escHtml(dossier.starEvidence.action)}"</div></div>
                <div class="ai-star-item"><span class="star-tag r">R</span><div><strong>Result:</strong> ${escHtml(dossier.starEvidence.result)}</div></div>
              </div>
            </div>
          </div>

          <!-- Verbatim BARS Behavioral Evidence Audit Trail -->
          <div class="ai-panel-card" style="margin-top:16px;">
            <div class="ai-panel-head">
              <h4>🔍 Audit Trail Bukti Perilaku Verbatim per Kompetensi (BARS 1.0–5.0)</h4>
              <span style="font-size:11.5px;color:#64748b;">Setiap skor dijangkarkan langsung pada kutipan kerja nyata Anda</span>
            </div>
            <div class="ai-evidence-grid">
              ${dossier.competencies
                .map(
                  (c) => `
                <div class="ai-evidence-card ${c.score >= dossier.targetBench ? "met" : "gap"}">
                  <div class="ai-ev-top">
                    <div>
                      <strong>${escHtml(c.name)}</strong>
                      <div style="font-size:11px;color:#64748b;">BARS Level ${c.level} • Sumber: ${escHtml(c.quoteSource)}</div>
                    </div>
                    <div class="ai-ev-score">${c.score.toFixed(1)}<span>/5.0</span></div>
                  </div>
                  <div class="ai-ev-quote">“${escHtml(c.quote)}”</div>
                  <div class="ai-ev-rationale">${escHtml(c.rationale)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <!-- Personalized 30-60-90 Day Individual Development Plan (IDP) -->
          <div class="ai-panel-card ai-idp-section" style="margin-top:16px;">
            <div class="ai-panel-head">
              <h4>🚀 Rencana Pengembangan Pribadi 30–60–90 Hari (Individual Development Plan)</h4>
              <span class="pill" style="background:#f1eaff;color:#6d28d9;font-size:11px;">Fokus: ${escHtml((dossier.idp.focusCompetencies || []).join(" & "))}</span>
            </div>
            <div class="ai-idp-grid">
              <div class="ai-idp-card">
                <div class="ai-idp-step">HARI 1 – 30</div>
                <p>${escHtml(dossier.idp.day30)}</p>
              </div>
              <div class="ai-idp-card">
                <div class="ai-idp-step">HARI 31 – 60</div>
                <p>${escHtml(dossier.idp.day60)}</p>
              </div>
              <div class="ai-idp-card">
                <div class="ai-idp-step">HARI 61 – 90</div>
                <p>${escHtml(dossier.idp.day90)}</p>
              </div>
            </div>
          </div>

          ${
            window.SimetaAI && typeof window.SimetaAI.renderChannelAuditHtml === "function"
              ? window.SimetaAI.renderChannelAuditHtml(
                  dossier.channelAudit || [],
                  dossier.matchedKeywords || [],
                  dossier.missingKeywords || []
                )
              : ""
          }
          ${
            window.SimetaAI && typeof window.SimetaAI.renderGapAndImproveHtml === "function"
              ? window.SimetaAI.renderGapAndImproveHtml({
                  strengths: derivedStrengths.map((s) => `<strong>${escHtml(s.area)}:</strong> ${escHtml(s.detail)}`),
                  shortcomings: dossier.shortcomings || [],
                  concreteImprovements: dossier.concreteImprovements || []
                })
              : ""
          }
          ${
            window.SimetaAI && typeof window.SimetaAI.renderTipsAndTricksHtml === "function"
              ? window.SimetaAI.renderTipsAndTricksHtml(gradeId, dossier.tipsAndTricks)
              : ""
          }
          ${
            window.SimetaAI && typeof window.SimetaAI.renderSimulationDisclaimerHtml === "function"
              ? window.SimetaAI.renderSimulationDisclaimerHtml("full")
              : ""
          }

          <!-- Interactive AI Assessor Coaching Debrief -->
          <div class="ai-panel-card ai-debrief-box" style="margin-top:16px;">
            <div class="ai-panel-head">
              <h4>💬 Sesi Coaching &amp; Debrief Interaktif bersama AI Master Assessor</h4>
              <span style="font-size:11.5px;color:#64748b;">Tanyakan alasan skor Anda atau minta contoh respon BARS Level 5</span>
            </div>
            <div class="tag-row" style="margin:0 0 10px 0;">
              <button type="button" class="btn btn-outline-dark btn-sm" data-debrief-q="Beri contoh balasan Email & keputusan Level 5 untuk kasus ini">✨ Contoh Respon Level 5</button>
              <button type="button" class="btn btn-outline-dark btn-sm" data-debrief-q="Kenapa skor kompetensi terendah saya seperti itu dan bagaimana cara menaikkannya?">📉 Bedah Skor Terendah Saya</button>
              <button type="button" class="btn btn-outline-dark btn-sm" data-debrief-q="Bagaimana evaluasi gaya komunikasi Call & Coaching saya?">📞 Evaluasi Call &amp; Coaching</button>
            </div>
            <div class="chat-box" id="debriefChatBox" style="max-height:220px;background:#f8fafc;">
              ${
                ws.debriefChat.length === 0
                  ? `<div style="font-size:12.5px;color:#64748b;padding:8px;">Klik salah satu pertanyaan cepat di atas atau ketik pertanyaan Anda sendiri untuk mendapatkan coaching personal dari AI Assessor.</div>`
                  : ws.debriefChat
                      .map(
                        (m) => `
                      <div class="chat-msg ${m.role}">
                        <div class="chat-sender">${m.role === "ai" ? "AI Master Assessor" : "Anda"}</div>
                        <div class="chat-msg-text">${escHtml(m.text)}</div>
                      </div>
                    `
                      )
                      .join("")
              }
              ${ws.debriefThinking ? `<div class="chat-msg ai" style="opacity:0.85;">✨ <em>AI Assessor sedang menganalisis bukti perilaku Anda...</em></div>` : ""}
            </div>
            <div style="display:flex;gap:8px;margin-top:8px;">
              <input type="text" id="debriefInput" class="select-input" style="flex:1;" placeholder="Tanyakan ke AI Assessor (mis. 'Bagaimana cara saya menaikkan skor Business Acumen ke 4.5?')..." />
              <button type="button" class="btn btn-primary btn-sm" id="btnSendDebrief">Tanya Assessor ➤</button>
            </div>
          </div>

          <!-- Footer Actions -->
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline-dark btn-sm" id="btnPrintDossier">🖨️ Cetak / Simpan PDF Dossier</button>
              <button type="button" class="btn btn-accent btn-sm" id="btnGenerateAnotherAiCase">⚡ Latih Kasus Baru Buatan AI</button>
            </div>
            <button class="btn btn-emerald" id="btnNextPortrai">
              ${idx + 1 < pool.length ? "Skenario Berikutnya →" : state.fullFlow ? "Lanjut ke Laporan Terpadu (OCEAN + CAP + Virtual Office) →" : "Lihat Ringkasan Hasil →"}
            </button>
          </div>
        </div>
      `;
    }

    draw();
  };
})();
