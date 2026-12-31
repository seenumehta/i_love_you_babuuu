/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Secret Password Letter & The Digital Time Capsule (js/time-capsule.js)
 * Unlocks: 31 December 2027, 00:00:00 Asia/Kolkata (+05:30)
 * Supports ?previewCapsule=true Developer Preview Mode without ever modifying
 * the real unlock date or permanently marking the capsule as unlocked.
 * ========================================================================== */

window.TimeCapsuleModule = (function () {
  let countdownInterval = null;
  let typingTimer = null;
  let fireworksRaf = null;
  let capsuleAudio = null;
  let hasAnimatedUnlock = false;

  function isPreviewMode(searchStr = window.location.search) {
    try {
      const params = new URLSearchParams(searchStr);
      return params.get("previewCapsule") === "true";
    } catch (e) {
      return false;
    }
  }

  /**
   * Pure evaluation helper (also testable in Node):
   * Real unlock depends strictly on real configured IST date vs current time.
   */
  function evaluateCapsuleState(unlockDateIST, nowMs = Date.now(), previewFlag = false) {
    const targetMs = Date.parse(unlockDateIST);
    const diffMs = Number.isNaN(targetMs) ? 1 : targetMs - nowMs;
    const isActuallyUnlocked = diffMs <= 0;
    const shouldDisplayUnlocked = isActuallyUnlocked || Boolean(previewFlag);
    return {
      isActuallyUnlocked,
      isPreview: Boolean(previewFlag) && !isActuallyUnlocked,
      shouldDisplayUnlocked,
      diffMs: Math.max(0, diffMs)
    };
  }

  /* --------------------------------------------------------------------------
   * 1. SECRET PASSWORD LETTER (Default: PURPLE)
   * ------------------------------------------------------------------------*/
  function initSecretPasswordLetter() {
    const cfg = window.APP_CONFIG.password;
    const headingEl = document.getElementById("secret-heading");
    const hintEl = document.getElementById("secret-hint");
    const form = document.getElementById("secret-password-form");
    const input = document.getElementById("secret-password-input");
    const errorEl = document.getElementById("secret-error-msg");
    const lockIcon = document.getElementById("secret-lock-icon");
    const envStage = document.getElementById("secret-envelope-stage");
    const bodyEl = document.getElementById("secret-letter-body");
    const sigEl = document.getElementById("secret-letter-sig");

    if (!form || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (hintEl) hintEl.textContent = cfg.hint;

    function renderUnlockedLetter(withFX) {
      form.hidden = true;
      if (envStage) {
        envStage.hidden = false;
        envStage.classList.add("fade-in-up");
      }
      if (bodyEl) {
        bodyEl.innerHTML = "";
        cfg.revealParagraphs.forEach((text) => {
          const p = document.createElement("p");
          p.textContent = text;
          bodyEl.appendChild(p);
        });
      }
      if (sigEl) sigEl.textContent = cfg.signature;

      if (withFX) {
        window.AppFX.playSFX("bloom");
        window.AppFX.spawnHearts(18);
      }
    }

    if (window.AppStorage.load().secretLetterUnlocked) {
      renderUnlockedLetter(false);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const attempt = (input.value || "").trim().toUpperCase();
      const expected = String(cfg.secretWord || "PURPLE").trim().toUpperCase();

      if (attempt === expected) {
        if (errorEl) errorEl.hidden = true;
        if (lockIcon) lockIcon.textContent = "🔓💜";
        window.AppStorage.update((s) => { s.secretLetterUnlocked = true; });
        renderUnlockedLetter(true);
      } else {
        if (errorEl) {
          errorEl.textContent = cfg.wrongPasswordMessage;
          errorEl.hidden = false;
        }
        input.classList.remove("shake-error");
        void input.offsetWidth;
        input.classList.add("shake-error");
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 2. CAPSULE FIREWORKS CANVAS
   * ------------------------------------------------------------------------*/
  function startCapsuleFireworks() {
    const canvas = document.getElementById("capsule-fireworks-canvas");
    if (!canvas || window.AppFX.prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width || 620));
    const h = Math.max(340, Math.floor(rect.height || 460));
    canvas.width = w;
    canvas.height = h;

    const bursts = [];
    const colors = ["#f9a8d4", "#c8a2ff", "#f5d08a", "#ec4899", "#a855f7"];

    function spawnBurst() {
      const cx = w * (0.2 + Math.random() * 0.6);
      const cy = h * (0.15 + Math.random() * 0.38);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 24; i++) {
        const angle = (i / 24) * Math.PI * 2;
        const speed = 1.2 + Math.random() * 2.4;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color
        });
      }
    }

    spawnBurst();
    let frame = 0;

    function tick() {
      ctx.clearRect(0, 0, w, h);
      frame++;
      if (frame % 75 === 0 && frame < 320) spawnBurst();

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.025;
        b.alpha -= 0.016;
        if (b.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = b.color;
        ctx.globalAlpha = b.alpha;
        ctx.arc(b.x, b.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (bursts.length > 0 || frame < 320) {
        fireworksRaf = window.requestAnimationFrame(tick);
      }
    }

    if (fireworksRaf) cancelAnimationFrame(fireworksRaf);
    tick();
  }

  /* --------------------------------------------------------------------------
   * 3. THE DIGITAL TIME CAPSULE (31 December 2027, 00:00:00 IST)
   * ------------------------------------------------------------------------*/
  function renderUnlockedExperience(isPreview) {
    const cfg = window.APP_CONFIG.timeCapsule;
    const audioCfg = window.APP_CONFIG.audio;

    const lockedView = document.getElementById("capsule-locked-view");
    const unlockedView = document.getElementById("capsule-unlocked-view");
    const vessel = document.getElementById("capsule-vessel");
    const lockIcon = document.getElementById("capsule-lock-icon");
    const envIcon = document.getElementById("capsule-env-icon");
    const previewNotice = document.getElementById("capsule-preview-notice");

    const typedEl = document.getElementById("capsule-typed-letter");
    const bottomDateEl = document.getElementById("capsule-bottom-date");
    const sigEl = document.getElementById("capsule-custom-sig");
    const psEl = document.getElementById("capsule-hidden-ps");
    const photoWrap = document.getElementById("capsule-photo-wrap");
    const audioWrap = document.getElementById("capsule-audio-wrap");
    const audioTitle = document.getElementById("capsule-audio-title");
    const audioBtn = document.getElementById("capsule-audio-play-btn");
    const audioStatus = document.getElementById("capsule-audio-status");

    if (previewNotice) previewNotice.hidden = !isPreview;
    if (lockedView) lockedView.hidden = true;
    if (unlockedView) unlockedView.hidden = false;
    if (vessel) vessel.classList.add("unlocked");
    if (lockIcon) lockIcon.textContent = "🔓";
    if (envIcon) envIcon.textContent = "📩✨";

    if (hasAnimatedUnlock) return;
    hasAnimatedUnlock = true;

    window.AppFX.playSFX("firework");
    window.AppFX.spawnHearts(18);
    startCapsuleFireworks();

    // Typing animation for the letter
    if (typingTimer) clearInterval(typingTimer);
    const fullText = cfg.letter || "";

    function revealAfterLetter() {
      if (bottomDateEl) {
        bottomDateEl.textContent = cfg.bottomDateLine;
        bottomDateEl.hidden = false;
      }
      if (sigEl && cfg.customSignature) {
        sigEl.textContent = cfg.customSignature;
        sigEl.hidden = false;
      }
      if (psEl && cfg.additionalHiddenMessage) {
        psEl.textContent = cfg.additionalHiddenMessage;
        psEl.hidden = false;
      }

      // Optional capsule photo
      if (photoWrap && cfg.personalPhoto) {
        photoWrap.innerHTML = "";
        const img = document.createElement("img");
        img.src = cfg.personalPhoto;
        img.alt = cfg.personalPhotoCaption || "Time Capsule Memory";
        img.addEventListener("load", () => { photoWrap.hidden = false; });
        img.addEventListener("error", () => { photoWrap.hidden = true; });
        photoWrap.appendChild(img);
      }

      // Optional second voice recording
      if (audioWrap) {
        audioWrap.hidden = false;
        if (audioTitle) audioTitle.textContent = audioCfg.capsuleAudioTitle;
        if (audioBtn) {
          capsuleAudio = new Audio(cfg.secondVoiceRecording || audioCfg.capsuleAudioFile);
          capsuleAudio.preload = "metadata";
          let missing = false;
          capsuleAudio.addEventListener("error", () => {
            missing = true;
            if (audioStatus) audioStatus.textContent = audioCfg.capsuleMissingMessage;
          });
          audioBtn.onclick = () => {
            if (missing) {
              if (audioStatus) audioStatus.textContent = audioCfg.capsuleMissingMessage;
              return;
            }
            if (capsuleAudio.paused) {
              capsuleAudio.play()
                .then(() => {
                  audioBtn.textContent = "⏸ Pause Capsule Voice";
                  if (audioStatus) audioStatus.textContent = "Playing your 2026 voice message... 💌";
                })
                .catch(() => {
                  missing = true;
                  if (audioStatus) audioStatus.textContent = audioCfg.capsuleMissingMessage;
                });
            } else {
              capsuleAudio.pause();
              audioBtn.textContent = "▶ Play Capsule Voice";
              if (audioStatus) audioStatus.textContent = "Paused";
            }
          };
        }
      }
    }

    if (window.AppFX.prefersReducedMotion()) {
      if (typedEl) typedEl.textContent = fullText;
      revealAfterLetter();
      return;
    }

    if (typedEl) {
      typedEl.textContent = "";
      let idx = 0;
      typingTimer = window.setInterval(() => {
        idx += 4;
        typedEl.textContent = fullText.slice(0, idx);
        if (idx >= fullText.length) {
          clearInterval(typingTimer);
          typingTimer = null;
          revealAfterLetter();
        }
      }, 24);
    }
  }

  function updateCapsuleUI() {
    const cfg = window.APP_CONFIG.timeCapsule;
    const preview = isPreviewMode();
    const state = evaluateCapsuleState(cfg.unlockDateIST, Date.now(), preview);

    if (state.shouldDisplayUnlocked) {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      renderUnlockedExperience(state.isPreview);
      return;
    }

    // Locked state countdown
    const lockedView = document.getElementById("capsule-locked-view");
    const unlockedView = document.getElementById("capsule-unlocked-view");
    const previewNotice = document.getElementById("capsule-preview-notice");

    if (lockedView) lockedView.hidden = false;
    if (unlockedView) unlockedView.hidden = true;
    if (previewNotice) previewNotice.hidden = true;

    const totalSec = Math.floor(state.diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    const dEl = document.getElementById("cap-days");
    const hEl = document.getElementById("cap-hours");
    const mEl = document.getElementById("cap-minutes");
    const sEl = document.getElementById("cap-seconds");

    if (dEl) dEl.textContent = String(days).padStart(3, "0");
    if (hEl) hEl.textContent = String(hours).padStart(2, "0");
    if (mEl) mEl.textContent = String(mins).padStart(2, "0");
    if (sEl) sEl.textContent = String(secs).padStart(2, "0");
  }

  function onPanelOpen() {
    updateCapsuleUI();
  }

  function init() {
    initSecretPasswordLetter();

    const cfg = window.APP_CONFIG.timeCapsule;
    const headingEl = document.getElementById("capsule-heading");
    const subEl = document.getElementById("capsule-sub");
    const calMonth = document.getElementById("capsule-cal-month");
    const calDay = document.getElementById("capsule-cal-day");
    const lockedTitle = document.getElementById("capsule-locked-title");
    const lockedMsg = document.getElementById("capsule-locked-msg");

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.supportingText;
    if (calMonth) calMonth.textContent = cfg.calendarMonthYear;
    if (calDay) calDay.textContent = cfg.calendarDay;
    if (lockedTitle) lockedTitle.textContent = cfg.lockedTitle;
    if (lockedMsg) lockedMsg.textContent = cfg.lockedMessage;

    // Show developer banner if ?previewCapsule=true
    if (isPreviewMode()) {
      const banner = document.getElementById("dev-preview-banner");
      const jumpBtn = document.getElementById("dev-jump-capsule-btn");
      if (banner) banner.hidden = false;
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () => {
          window.AppNavigation.openDoor("door-4", "panel-time-capsule");
        });
      }
    }

    updateCapsuleUI();
    countdownInterval = window.setInterval(updateCapsuleUI, 1000);
  }

  return {
    init,
    onPanelOpen,
    isPreviewMode,
    evaluateCapsuleState
  };
})();
