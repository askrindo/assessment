(function () {
  window.renderPreAssessmentFlow = function ({
    root,
    gradeId,
    data,
    state,
    cleanupAllSessions,
    onLaunchPersonality,
    onLaunchCap,
    onLaunchCognitive,
    onLaunchMove,
    onLaunchCaseStudy,
    onLaunchPresentation,
    onLaunchMainAssessment,
    onFinishBod5Report,
    onBackHome,
    onSaveProgress,
    onResetProgress
  }) {
    cleanupAllSessions();

    if (!state.preFlow) {
      state.preFlow = {
        step: "profile", // profile | consent | compat | biometric | lobby
        email: localStorage.getItem("simeta_email") || "",
        dob: localStorage.getItem("simeta_dob") || "",
        consentAccepted: false,
        faceCaptured: false,
        faceDataUrl: null,
        diveStart: "-",
        diveEnd: "-",
        capStart: "-",
        capEnd: "-",
        coreStart: "-",
        coreEnd: "-",
        moveStart: "-",
        moveEnd: "-",
        csStart: "-",
        csEnd: "-",
        presStart: "-",
        presEnd: "-"
      };
    }

    let camStream = null;
    let scanInterval = null;
    let lastScan = { brightOk: false, faceOk: false, faceCount: 0, avgLuma: 0, engine: "Memuat AI..." };
    let faceModelReady = false;
    let faceModelLoading = false;
    const offCanvas = document.createElement("canvas");
    offCanvas.width = 120;
    offCanvas.height = 90;
    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });

    async function ensureFaceModel() {
      if (faceModelReady) return true;
      if (!window.faceapi || faceModelLoading) return false;
      faceModelLoading = true;
      try {
        await window.faceapi.nets.tinyFaceDetector.loadFromUri(
          "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/"
        );
        faceModelReady = true;
      } catch {
        faceModelReady = false;
      } finally {
        faceModelLoading = false;
      }
      return faceModelReady;
    }

    function stopCam() {
      if (scanInterval) {
        clearInterval(scanInterval);
        scanInterval = null;
      }
      if (camStream) {
        camStream.getTracks().forEach((t) => t.stop());
        camStream = null;
      }
    }

    function drawOverlayBoxes(overlayId, videoEl, boxes, okColor) {
      const ov = document.getElementById(overlayId);
      if (!ov || !videoEl || !videoEl.videoWidth) return;
      if (ov.width !== videoEl.clientWidth || ov.height !== videoEl.clientHeight) {
        ov.width = videoEl.clientWidth;
        ov.height = videoEl.clientHeight;
      }
      const ctx = ov.getContext("2d");
      ctx.clearRect(0, 0, ov.width, ov.height);
      if (!boxes || boxes.length === 0) return;

      const scaleX = ov.width / videoEl.videoWidth;
      const scaleY = ov.height / videoEl.videoHeight;
      ctx.strokeStyle = okColor ? "#10b981" : "#ef4444";
      ctx.lineWidth = 2.5;
      boxes.forEach((b) => {
        ctx.strokeRect(b.x * scaleX, b.y * scaleY, b.width * scaleX, b.height * scaleY);
      });
    }

    async function analyzeFrame(videoEl, overlayId) {
      if (!videoEl || videoEl.readyState < 2 || videoEl.videoWidth === 0) {
        return { brightOk: false, faceOk: false, faceCount: 0, avgLuma: 0, engine: "Menunggu video..." };
      }
      offCtx.drawImage(videoEl, 0, 0, 120, 90);
      const data = offCtx.getImageData(0, 0, 120, 90).data;
      let sum = 0;
      let sumSq = 0;
      const total = 120 * 90;
      for (let i = 0; i < data.length; i += 4) {
        const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        sum += luma;
        sumSq += luma * luma;
      }
      const avgLuma = sum / total;
      const variance = sumSq / total - avgLuma * avgLuma;
      const brightOk = avgLuma >= 35 && variance >= 85;

      if (!brightOk) {
        drawOverlayBoxes(overlayId, videoEl, [], false);
        return { brightOk: false, faceOk: false, faceCount: 0, avgLuma: Math.round(avgLuma), engine: "AI Face" };
      }

      // 1. Prioritas utama: AI TinyFaceDetector (face-api)
      if (!faceModelReady && window.faceapi) {
        await ensureFaceModel();
      }
      if (faceModelReady && window.faceapi) {
        try {
          const dets = await window.faceapi.detectAllFaces(
            videoEl,
            new window.faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.45 })
          );
          const boxes = dets.map((d) => d.box);
          const faceCount = boxes.length;
          const faceOk = faceCount === 1;
          drawOverlayBoxes(overlayId, videoEl, boxes, faceOk);
          return { brightOk: true, faceOk, faceCount, avgLuma: Math.round(avgLuma), engine: "AI TinyFaceDetector" };
        } catch {}
      }

      // 2. Fallback: Native FaceDetector API browser
      if ("FaceDetector" in window) {
        try {
          const fd = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 3 });
          const faces = await fd.detect(videoEl);
          const boxes = faces.map((f) => f.boundingBox);
          const faceCount = boxes.length;
          const faceOk = faceCount === 1;
          drawOverlayBoxes(overlayId, videoEl, boxes, faceOk);
          return { brightOk: true, faceOk, faceCount, avgLuma: Math.round(avgLuma), engine: "Browser FaceDetector" };
        } catch {}
      }

      drawOverlayBoxes(overlayId, videoEl, [], false);
      return { brightOk: true, faceOk: false, faceCount: 0, avgLuma: Math.round(avgLuma), engine: "Model AI belum termuat" };
    }

    function startLiveScan(videoId, overlayId, faceBadgeId, lightBadgeId, msgId) {
      if (scanInterval) clearInterval(scanInterval);
      ensureFaceModel();
      scanInterval = setInterval(async () => {
        const v = document.getElementById(videoId);
        if (!v) return;
        lastScan = await analyzeFrame(v, overlayId);
        const fEl = document.getElementById(faceBadgeId);
        const lEl = document.getElementById(lightBadgeId);
        const mEl = document.getElementById(msgId);
        if (lEl) {
          lEl.className = `pill ${lastScan.brightOk ? "pill-green" : "pill-red"}`;
          lEl.textContent = lastScan.brightOk ? "✓ Pencahayaan Cukup" : "✕ Terlalu Gelap / Tertutup";
        }
        if (fEl) {
          if (lastScan.faceCount === 1 && lastScan.brightOk) {
            fEl.className = "pill pill-green";
            fEl.textContent = "✓ 1 Wajah Terdeteksi";
          } else if (lastScan.faceCount > 1) {
            fEl.className = "pill pill-red";
            fEl.textContent = `✕ ${lastScan.faceCount} Wajah (Harus 1)`;
          } else {
            fEl.className = "pill pill-red";
            fEl.textContent = "✕ Wajah Tidak Terdeteksi";
          }
        }
        if (mEl) {
          mEl.textContent =
            lastScan.faceOk
              ? `✓ 1 Wajah manusia terdeteksi (${lastScan.engine}).`
              : !lastScan.brightOk
              ? "⚠ Gambar terlalu gelap atau penutup kamera belum dibuka."
              : lastScan.faceCount > 1
              ? `⚠ Terdeteksi ${lastScan.faceCount} wajah! Pastikan hanya wajah Anda di kamera.`
              : `⚠ Wajah manusia belum terdeteksi (${lastScan.engine}). Hadapkan wajah ke kamera.`;
        }
      }, 700);
    }

    window.cleanupPreAssessmentCam = stopCam;

    function connectionBadgeHtml() {
      if (window.NetMonitor) return window.NetMonitor.badgeHtml();
      const online = navigator.onLine;
      return `<span class="pill ${online ? "pill-green" : "pill-red"}" style="border:1px solid currentColor;">Connection: ${online ? "normal" : "terputus"}</span>`;
    }

    async function draw() {
      const pf = state.preFlow;

      // STEP 1: PERBARUI PROFIL ANDA
      if (pf.step === "profile") {
        stopCam();
        root.innerHTML = `
          <div class="card" style="max-width:620px;margin:0 auto;">
            <div class="assess-header">
              <div>
                <span class="grade-badge">TEKNIS PELAKSANAAN | PRE-ASSESSMENT (1/5)</span>
                <h2 style="font-size:21px;color:var(--primary);">Perbarui Profil Anda</h2>
                <div style="font-size:13px;color:var(--text-muted);">Silakan lengkapi kolom di bawah ini untuk memperbarui data diri sebelum memulai asesmen.</div>
              </div>
              ${connectionBadgeHtml()}
            </div>

            <div style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <label style="font-size:13px;font-weight:700;display:block;margin-bottom:5px;">Nama Lengkap <span style="color:var(--rose);">*</span></label>
                <input type="text" id="pfName" class="select-input" style="width:100%;" value="${state.currentUser ? state.currentUser.full_name : ""}" />
              </div>
              <div>
                <label style="font-size:13px;font-weight:700;display:block;margin-bottom:5px;">Email</label>
                <input type="email" id="pfEmail" class="select-input" style="width:100%;" placeholder="nama@perusahaan.co.id" value="${pf.email}" />
              </div>
              <div>
                <label style="font-size:13px;font-weight:700;display:block;margin-bottom:5px;">Tanggal Lahir <span style="color:var(--rose);">*</span></label>
                <input type="date" id="pfDob" class="select-input" style="width:100%;" value="${pf.dob}" />
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;margin-top:22px;flex-wrap:wrap;gap:10px;">
              <button class="btn btn-outline-dark" id="btnPfSkip">Lewati</button>
              <button class="btn btn-accent" id="btnPfSave">Perbarui Profil →</button>
            </div>
          </div>
        `;

        document.getElementById("btnPfSkip").addEventListener("click", () => {
          pf.step = "consent";
          draw();
        });
        document.getElementById("btnPfSave").addEventListener("click", () => {
          const nm = document.getElementById("pfName").value.trim();
          const em = document.getElementById("pfEmail").value.trim();
          const dob = document.getElementById("pfDob").value;
          if (!nm || !dob) {
            window.SimetaDialog.alert({
              variant: "warning",
              icon: "edit",
              badge: "DATA PESERTA",
              title: "Data Profil Belum Lengkap",
              message: "Mohon lengkapi Nama Lengkap dan Tanggal Lahir Anda terlebih dahulu sebelum melanjutkan.",
              confirmText: "Lengkapi Data"
            });
            return;
          }
          pf.email = em;
          pf.dob = dob;
          localStorage.setItem("simeta_email", em);
          localStorage.setItem("simeta_dob", dob);
          pf.step = "consent";
          draw();
        });
        return;
      }

      // STEP 2: INFORMED CONSENT
      if (pf.step === "consent") {
        stopCam();
        root.innerHTML = `
          <div class="card" style="max-width:780px;margin:0 auto;">
            <div class="assess-header">
              <div>
                <span class="grade-badge">TEKNIS PELAKSANAAN | PRE-ASSESSMENT (2/5)</span>
                <h2 style="font-size:21px;color:var(--primary);">Informed Consent — Persetujuan Peserta</h2>
              </div>
              ${connectionBadgeHtml()}
            </div>

            <div class="memo-box" style="max-height:290px;overflow-y:auto;line-height:1.65;">
              <h4>Selamat Datang di Pre-Assessment SIMETA</h4>
              <p style="margin-bottom:10px;">Sebelum memulai proses pengambilan data asesmen, Anda diharuskan membaca dan menyetujui ketentuan berikut:</p>
              <ul style="margin-left:18px;margin-bottom:10px;">
                <li><strong>Kerahasiaan Data:</strong> Seluruh data profil, rekaman, dan jawaban yang Anda berikan dijaga kerahasiaannya dan hanya digunakan untuk keperluan proses asesmen kompetensi.</li>
                <li><strong>Pertukaran Data/Informasi:</strong> Anda menyetujui penggunaan data diri serta hasil tes untuk pemetaan profil kompetensi jabatan (${data.title}).</li>
                <li><strong>Hak Atas Kekayaan Intelektual (HKI):</strong> Seluruh konten, instrumen soal, dan skenario dilindungi oleh HKI. Peserta dilarang menyebarluaskan, menyalin, atau memublikasikan materi tes tanpa izin tertulis.</li>
                <li><strong>Integritas Pengerjaan:</strong> Peserta wajib mengerjakan secara mandiri, hanya membuka tes pada <strong>satu tab browser saja</strong>, dan tidak melakukan kecurangan dalam bentuk apa pun.</li>
              </ul>
            </div>

            <label style="display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:700;cursor:pointer;margin:14px 0;">
              <input type="checkbox" id="chkConsent" ${pf.consentAccepted ? "checked" : ""} />
              Saya telah membaca dan menyetujui syarat dan ketentuan di atas
            </label>

            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button class="btn btn-outline-dark" id="btnConsentBack">← Kembali</button>
              <button class="btn btn-accent" id="btnConsentNext" ${pf.consentAccepted ? "" : "disabled"}>Lanjutkan Aktivitas →</button>
            </div>
          </div>
        `;

        document.getElementById("chkConsent").addEventListener("change", (e) => {
          pf.consentAccepted = e.target.checked;
          document.getElementById("btnConsentNext").disabled = !pf.consentAccepted;
        });
        document.getElementById("btnConsentBack").addEventListener("click", () => {
          pf.step = "profile";
          draw();
        });
        document.getElementById("btnConsentNext").addEventListener("click", () => {
          if (!pf.consentAccepted) return;
          pf.step = "compat";
          draw();
        });
        return;
      }

      // STEP 3: PEMERIKSAAN KOMPATIBILITAS PERANGKAT
      if (pf.step === "compat") {
        root.innerHTML = `
          <div class="card" style="max-width:760px;margin:0 auto;">
            <div class="assess-header">
              <div>
                <span class="grade-badge">TEKNIS PELAKSANAAN | PRE-ASSESSMENT (3/5)</span>
                <h2 style="font-size:21px;color:var(--primary);">Persyaratan Pemeriksaan Kompatibilitas Perangkat</h2>
                <div style="font-size:13px;color:var(--text-muted);">Sistem mendeteksi kesiapan browser, izin kamera, dan pencahayaan lingkungan Anda.</div>
              </div>
              ${connectionBadgeHtml()}
            </div>

            <div class="grid-2" style="align-items:center;">
              <div style="background:#0f172a;border-radius:14px;padding:12px;text-align:center;">
                <div style="position:relative;display:inline-block;width:100%;">
                  <video id="compatVideo" autoplay muted playsinline style="width:100%;max-height:220px;border-radius:10px;background:#000;object-fit:cover;display:block;"></video>
                  <canvas id="compatOverlay" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;"></canvas>
                </div>
                <div id="compatCamMsg" style="font-size:12px;color:#cbd5e1;margin-top:6px;">Memuat model AI deteksi wajah...</div>
              </div>
              <div>
                <h4 style="color:var(--primary);margin-bottom:10px;">Hasil Pemeriksaan Kompatibilitas</h4>
                <ul class="method-list" id="compatChecklist" style="margin-bottom:0;">
                  <li><span>Browser Kompatibel</span><span class="pill pill-green">✓ Siap</span></li>
                  <li><span>Izin Webcam &amp; Kamera</span><span class="pill pill-amber" id="stPerm">Memeriksa...</span></li>
                  <li><span>Lingkungan &amp; Pencahayaan</span><span class="pill pill-amber" id="stLight">Memeriksa...</span></li>
                  <li><span>1 Wajah Terdeteksi</span><span class="pill pill-amber" id="stFace">Memeriksa...</span></li>
                </ul>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;margin-top:20px;">
              <button class="btn btn-outline-dark" id="btnCompatBack">← Kembali</button>
              <button class="btn btn-accent" id="btnCompatNext">Lanjutkan →</button>
            </div>
          </div>
        `;

        try {
          if (!camStream) {
            camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          }
          const v = document.getElementById("compatVideo");
          if (v) v.srcObject = camStream;
          const pEl = document.getElementById("stPerm");
          if (pEl) {
            pEl.className = "pill pill-green";
            pEl.textContent = "✓ Aktif & Diizinkan";
          }
          startLiveScan("compatVideo", "compatOverlay", "stFace", "stLight", "compatCamMsg");
        } catch {
          const msgEl = document.getElementById("compatCamMsg");
          if (msgEl) msgEl.textContent = "Kamera tidak terdeteksi / izin ditolak (Anda tetap dapat melanjutkan simulasi).";
          ["stPerm", "stLight", "stFace"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
              el.className = "pill pill-amber";
              el.textContent = "Opsional (Tanpa Kamera)";
            }
          });
        }

        document.getElementById("btnCompatBack").addEventListener("click", () => {
          pf.step = "consent";
          draw();
        });
        document.getElementById("btnCompatNext").addEventListener("click", () => {
          pf.step = "biometric";
          draw();
        });
        return;
      }

      // STEP 4: DETEKSI BIOMETRIK (AMBIL DATA WAJAH)
      if (pf.step === "biometric") {
        root.innerHTML = `
          <div class="card" style="max-width:780px;margin:0 auto;">
            <div class="assess-header">
              <div>
                <span class="grade-badge">TEKNIS PELAKSANAAN | PRE-ASSESSMENT (4/5)</span>
                <h2 style="font-size:21px;color:var(--primary);">Deteksi Biometrik — Pendaftaran Wajah</h2>
                <div style="font-size:13px;color:var(--text-muted);">Pastikan hanya wajah Anda yang muncul dalam bingkai dengan pencahayaan cukup, lalu klik <strong>Ambil Gambar</strong>.</div>
              </div>
              ${connectionBadgeHtml()}
            </div>

            <div class="grid-2" style="align-items:center;">
              <div style="position:relative;background:#0f172a;border-radius:14px;padding:12px;text-align:center;">
                ${
                  pf.faceCaptured && pf.faceDataUrl
                    ? `<img src="${pf.faceDataUrl}" alt="Wajah Terdaftar" style="width:100%;max-height:230px;object-fit:cover;border-radius:10px;border:2px solid #10b981;" />`
                    : `<div style="position:relative;display:inline-block;width:100%;">
                         <video id="bioVideo" autoplay muted playsinline style="width:100%;max-height:230px;border-radius:10px;background:#000;object-fit:cover;display:block;"></video>
                         <canvas id="bioOverlay" style="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;"></canvas>
                       </div>`
                }
                <canvas id="bioCanvas" style="display:none;"></canvas>
                <div style="margin-top:10px;">
                  <button class="btn btn-accent btn-sm" id="btnCaptureFace">${pf.faceCaptured ? "📷 Ambil Ulang Gambar" : "📷 Ambil Data Wajah"}</button>
                </div>
              </div>

              <div>
                <h4 style="color:var(--primary);margin-bottom:10px;">Result Deteksi Biometrik</h4>
                <ul class="method-list" style="margin-bottom:12px;">
                  <li><span>1 Wajah Terdeteksi</span><span class="pill ${pf.faceCaptured ? "pill-green" : "pill-amber"}" id="bioFaceSt">${pf.faceCaptured ? "✓ Terdaftar" : "Memeriksa..."}</span></li>
                  <li><span>Lingkungan &amp; Pencahayaan</span><span class="pill ${pf.faceCaptured ? "pill-green" : "pill-amber"}" id="bioLightSt">${pf.faceCaptured ? "✓ Cukup" : "Memeriksa..."}</span></li>
                  <li><span>Status Wajah Terdaftar</span><span class="pill ${pf.faceCaptured ? "pill-green" : "pill-amber"}">${pf.faceCaptured ? "✓ Wajah Terdaftar" : "Belum Diambil"}</span></li>
                </ul>
                <div id="bioCamMsg" style="font-size:12px;color:var(--text-muted);margin-bottom:10px;"></div>
                ${
                  pf.faceCaptured
                    ? `<div class="feedback-box" style="margin-top:0;font-size:13px;"><strong>✓ Pendaftaran Wajah Berhasil!</strong> Wajah Anda telah terdaftar untuk sesi simulasi ini.</div>`
                    : `<div class="feedback-box warn" style="margin-top:0;font-size:13px;">Pastikan wajah terlihat jelas &amp; tidak gelap, lalu klik <strong>Ambil Data Wajah</strong>.</div>`
                }
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;margin-top:20px;">
              <button class="btn btn-outline-dark" id="btnBioBack">← Kembali</button>
              <button class="btn btn-emerald" id="btnBioNext">${pf.faceCaptured ? "Lanjutkan ke Daftar Aktivitas →" : "Lewati & Lanjutkan →"}</button>
            </div>
          </div>
        `;

        if (!pf.faceCaptured) {
          try {
            if (!camStream) {
              camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            }
            const v = document.getElementById("bioVideo");
            if (v) v.srcObject = camStream;
            startLiveScan("bioVideo", "bioOverlay", "bioFaceSt", "bioLightSt", "bioCamMsg");
          } catch {}
        }

        document.getElementById("btnCaptureFace").addEventListener("click", () => {
          if (pf.faceCaptured) {
            pf.faceCaptured = false;
            pf.faceDataUrl = null;
            draw();
            return;
          }
          if (!lastScan.brightOk || !lastScan.faceOk) {
            window.SimetaDialog.alert({
              variant: "warning",
              icon: "camera",
              badge: "VERIFIKASI WAJAH",
              title: "Wajah Belum Terdeteksi",
              message: "Wajah belum terdeteksi dengan jelas atau pencahayaan terlalu gelap. Pastikan penutup kamera terbuka, posisi wajah di tengah bingkai, dan pencahayaan ruangan cukup.",
              confirmText: "Coba Lagi"
            });
            return;
          }
          const v = document.getElementById("bioVideo");
          const c = document.getElementById("bioCanvas");
          if (v && c && v.videoWidth > 0) {
            c.width = v.videoWidth;
            c.height = v.videoHeight;
            c.getContext("2d").drawImage(v, 0, 0);
            pf.faceDataUrl = c.toDataURL("image/jpeg", 0.7);
          }
          pf.faceCaptured = true;
          stopCam();
          draw();
        });

        document.getElementById("btnBioBack").addEventListener("click", () => {
          pf.step = "compat";
          draw();
        });
        document.getElementById("btnBioNext").addEventListener("click", () => {
          stopCam();
          pf.step = "lobby";
          if (typeof onSaveProgress === "function") onSaveProgress();
          draw();
        });
        return;
      }

      // STEP 5: DAFTAR AKTIVITAS (BOD-5 = 6 TES HARI-H LANGSUNG | BOD-3 & BOD-4 = 2 TES PRE-ASSESSMENT)
      stopCam();

      if (gradeId === "BOD-5") {
        const capDone = Boolean(state.preAssessment.capDone || typeof state.flowResults.cap === "number");
        const coreDone = typeof state.flowResults.psychometric === "number";
        const diveDone = Boolean(state.preAssessment.personalityDone || state.flowResults.personality);
        const moveDone = typeof state.flowResults.move === "number";
        const csDone = Array.isArray(state.flowResults.casestudy) && state.flowResults.casestudy.length > 0;
        const presDone = typeof state.flowResults.presentation === "number";

        const bod5Rows = [
          {
            no: 1,
            key: "cap",
            title: "Career Achievement Portfolio (CAP)",
            sub: "Menggali pengalaman kerja nyata (maks. 3 tahun terakhir) & pencapaian berbasis STAR • Durasi ±60 menit (penuh) / ±30 menit (singkat).",
            count: state.examMode === "full" ? `${(data.cap && data.cap.length) || 10} Pertanyaan (Lengkap)` : `${Math.ceil(((data.cap && data.cap.length) || 10) / 2)} Pertanyaan (Singkat)`,
            start: pf.capStart || "-",
            end: pf.capEnd || "-",
            done: capDone,
            unlocked: true,
            onClick: () => {
              pf.capStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchCap();
            }
          },
          {
            no: 2,
            key: "core",
            title: "CORE — Cognitive Ability (4 Bagian Terwaktu)",
            sub: "Kecepatan Daya Pikir, Kemampuan Verbal, Numerik, & Abstrak (terpisah jeda & contoh soal) • Durasi ±60 menit.",
            count: "4 Bagian (16–20 Soal)",
            start: pf.coreStart || "-",
            end: pf.coreEnd || "-",
            done: coreDone,
            unlocked: capDone,
            onClick: () => {
              pf.coreStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchCognitive();
            }
          },
          {
            no: 3,
            key: "dive",
            title: "SIMETA-5P — Personality (5 Dimensi OCEAN)",
            sub: `Drag & drop 5 pernyataan per halaman (1 Paling Menggambarkan, 3 Netral, 1 Paling Sedikit) • Durasi ${state.examMode === "full" ? "45 menit" : "20–30 menit"}.`,
            count: state.examMode === "full" ? "120 (24 Halaman × 5)" : "15 (3 Halaman × 5)",
            start: pf.diveStart || "-",
            end: pf.diveEnd || "-",
            done: diveDone,
            unlocked: coreDone,
            onClick: () => {
              pf.diveStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchPersonality();
            }
          },
          {
            no: 4,
            key: "move",
            title: "MOVE — Motivation & Values (Pilihan Berpasangan)",
            sub: "Pilih 1 dari 2 pernyataan wajib (Intrapersonal, Interpersonal, Organizational Set-ups) • Durasi 20–30 menit.",
            count: "12 Pasang / Sesi",
            start: pf.moveStart || "-",
            end: pf.moveEnd || "-",
            done: moveDone,
            unlocked: diveDone,
            onClick: () => {
              pf.moveStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchMove();
            }
          },
          {
            no: 5,
            key: "casestudy",
            title: "Business Case Analysis (Case Study)",
            sub: "Analisa kasus 2-tab (Instruksi & Dokumen Kasus tetap bisa dibuka kapan saja) • Durasi 90–110 menit.",
            count: "1 Kasus (3 Pertanyaan)",
            start: pf.csStart || "-",
            end: pf.csEnd || "-",
            done: csDone,
            unlocked: moveDone,
            onClick: () => {
              pf.csStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchCaseStudy();
            }
          },
          {
            no: 6,
            key: "presentation",
            title: "Self-Presentation (Video + AI Analyzer)",
            sub: "7 panduan rekaman, Draft Presentasi, maks. 3× percobaan (2× Retake) • Durasi 10–15 menit.",
            count: "1 Video (Maks. 3×)",
            start: pf.presStart || "-",
            end: pf.presEnd || "-",
            done: presDone,
            unlocked: csDone,
            onClick: () => {
              pf.presStart = new Date().toLocaleString("id-ID");
              if (typeof onSaveProgress === "function") onSaveProgress();
              onLaunchPresentation();
            }
          }
        ];

        const doneCount = bod5Rows.filter((r) => r.done).length;
        const allBod5Done = doneCount === 6;
        const capBankTotal = (data.cap || []).length + Object.values(data.capVariants || {}).reduce((s, arr) => s + (Array.isArray(arr) ? arr.length : 0), 0);
        const coreBankTotal = (data.cognitiveSections || []).reduce((s, sec) => s + (sec.questions ? sec.questions.length : 0), 0);
        const diveBankTotal = (data.personality || []).length + (Array.isArray(window.SIMETA_PERSONALITY_BANK) ? window.SIMETA_PERSONALITY_BANK.length : 0);
        const moveBankTotal = (data.movePairs || []).length;
        const csBankTotal = (data.casestudy || []).length + (window.DATA_GENERAL && Array.isArray(window.DATA_GENERAL.casestudy_bod5) ? window.DATA_GENERAL.casestudy_bod5.length : 0);
        const presBankTotal = (data.presentationTopics || []).length;

        root.innerHTML = `
          <div class="card">
            <div class="assess-header">
              <div>
                <span class="grade-badge emerald">TEKNIS VIRTUAL ASSESSMENT | HARI-H LANGSUNG BOD-5 (6 TES)</span>
                <h2 style="font-size:21px;color:var(--primary);">Daftar Aktivitas — Askrindo BOD-5</h2>
                <div style="font-size:13px;color:var(--text-muted);">
                  Diperuntukkan bagi <strong>Senior Staff, Staff, dan Junior Staff</strong> • Dilaksanakan dalam <strong>1 hari (08.00–17.00 WIB, total ±5 jam)</strong>.
                </div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnBod5FaqModal">📖 Panduan Teknis &amp; FAQ Hari-H</button>
                <span class="pill ${allBod5Done ? "pill-green" : "pill-amber"}">${doneCount} / 6 Tes Selesai</span>
                ${connectionBadgeHtml()}
              </div>
            </div>

            <div style="margin-bottom:12px;padding:10px 14px;border-radius:10px;border:1px solid #a7f3d0;background:linear-gradient(135deg,#ecfdf5 0%,#f0fdf4 100%);font-size:12.5px;color:#065f46;line-height:1.5;">
              <strong>🏦 Bank Soal Variatif &amp; Anti-Repeat Aktif (${capBankTotal + coreBankTotal + diveBankTotal + moveBankTotal + csBankTotal + presBankTotal} Butir):</strong>
              ${capBankTotal} Variasi CAP • ${coreBankTotal} Soal CORE • ${diveBankTotal} Pernyataan DIVE • ${moveBankTotal} Pasang MOVE • ${csBankTotal} Kasus Study • ${presBankTotal} Topik Presentasi.
              <span style="display:block;font-size:11.5px;color:#047857;margin-top:2px;">Setiap kali Anda mengulang simulasi, sistem otomatis menyajikan variasi soal berbeda yang belum pernah Anda kerjakan.</span>
            </div>

            <div class="feedback-box info" style="margin-top:0;margin-bottom:16px;font-size:13px;">
              ${
                allBod5Done
                  ? "<strong>✓ Seluruh 6 aktivitas Virtual Assessment BOD-5 telah berstatus Selesai &amp; Tersimpan!</strong> Klik tombol di bawah untuk melihat <strong>Laporan Hasil &amp; Feedback Lengkap</strong>."
                  : "<strong>Petunjuk Pelaksanaan BOD-5:</strong> Terdapat <strong>6 tes</strong> yang dikerjakan langsung pada Hari-H <strong>sesuai urutan (1 → 6)</strong>. Anda dapat mengerjakan <strong>dengan jeda pada setiap aktivitas</strong> — progres setiap tes yang selesai otomatis tersimpan di database."
              }
            </div>

            <div style="overflow-x:auto;">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Daftar Aktivitas (6 Tes BOD-5)</th>
                    <th>Jumlah Pertanyaan</th>
                    <th>Memulai Aktivitas</th>
                    <th>Menyelesaikan Aktivitas</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${bod5Rows
                    .map(
                      (r) => `
                    <tr>
                      <td><strong>${r.no}</strong></td>
                      <td>
                        <strong>${r.title}</strong>
                        <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${r.sub}</div>
                      </td>
                      <td>${r.count}</td>
                      <td style="font-size:12px;">${r.start}</td>
                      <td style="font-size:12px;">${r.end}</td>
                      <td>
                        ${
                          r.done
                            ? `<span class="pill pill-green">Selesai ✓</span>`
                            : r.unlocked
                            ? `<button class="btn btn-outline-dark btn-sm" data-bod5-act="${r.key}">Belum Dikerjakan</button>`
                            : `<span class="pill" style="background:#f1f5f9;color:#64748b;">🔒 Selesaikan Tes #${r.no - 1}</span>`
                        }
                      </td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;flex-wrap:wrap;gap:10px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-outline-dark" id="btnLobbyHome">← Kembali ke Beranda</button>
                ${
                  doneCount > 0
                    ? `<button class="btn btn-outline-dark btn-sm" id="btnResetPreProg" style="color:#dc2626;border-color:#fca5a5;">↻ Ulangi Asesmen BOD-5</button>`
                    : ""
                }
              </div>
              <button class="btn ${allBod5Done ? "btn-emerald" : "btn-primary"}" id="btnFinishBod5" ${allBod5Done ? "" : "disabled"}>
                Lihat Laporan Hasil &amp; Feedback Asesmen BOD-5 →
              </button>
            </div>
            ${
              window.SimetaAI && typeof window.SimetaAI.renderSimulationDisclaimerHtml === "function"
                ? window.SimetaAI.renderSimulationDisclaimerHtml("compact")
                : ""
            }
          </div>
        `;

        const btnFaq5 = document.getElementById("btnBod5FaqModal");
        if (btnFaq5 && window.SimetaDialog && typeof window.SimetaDialog.alert === "function") {
          btnFaq5.addEventListener("click", () => {
            window.SimetaDialog.alert({
              variant: "info",
              icon: "info",
              badge: "PANDUAN TEKNIS & FAQ HARI-H BOD-5",
              title: "Checklist Perangkat, Koneksi & Aturan Virtual Assessment BOD-5",
              message:
                "• Perangkat: Gunakan Laptop/PC berkamera (usia ≤ 5 tahun) dengan Google Chrome terbaru; HP/tablet tidak disarankan pada asesmen resmi.\n" +
                "• Koneksi Internet: Minimal 2 Mbps download, 1 Mbps upload, ping ≤ 30 ms (uji via fast.com atau speedtest.net/id).\n" +
                "• Proctoring & Kamera: Pastikan 1 wajah terdeteksi jelas (jarak ≤ 2 meter, pencahayaan terang menghadap wajah) dan kerjakan hanya pada 1 tab browser.\n" +
                "• Persiapan: Siapkan ruangan tenang, pulpen, dan kertas coretan (terutama untuk CORE Numerik & Abstrak). Total waktu ±5 jam dalam rentang 08.00–17.00 WIB (boleh jeda antar aktivitas).\n" +
                "• Jika Layar Freeze/Blank: Cukup refresh/reload halaman. JANGAN menghapus cache atau history browser di tengah tes — jawaban terakhir otomatis tersimpan, termasuk saat waktu habis.",
              confirmText: "Saya Mengerti"
            });
          });
        }

        document.querySelectorAll("[data-bod5-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-bod5-act");
            const row = bod5Rows.find((r) => r.key === key);
            if (row && row.unlocked && !row.done) row.onClick();
          });
        });

        const btnReset5 = document.getElementById("btnResetPreProg");
        if (btnReset5 && typeof onResetProgress === "function") {
          btnReset5.addEventListener("click", async () => {
            const ok = await window.SimetaDialog.confirm({
              variant: "danger",
              icon: "refresh",
              badge: "RESET PROGRES BOD-5",
              title: "Ulangi Seluruh 6 Tes BOD-5?",
              message: "Seluruh progres 6 aktivitas Virtual Assessment BOD-5 yang sudah tersimpan akan direset dan Anda akan memulai kembali dari awal.",
              callout: {
                type: "danger",
                text: "Tindakan ini akan menghapus progres tersimpan untuk sesi BOD-5 saat ini."
              },
              cancelText: "Batal",
              confirmText: "↻ Ya, Reset & Mulai Awal"
            });
            if (ok) {
              onResetProgress();
            }
          });
        }
        document.getElementById("btnLobbyHome").addEventListener("click", onBackHome);
        document.getElementById("btnFinishBod5").addEventListener("click", () => {
          if (!allBod5Done) return;
          if (typeof onFinishBod5Report === "function") onFinishBod5Report();
        });
        return;
      }

      // BOD-3 & BOD-4: PRE-ASSESSMENT 2 AKTIVITAS
      const firstActDone = state.preAssessment.personalityDone;
      const capDone = state.preAssessment.capDone;
      const bothPreDone = firstActDone && capDone;

      root.innerHTML = `
        <div class="card">
          <div class="assess-header">
            <div>
              <span class="grade-badge">TEKNIS PELAKSANAAN | DAFTAR AKTIVITAS PRE-ASSESSMENT (5/5)</span>
              <h2 style="font-size:21px;color:var(--primary);">Daftar Aktivitas — ${data.title}</h2>
              <div style="font-size:13px;color:var(--text-muted);">Klik tombol <strong>Belum Dikerjakan</strong> untuk memulai setiap subtest. Progres Anda otomatis tersimpan ke database sehingga aman jika halaman di-refresh.</div>
            </div>
            ${connectionBadgeHtml()}
          </div>

          <div class="feedback-box info" style="margin-top:0;margin-bottom:16px;font-size:13px;">
            ${
              bothPreDone
                ? "<strong>✓ Seluruh aktivitas Pre-Assessment telah berstatus Selesai &amp; Tersimpan!</strong> Anda sekarang dapat melanjutkan ke <strong>Main Assessment</strong>."
                : firstActDone || capDone
                ? "<strong>✓ Progres Pre-Assessment Anda telah tersimpan di database.</strong> Silakan lanjutkan aktivitas yang belum dikerjakan di bawah ini."
                : "Selesaikan kedua aktivitas Pre-Assessment di bawah ini terlebih dahulu. Hasil pengisian Anda akan memetakan kasus yang dihadapi pada Main Assessment."
            }
          </div>

          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Aktivitas</th>
                  <th>Jumlah Pertanyaan</th>
                  <th>Memulai Aktivitas</th>
                  <th>Menyelesaikan Aktivitas</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>${gradeId === "BOD-5" ? "Psychometric Test (Kognitif, Kepribadian, Motivasi)" : "Personality Test"}</strong></td>
                  <td>${gradeId === "BOD-5" ? (state.examMode === "full" ? "10" : "6") : (state.examMode === "full" ? "120 (24 Halaman × 5) • 45 Menit" : "15 (3 Halaman × 5)")}</td>
                  <td>${pf.diveStart}</td>
                  <td>${pf.diveEnd}</td>
                  <td>
                    ${
                      firstActDone
                        ? `<span class="pill pill-green">Selesai ✓</span>`
                        : `<button class="btn btn-outline-dark btn-sm" id="btnStartAct1">Belum Dikerjakan</button>`
                    }
                  </td>
                </tr>
                <tr>
                  <td><strong>Career Achievement Portofolio (CAP)</strong></td>
                  <td>${state.examMode === "full" ? `${(data.cap && data.cap.length) || 8} Pertanyaan (Lengkap)` : `${Math.ceil(((data.cap && data.cap.length) || 8) / 2)} Pertanyaan (Singkat)`}</td>
                  <td>${pf.capStart}</td>
                  <td>${pf.capEnd}</td>
                  <td>
                    ${
                      capDone
                        ? `<span class="pill pill-green">Selesai ✓</span>`
                        : `<button class="btn btn-outline-dark btn-sm" id="btnStartAct2">Belum Dikerjakan</button>`
                    }
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-outline-dark" id="btnLobbyHome">← Kembali ke Beranda</button>
              ${
                firstActDone || capDone
                  ? `<button class="btn btn-outline-dark btn-sm" id="btnResetPreProg" style="color:#dc2626;border-color:#fca5a5;">↻ Ulangi Pre-Assessment</button>`
                  : ""
              }
            </div>
            <button class="btn ${bothPreDone ? "btn-emerald" : "btn-primary"}" id="btnGoMainAssess" ${bothPreDone ? "" : "disabled"}>
              ${gradeId === "BOD-5" ? "Lanjut ke Main Assessment: Case Study + Async Presentation →" : "Lanjut ke Main Assessment: Simulasi Virtual Office →"}
            </button>
          </div>

          ${
            (firstActDone || capDone) && window.SimetaAI && typeof window.SimetaAI.renderContinuitySynthesisHtml === "function"
              ? `
            <div style="margin-top:18px;">
              ${window.SimetaAI.renderContinuitySynthesisHtml({
                personality: state.flowResults && state.flowResults.personality ? state.flowResults.personality : null,
                cap: state.flowResults && typeof state.flowResults.cap === "number" ? state.flowResults.cap : null,
                capTelemetry: state.flowResults && state.flowResults.capTelemetry ? state.flowResults.capTelemetry : null,
                gradeId
              })}
              <div style="display:flex;justify-content:flex-end;margin-top:8px;">
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnViewPreDetailsModal">🔍 Lihat Detail Lengkap Hasil Personality &amp; CAP</button>
              </div>
            </div>
          `
              : ""
          }

          ${
            gradeId !== "BOD-5"
              ? `
          <div class="home-playbook-banner" style="margin-top:18px;">
            <div>
              <div class="home-pb-kicker">PERSIAPAN MAIN ASSESSMENT (SIMETA VIRTUAL OFFICE)</div>
              <div class="home-pb-title">Pelajari Profil Perusahaan Simulasi (4 Kasus × 10 Halaman)</div>
              <div class="home-pb-desc">Anda dapat mempelajari 4 booklet profil &amp; struktur organisasi perusahaan simulasi (AMBOJA, NUSAENERGA, VITALIS MEDIKA, SAMUDRA LOGISTIK) sebelum memulai sesi kerja virtual.</div>
            </div>
            <div class="home-pb-btns">
              <button type="button" class="btn btn-accent btn-sm" id="btnLobbyOpenOverview">📖 Baca Profil Perusahaan (4 Kasus)</button>
            </div>
          </div>
          `
              : ""
          }
        </div>
      `;

      const b1 = document.getElementById("btnStartAct1");
      if (b1) {
        b1.addEventListener("click", () => {
          pf.diveStart = new Date().toLocaleString("id-ID");
          if (typeof onSaveProgress === "function") onSaveProgress();
          onLaunchPersonality();
        });
      }
      const b2 = document.getElementById("btnStartAct2");
      if (b2) {
        b2.addEventListener("click", () => {
          pf.capStart = new Date().toLocaleString("id-ID");
          if (typeof onSaveProgress === "function") onSaveProgress();
          onLaunchCap();
        });
      }
      const btnReset = document.getElementById("btnResetPreProg");
      if (btnReset && typeof onResetProgress === "function") {
        btnReset.addEventListener("click", async () => {
          const ok = await window.SimetaDialog.confirm({
            variant: "danger",
            icon: "refresh",
            badge: "RESET PRE-ASSESSMENT",
            title: "Ulangi Progres Pre-Assessment?",
            message: "Seluruh progres Pre-Assessment (Personality Test & CAP) untuk grade ini akan direset dan Anda akan memulai kembali dari awal.",
            callout: {
              type: "danger",
              text: "Progres Personality Test & CAP yang tersimpan untuk grade ini akan dihapus."
            },
            cancelText: "Batal",
            confirmText: "↻ Ya, Reset & Mulai Awal"
          });
          if (ok) {
            onResetProgress();
          }
        });
      }
      document.getElementById("btnLobbyHome").addEventListener("click", onBackHome);
      document.getElementById("btnGoMainAssess").addEventListener("click", () => {
        if (!bothPreDone) return;
        onLaunchMainAssessment();
      });
      const bLobOv = document.getElementById("btnLobbyOpenOverview");
      if (bLobOv) {
        bLobOv.addEventListener("click", () => {
          if (window.SimetaOverview) window.SimetaOverview.openModal("overview", data.roleLabel || "GM of Earth Manufacturing", "amboja");
        });
      }
      const btnViewPreDetails = document.getElementById("btnViewPreDetailsModal");
      if (btnViewPreDetails && window.SimetaAI) {
        btnViewPreDetails.addEventListener("click", () => {
          const old = document.getElementById("simetaPreDetailOverlay");
          if (old) old.remove();
          const oceanBlock =
            state.flowResults && state.flowResults.personality && typeof window.SimetaAI.renderPersonalityProfileHtml === "function"
              ? window.SimetaAI.renderPersonalityProfileHtml(state.flowResults.personality, gradeId)
              : "";
          const capBlock =
            state.flowResults && Array.isArray(state.flowResults.capTelemetry) && typeof window.SimetaAI.renderCapDetailHtml === "function"
              ? window.SimetaAI.renderCapDetailHtml(state.flowResults.cap, state.flowResults.capTelemetry, gradeId)
              : "";
          const ov = document.createElement("div");
          ov.id = "simetaPreDetailOverlay";
          ov.className = "pb-modal-overlay";
          ov.innerHTML = `
            <div class="pb-modal-dialog" style="max-width:1040px;padding:24px;overflow-y:auto;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <div>
                  <span class="grade-badge">${gradeId} • PRE-ASSESSMENT DOSSIER</span>
                  <h3 style="margin:4px 0 0;color:#002B49;">Rincian Hasil Personality Test (OCEAN) &amp; CAP (STAR)</h3>
                </div>
                <button type="button" class="btn btn-outline-dark btn-sm" id="btnClosePreDetailModal">✕ Tutup</button>
              </div>
              ${oceanBlock || `<div class="memo-box">Personality Test belum diselesaikan.</div>`}
              ${capBlock || `<div class="memo-box">Career Achievement Portfolio (CAP) belum diselesaikan.</div>`}
            </div>
          `;
          document.body.appendChild(ov);
          document.getElementById("btnClosePreDetailModal").addEventListener("click", () => ov.remove());
          ov.addEventListener("click", (e) => {
            if (e.target === ov) ov.remove();
          });
        });
      }
    }

    draw();
  };
})();
