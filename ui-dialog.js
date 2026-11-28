// ============================================================================
// SIMETA — Custom Modern Modal & Dialog System (replaces native alert/confirm/prompt)
// ============================================================================
(function () {
  const ICONS = {
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderChecklist(items) {
    if (!Array.isArray(items) || items.length === 0) return "";
    return `
      <div class="simeta-modal-checklist">
        ${items
          .map((it) => {
            const st = it.status === "done" ? "done" : it.status === "warn" ? "warn" : "pending";
            const statusIcon = st === "done" ? "✓" : st === "warn" ? "!" : "✕";
            return `
              <div class="simeta-checklist-item status-${st}">
                <div class="simeta-checklist-top">
                  <span class="simeta-checklist-label">${esc(it.label)}</span>
                  <span class="simeta-checklist-dot">${statusIcon}</span>
                </div>
                <div class="simeta-checklist-detail">${esc(it.detail)}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function openModal(config) {
    return new Promise((resolve) => {
      const {
        mode = "alert", // "alert" | "confirm" | "prompt"
        variant = "primary", // "primary" | "emerald" | "accent" | "warning" | "danger"
        icon = "info",
        badge = "",
        title = "Informasi",
        message = "",
        checklist = null,
        callout = null, // { type: "success"|"warning"|"info"|"danger", text: string }
        confirmText = mode === "alert" ? "Mengerti" : "Ya, Lanjutkan",
        cancelText = "Batal",
        placeholder = "",
        inputType = "text",
        minLength = 0,
        minLengthMsg = ""
      } = config;

      // Prevent stacking duplicate modals
      const existing = document.querySelector(".simeta-modal-backdrop");
      if (existing) existing.remove();

      const backdrop = document.createElement("div");
      backdrop.className = "simeta-modal-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");

      const confirmBtnClass =
        variant === "danger"
          ? "simeta-btn-danger"
          : variant === "emerald"
          ? "simeta-btn-emerald"
          : variant === "accent"
          ? "simeta-btn-accent"
          : variant === "warning"
          ? "simeta-btn-warning"
          : "simeta-btn-primary";

      const paragraphs = String(message || "")
        .split(/\n\n+/)
        .filter(Boolean)
        .map((p) => `<p>${esc(p).replace(/\n/g, "<br/>")}</p>`)
        .join("");

      const calloutHtml =
        callout && callout.text
          ? `<div class="simeta-modal-callout callout-${esc(callout.type || "info")}">${esc(callout.text)}</div>`
          : "";

      const promptHtml =
        mode === "prompt"
          ? `
            <div class="simeta-modal-input-wrap">
              <div class="simeta-input-row">
                <input
                  type="${esc(inputType)}"
                  id="simetaPromptInput"
                  class="simeta-modal-input"
                  placeholder="${esc(placeholder)}"
                  autocomplete="new-password"
                />
                ${
                  inputType === "password"
                    ? `<button type="button" class="simeta-toggle-pw" id="simetaTogglePw" title="Tampilkan / Sembunyikan">👁️</button>`
                    : ""
                }
              </div>
              <div class="simeta-modal-error" id="simetaPromptErr"></div>
            </div>
          `
          : "";

      backdrop.innerHTML = `
        <div class="simeta-modal variant-${esc(variant)}">
          <div class="simeta-modal-accent-bar"></div>
          <button type="button" class="simeta-modal-close" id="simetaCloseX" aria-label="Tutup">&times;</button>
          <div class="simeta-modal-body">
            <div class="simeta-modal-icon-wrap">
              <div class="simeta-modal-icon">${ICONS[icon] || ICONS.info}</div>
            </div>
            ${badge ? `<div class="simeta-modal-badge">${esc(badge)}</div>` : ""}
            <h3 class="simeta-modal-title">${esc(title)}</h3>
            ${paragraphs ? `<div class="simeta-modal-message">${paragraphs}</div>` : ""}
            ${renderChecklist(checklist)}
            ${calloutHtml}
            ${promptHtml}
          </div>
          <div class="simeta-modal-actions ${mode === "alert" ? "single" : ""}">
            ${
              mode !== "alert"
                ? `<button type="button" class="simeta-btn simeta-btn-cancel" id="simetaBtnCancel">${esc(cancelText)}</button>`
                : ""
            }
            <button type="button" class="simeta-btn ${confirmBtnClass}" id="simetaBtnConfirm">${esc(confirmText)}</button>
          </div>
        </div>
      `;

      document.body.appendChild(backdrop);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
      });

      const btnConfirm = backdrop.querySelector("#simetaBtnConfirm");
      const btnCancel = backdrop.querySelector("#simetaBtnCancel");
      const btnCloseX = backdrop.querySelector("#simetaCloseX");
      const promptInput = backdrop.querySelector("#simetaPromptInput");
      const promptErr = backdrop.querySelector("#simetaPromptErr");
      const togglePw = backdrop.querySelector("#simetaTogglePw");

      if (togglePw && promptInput) {
        togglePw.addEventListener("click", () => {
          const isPw = promptInput.type === "password";
          promptInput.type = isPw ? "text" : "password";
          togglePw.textContent = isPw ? "🙈" : "👁️";
          promptInput.focus();
        });
      }

      let closed = false;
      function closeWith(val) {
        if (closed) return;
        closed = true;
        document.removeEventListener("keydown", onKey);
        backdrop.classList.remove("is-open");
        backdrop.classList.add("is-closing");
        setTimeout(() => {
          backdrop.remove();
          document.body.style.overflow = prevOverflow;
          resolve(val);
        }, 180);
      }

      function handleConfirm() {
        if (mode === "prompt") {
          const val = (promptInput ? promptInput.value : "").trim();
          if (minLength > 0 && val.length < minLength) {
            if (promptErr) {
              promptErr.textContent = minLengthMsg || `Minimal ${minLength} karakter.`;
              promptErr.classList.add("show");
            }
            if (promptInput) promptInput.focus();
            return;
          }
          closeWith(val);
        } else if (mode === "confirm") {
          closeWith(true);
        } else {
          closeWith(undefined);
        }
      }

      function handleCancel() {
        if (mode === "prompt") closeWith(null);
        else if (mode === "confirm") closeWith(false);
        else closeWith(undefined);
      }

      function onKey(e) {
        if (e.key === "Escape") {
          e.preventDefault();
          handleCancel();
        } else if (e.key === "Enter" && (mode === "alert" || mode === "prompt")) {
          e.preventDefault();
          handleConfirm();
        }
      }

      document.addEventListener("keydown", onKey);
      btnConfirm.addEventListener("click", handleConfirm);
      if (btnCancel) btnCancel.addEventListener("click", handleCancel);
      if (btnCloseX) btnCloseX.addEventListener("click", handleCancel);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) handleCancel();
      });

      setTimeout(() => {
        if (promptInput) promptInput.focus();
        else btnConfirm.focus();
      }, 40);
    });
  }

  window.SimetaDialog = {
    alert(opts) {
      if (typeof opts === "string") {
        return openModal({ mode: "alert", title: "Perhatian", message: opts, variant: "warning", icon: "warning" });
      }
      return openModal({ mode: "alert", ...opts });
    },
    confirm(opts) {
      if (typeof opts === "string") {
        return openModal({ mode: "confirm", title: "Konfirmasi", message: opts, variant: "primary", icon: "info" });
      }
      return openModal({ mode: "confirm", ...opts });
    },
    prompt(opts) {
      if (typeof opts === "string") {
        return openModal({ mode: "prompt", title: "Masukkan Data", message: opts, variant: "primary", icon: "edit" });
      }
      return openModal({ mode: "prompt", ...opts });
    }
  };
})();
