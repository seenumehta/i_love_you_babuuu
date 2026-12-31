/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * The Last Door: Choose Us Again 💍 & The Grand New Year Finale 🎆 (js/finale.js)
 * ========================================================================== */

window.FinaleModule = (function () {
  let fireworksRaf = null;
  let countdownTimers = [];
  let fireworksRunning = false;

  /* --------------------------------------------------------------------------
   * 1. THE LAST DOOR: CHOOSE US AGAIN 💍
   * ------------------------------------------------------------------------*/
  function initLastDoor() {
    const cfg = window.APP_CONFIG.lastDoor;
    const headingEl = document.getElementById("last-door-heading");
    const doorBtn = document.getElementById("mysterious-door-btn");
    const promptEl = document.getElementById("last-door-prompt");
    const qBox = document.getElementById("last-door-question-box");
    const qEl = document.getElementById("last-door-question");
    const optsEl = document.getElementById("last-door-options");
    const revealEl = document.getElementById("last-door-reveal");
    const reactionEl = document.getElementById("last-door-reaction");
    const finalMsgEl = document.getElementById("last-door-final-msg");
    const enterBtn = document.getElementById("enter-finale-btn");

    if (!doorBtn || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (promptEl) promptEl.textContent = cfg.doorPrompt;
    if (qEl) qEl.textContent = cfg.question;
    if (finalMsgEl) finalMsgEl.textContent = cfg.revealMessage;
    if (enterBtn) enterBtn.textContent = cfg.finaleButtonText;

    doorBtn.addEventListener("click", (e) => {
      window.AppFX.playSFX("door");
      window.AppFX.spawnHearts(14, e.clientX || null, e.clientY || null);
      doorBtn.hidden = true;
      doorBtn.setAttribute("aria-expanded", "true");
      if (qBox) {
        qBox.hidden = false;
        qBox.classList.add("fade-in-up");
      }
    });

    if (optsEl) {
      optsEl.innerHTML = "";
      cfg.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-secondary";
        btn.textContent = opt.label;
        btn.addEventListener("click", (e) => {
          if (opt.effect === "hearts") {
            window.AppFX.playSFX("bloom");
            window.AppFX.spawnHearts(24, e.clientX || null, e.clientY || null);
          } else if (opt.effect === "sparkles") {
            window.AppFX.playSFX("scratch");
            window.AppFX.spawnPetals(20);
          } else {
            window.AppFX.playSFX("heartbeat");
            window.AppFX.spawnHearts(20, window.innerWidth / 2, window.innerHeight / 2);
          }

          if (qBox) qBox.hidden = true;
          if (reactionEl) reactionEl.textContent = opt.reaction;
          if (revealEl) {
            revealEl.hidden = false;
            revealEl.classList.add("fade-in-up");
          }
        });
        optsEl.appendChild(btn);
      });
    }

    if (enterBtn) {
      enterBtn.addEventListener("click", () => {
        window.AppFX.playSFX("firework");
        window.AppNavigation.showView("view-finale", "Happy New Year 2027 🎆");
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 2. FULL-SCREEN FIREWORKS CANVAS (Pink, Violet, Lavender, Gold)
   * ------------------------------------------------------------------------*/
  function startFireworks() {
    const canvas = document.getElementById("finale-fireworks-canvas");
    if (!canvas || window.AppFX.prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    fireworksRunning = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const sparks = [];
    const colors = ["#ec4899", "#d946ef", "#c8a2ff", "#f9a8d4", "#f5d08a", "#a855f7"];
    const isMobile = width < 680;
    const burstSize = isMobile ? 28 : 44;

    function launchBurst(x, y, heartShaped = false) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < burstSize; i++) {
        const t = (i / burstSize) * Math.PI * 2;
        let vx, vy;
        if (heartShaped) {
          vx = (16 * Math.pow(Math.sin(t), 3)) * 0.22;
          vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.22;
        } else {
          const speed = 1.6 + Math.random() * 3.8;
          vx = Math.cos(t) * speed;
          vy = Math.sin(t) * speed;
        }
        sparks.push({ x, y, vx, vy, alpha: 1, r: Math.random() * 2.2 + 1.1, color });
      }
    }

    // Immediate opening heart firework
    launchBurst(width * 0.5, height * 0.34, true);
    let tickCount = 0;

    function loop() {
      if (!fireworksRunning) return;
      ctx.fillStyle = "rgba(9, 4, 20, 0.18)";
      ctx.fillRect(0, 0, width, height);

      tickCount++;
      if (tickCount % 48 === 0) {
        launchBurst(
          width * (0.18 + Math.random() * 0.64),
          height * (0.15 + Math.random() * 0.42),
          tickCount % 144 === 0
        );
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.032;
        s.vx *= 0.985;
        s.alpha -= 0.013;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      fireworksRaf = window.requestAnimationFrame(loop);
    }

    if (fireworksRaf) cancelAnimationFrame(fireworksRaf);
    loop();
  }

  function stopFireworks() {
    fireworksRunning = false;
    countdownTimers.forEach((id) => clearTimeout(id));
    countdownTimers = [];
    if (fireworksRaf) {
      cancelAnimationFrame(fireworksRaf);
      fireworksRaf = null;
    }
  }

  /* --------------------------------------------------------------------------
   * 3. START / REPLAY GRAND NEW YEAR FINALE (Preserves saved progress)
   * ------------------------------------------------------------------------*/
  function startFinale() {
    stopFireworks();

    const cfg = window.APP_CONFIG.finale;
    const closingParas = window.APP_CONFIG.relationshipMessages.closingNote || [];

    const cdStage = document.getElementById("finale-countdown-stage");
    const cdNum = document.getElementById("finale-countdown-number");
    const revealStage = document.getElementById("finale-reveal-stage");
    const headingEl = document.getElementById("finale-heading");
    const yearEl = document.getElementById("finale-year");
    const l1 = document.getElementById("finale-line-1");
    const l2 = document.getElementById("finale-line-2");
    const foreverEl = document.getElementById("finale-forever");
    const letterEl = document.getElementById("finale-personal-letter");
    const replayBtn = document.getElementById("replay-finale-btn");

    if (headingEl) headingEl.textContent = cfg.mainHeading;
    if (yearEl) yearEl.textContent = cfg.yearDisplay;
    if (l1) l1.textContent = cfg.line1;
    if (l2) l2.textContent = cfg.line2;
    if (foreverEl) foreverEl.textContent = cfg.finalLine;
    if (replayBtn) replayBtn.textContent = cfg.replayButtonText;

    if (letterEl) {
      letterEl.innerHTML = "";
      closingParas.forEach((pText) => {
        const p = document.createElement("p");
        p.textContent = pText;
        letterEl.appendChild(p);
      });
    }

    if (window.AppFX.prefersReducedMotion()) {
      if (cdStage) cdStage.hidden = true;
      if (revealStage) revealStage.hidden = false;
      return;
    }

    if (cdStage) cdStage.hidden = false;
    if (revealStage) revealStage.hidden = true;

    const steps = ["3", "2", "1"];
    steps.forEach((num, idx) => {
      const t = setTimeout(() => {
        if (cdNum) {
          cdNum.textContent = num;
          cdNum.classList.remove("countdown-pop");
          void cdNum.offsetWidth;
          cdNum.classList.add("countdown-pop");
        }
        window.AppFX.playSFX("heartbeat");
      }, idx * 900);
      countdownTimers.push(t);
    });

    const finalTimer = setTimeout(() => {
      if (cdStage) cdStage.hidden = true;
      if (revealStage) {
        revealStage.hidden = false;
        revealStage.classList.add("fade-in-up");
      }
      window.AppFX.playSFX("firework");
      window.AppFX.spawnHearts(26);
      window.AppFX.spawnPetals(20);
      startFireworks();
    }, 2750);
    countdownTimers.push(finalTimer);
  }

  function init() {
    initLastDoor();
    const replayBtn = document.getElementById("replay-finale-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        // Safely restarts finale animation without modifying localStorage progress
        startFinale();
      });
    }
  }

  return {
    init,
    startFinale,
    stopFireworks
  };
})();
