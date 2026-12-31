/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Confession (Draggable Hearts), Reassurance Envelope & 3-Second Hug
 * (js/confession.js)
 * ========================================================================== */

window.ConfessionModule = (function () {
  /* --------------------------------------------------------------------------
   * 1. YOU ARE MINE, AND I AM YOURS (Two Draggable Glowing Hearts)
   * ------------------------------------------------------------------------*/
  function initConfessionHearts() {
    const cfg = window.APP_CONFIG.relationshipMessages.confession;
    const headingEl = document.getElementById("confession-heading");
    const instrEl = document.getElementById("confession-instruction");
    const hintEl = document.getElementById("confession-hint");
    const meLabelEl = document.getElementById("heart-me-label");
    const herLabelEl = document.getElementById("heart-her-label");

    const arena = document.getElementById("hearts-arena");
    const heartMe = document.getElementById("heart-me");
    const heartHer = document.getElementById("heart-her");
    const bridgeHint = document.getElementById("hearts-bridge-hint");
    const mergedHeart = document.getElementById("merged-heart");
    const bringBtn = document.getElementById("confession-bring-btn");

    const messagesWrap = document.getElementById("confession-messages");
    const linesList = document.getElementById("confession-lines-list");
    const finalEl = document.getElementById("confession-final");
    const resetBtn = document.getElementById("confession-reset-btn");

    if (!arena || !heartMe || !heartHer) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (instrEl) instrEl.textContent = cfg.instruction;
    if (hintEl) hintEl.textContent = cfg.tapHint;
    if (meLabelEl) meLabelEl.textContent = cfg.meLabel;
    if (herLabelEl) herLabelEl.textContent = cfg.herLabel;

    let merged = false;
    let revealTimers = [];
    let posMe = { xPct: 22, yPct: 50 };
    let posHer = { xPct: 78, yPct: 50 };

    function applyPositions() {
      heartMe.style.left = `${posMe.xPct}%`;
      heartMe.style.top = `${posMe.yPct}%`;
      heartHer.style.left = `${posHer.xPct}%`;
      heartHer.style.top = `${posHer.yPct}%`;
    }

    function checkMerge() {
      if (merged) return;
      const r1 = heartMe.getBoundingClientRect();
      const r2 = heartHer.getBoundingClientRect();
      const c1x = r1.left + r1.width / 2;
      const c1y = r1.top + r1.height / 2;
      const c2x = r2.left + r2.width / 2;
      const c2y = r2.top + r2.height / 2;
      const dist = Math.hypot(c1x - c2x, c1y - c2y);

      // Magnetic attraction threshold
      if (dist < 105) {
        triggerMerge();
      }
    }

    function triggerMerge() {
      if (merged) return;
      merged = true;
      posMe = { xPct: 50, yPct: 50 };
      posHer = { xPct: 50, yPct: 50 };
      applyPositions();

      window.AppFX.playSFX("heartbeat");
      const rect = arena.getBoundingClientRect();
      window.AppFX.spawnHearts(20, rect.left + rect.width / 2, rect.top + rect.height / 2);

      setTimeout(() => {
        heartMe.hidden = true;
        heartHer.hidden = true;
        if (bridgeHint) bridgeHint.hidden = true;
        if (bringBtn) bringBtn.hidden = true;
        if (mergedHeart) {
          mergedHeart.hidden = false;
          mergedHeart.classList.add("fade-in-up");
        }
        revealConfessionLines();
      }, 280);
    }

    function revealConfessionLines() {
      revealTimers.forEach((id) => clearTimeout(id));
      revealTimers = [];

      if (messagesWrap) messagesWrap.hidden = false;
      if (linesList) linesList.innerHTML = "";
      if (finalEl) {
        finalEl.hidden = true;
        finalEl.textContent = cfg.finalMessage;
      }

      const stepMs = window.AppFX.prefersReducedMotion() ? 40 : 850;
      cfg.lines.forEach((line, idx) => {
        const timer = setTimeout(() => {
          const item = document.createElement("p");
          item.className = "confession-line-item fade-in-up";
          item.textContent = line;
          if (linesList) linesList.appendChild(item);
        }, idx * stepMs);
        revealTimers.push(timer);
      });

      const finalTimer = setTimeout(() => {
        if (finalEl) {
          finalEl.hidden = false;
          finalEl.classList.add("fade-in-up");
        }
      }, cfg.lines.length * stepMs + 250);
      revealTimers.push(finalTimer);
    }

    function resetHearts() {
      revealTimers.forEach((id) => clearTimeout(id));
      revealTimers = [];
      merged = false;
      posMe = { xPct: 22, yPct: 50 };
      posHer = { xPct: 78, yPct: 50 };
      applyPositions();
      heartMe.hidden = false;
      heartHer.hidden = false;
      if (bridgeHint) bridgeHint.hidden = false;
      if (bringBtn) bringBtn.hidden = false;
      if (mergedHeart) mergedHeart.hidden = true;
      if (messagesWrap) messagesWrap.hidden = true;
    }

    function enableDrag(el, posRef) {
      let dragging = false;

      el.addEventListener("pointerdown", (e) => {
        if (merged) return;
        dragging = true;
        if (el.setPointerCapture) {
          try { el.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      el.addEventListener("pointermove", (e) => {
        if (!dragging || merged) return;
        const rect = arena.getBoundingClientRect();
        const xPct = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
        posRef.xPct = xPct;
        posRef.yPct = yPct;
        applyPositions();
        checkMerge();
      });

      const stop = () => { dragging = false; };
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointercancel", stop);

      // Keyboard / accessibility tap nudges toward center
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerMerge();
        }
      });
    }

    enableDrag(heartMe, posMe);
    enableDrag(heartHer, posHer);

    if (bringBtn) bringBtn.addEventListener("click", triggerMerge);
    if (resetBtn) resetBtn.addEventListener("click", resetHearts);

    applyPositions();
  }

  /* --------------------------------------------------------------------------
   * 2. FOR THE DAYS WHEN THINGS DON'T FEEL RIGHT (Reassurance Envelope)
   * ------------------------------------------------------------------------*/
  function initReassurance() {
    const cfg = window.APP_CONFIG.relationshipMessages.reassurance;
    const headingEl = document.getElementById("reassurance-heading");
    const envBtn = document.getElementById("reassurance-envelope-btn");
    const envPrompt = document.getElementById("reassurance-env-prompt");
    const letterCard = document.getElementById("reassurance-letter-card");
    const parasWrap = document.getElementById("reassurance-paragraphs");
    const promiseBtn = document.getElementById("reassurance-promise-btn");

    if (headingEl) headingEl.textContent = cfg.heading;
    if (envPrompt) envPrompt.textContent = cfg.envelopePrompt;
    if (promiseBtn) promiseBtn.textContent = cfg.promiseButtonText;

    if (parasWrap) {
      parasWrap.innerHTML = "";
      cfg.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        parasWrap.appendChild(p);
      });
    }

    if (envBtn && letterCard) {
      envBtn.addEventListener("click", (e) => {
        window.AppFX.playSFX("envelope");
        window.AppFX.spawnHearts(10, e.clientX || null, e.clientY || null);
        letterCard.hidden = false;
        letterCard.classList.add("fade-in-up");
        envBtn.setAttribute("aria-expanded", "true");
      });
    }

    if (promiseBtn) {
      promiseBtn.addEventListener("click", (e) => {
        window.AppFX.playSFX("heartbeat");
        window.AppFX.spawnHearts(18, e.clientX || null, e.clientY || null);
        window.AppFX.showToast(cfg.promiseToast, 4000);
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 3. A HUG FROM ME 🤗 (Press and Hold 3 Seconds)
   * ------------------------------------------------------------------------*/
  function initHugInteraction() {
    const cfg = window.APP_CONFIG.relationshipMessages.hug;
    const headingEl = document.getElementById("hug-heading");
    const instrEl = document.getElementById("hug-instruction");
    const hintEl = document.getElementById("hug-hint");
    const heartBtn = document.getElementById("hug-heart-btn");
    const ringEl = document.getElementById("hug-ring-progress");
    const timerText = document.getElementById("hug-timer-text");
    const resultEl = document.getElementById("hug-result");
    const completedMsgEl = document.getElementById("hug-completed-msg");
    const subMsgEl = document.getElementById("hug-sub-msg");
    const voiceBtn = document.getElementById("hug-voice-play-btn");
    const voiceStatus = document.getElementById("hug-voice-status");

    if (!heartBtn || !ringEl) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (instrEl) instrEl.textContent = cfg.instruction;
    if (hintEl) hintEl.textContent = cfg.desktopHint;
    if (completedMsgEl) completedMsgEl.textContent = cfg.completedMessage;
    if (subMsgEl) subMsgEl.textContent = cfg.subMessage;
    if (voiceBtn) voiceBtn.textContent = cfg.voiceButtonLabel;

    const circumference = 2 * Math.PI * 80; // r = 80
    ringEl.style.strokeDasharray = String(circumference);
    ringEl.style.strokeDashoffset = String(circumference);

    const holdMs = cfg.holdDurationMs || 3000;
    let holdStart = 0;
    let rafId = null;
    let heartbeatTick = 0;
    let completed = false;

    function updateProgress(now) {
      const elapsed = now - holdStart;
      const ratio = Math.min(1, elapsed / holdMs);
      ringEl.style.strokeDashoffset = String(circumference * (1 - ratio));
      const remaining = Math.max(0, ((holdMs - elapsed) / 1000)).toFixed(1);
      if (timerText) timerText.textContent = ratio >= 1 ? "🫂" : `${remaining}s`;

      // Subtle heartbeat & floating particles while holding
      if (Math.floor(elapsed / 850) > heartbeatTick) {
        heartbeatTick = Math.floor(elapsed / 850);
        window.AppFX.playSFX("heartbeat");
        const rect = heartBtn.getBoundingClientRect();
        window.AppFX.spawnHearts(4, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }

      if (ratio >= 1) {
        completeHug();
        return;
      }
      rafId = window.requestAnimationFrame(updateProgress);
    }

    function completeHug() {
      completed = true;
      heartBtn.classList.remove("holding");
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      ringEl.style.strokeDashoffset = "0";
      if (timerText) timerText.textContent = "Hugged 💜";
      window.AppFX.playSFX("bloom");
      const rect = heartBtn.getBoundingClientRect();
      window.AppFX.spawnHearts(22, rect.left + rect.width / 2, rect.top + rect.height / 2);
      if (resultEl) {
        resultEl.hidden = false;
        resultEl.classList.add("fade-in-up");
      }
    }

    function startHold(e) {
      e.preventDefault();
      completed = false;
      heartbeatTick = 0;
      holdStart = performance.now();
      heartBtn.classList.add("holding");
      window.AppFX.playSFX("heartbeat");
      if (rafId) cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    }

    function cancelHold() {
      if (completed) return;
      heartBtn.classList.remove("holding");
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      ringEl.style.strokeDashoffset = String(circumference);
      if (timerText) timerText.textContent = "Hold";
    }

    heartBtn.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" && e.button !== 0) return;

  try {
    heartBtn.setPointerCapture(e.pointerId);
  } catch (err) {}

  startHold(e);
});

heartBtn.addEventListener("pointerup", cancelHold);
heartBtn.addEventListener("pointercancel", cancelHold);
heartBtn.addEventListener("lostpointercapture", cancelHold);;

    // Optional voice recording play button (never autoplays)
    if (voiceBtn) {
      voiceBtn.addEventListener("click", () => {
        if (window.AudioPlayerModule) {
          window.AudioPlayerModule.playInlineVoice(voiceBtn, voiceStatus);
        }
      });
    }
  }

  function init() {
    initConfessionHearts();
    initReassurance();
    initHugInteraction();
  }

  return { init };
})();
