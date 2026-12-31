/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * The Flower That Blooms For You 🌷 (js/flower.js)
 * Interactive seed -> stem -> leaves -> petals bloom with glowing particles.
 * ========================================================================== */

window.FlowerModule = (function () {
  let hasBloomed = false;
  let particleRaf = null;

  function startGardenFireflies(canvas) {
    if (!canvas || window.AppFX.prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width || 480));
    const h = Math.max(360, Math.floor(rect.height || 440));
    canvas.width = w;
    canvas.height = h;

    const sparks = Array.from({ length: 28 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: h * 0.5 + (Math.random() - 0.5) * 140,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(Math.random() * 0.65 + 0.15),
      r: Math.random() * 2.5 + 1,
      alpha: Math.random() * 0.8 + 0.2,
      color: Math.random() > 0.5 ? "#f9a8d4" : "#f5d08a"
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < 10) {
          s.y = h * 0.78;
          s.x = w * 0.5 + (Math.random() - 0.5) * 130;
        }
        ctx.beginPath();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      particleRaf = window.requestAnimationFrame(tick);
    }

    if (particleRaf) cancelAnimationFrame(particleRaf);
    tick();
  }

  function init() {
    const cfg = window.APP_CONFIG.flower;
    const openingEl = document.getElementById("flower-opening-msg");
    const seedPromptEl = document.getElementById("flower-seed-prompt");
    const seedBtn = document.getElementById("flower-seed-btn");
    const svg = document.getElementById("blooming-flower-svg");
    const particlesCanvas = document.getElementById("flower-particles-canvas");

    const msgBox = document.getElementById("flower-message-box");
    const finalMsgEl = document.getElementById("flower-final-msg");
    const taglineEl = document.getElementById("flower-tagline");
    const acceptBtn = document.getElementById("accept-flower-btn");
    const sigEl = document.getElementById("flower-signature");

    if (openingEl) openingEl.textContent = cfg.openingMessage;
    if (seedPromptEl) seedPromptEl.textContent = cfg.seedPrompt;
    if (finalMsgEl) finalMsgEl.textContent = cfg.finalMessage;
    if (taglineEl) taglineEl.textContent = cfg.tagline;
    if (acceptBtn) acceptBtn.textContent = cfg.acceptButtonText;
    if (sigEl) sigEl.textContent = cfg.acceptedSignature;

    if (seedBtn && svg) {
      seedBtn.addEventListener("click", (e) => {
        if (hasBloomed) return;
        hasBloomed = true;
        window.AppFX.playSFX("bloom");
        window.AppFX.spawnHearts(14, e.clientX || null, e.clientY || null);
        svg.classList.add("flower-blooming");
        seedBtn.hidden = true;
        startGardenFireflies(particlesCanvas);

        const revealDelay = window.AppFX.prefersReducedMotion() ? 50 : 2800;
        setTimeout(() => {
          if (msgBox) {
            msgBox.hidden = false;
            msgBox.classList.add("fade-in-up");
          }
        }, revealDelay);
      });
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", (e) => {
        window.AppFX.playSFX("bloom");
        window.AppFX.spawnPetals(24);
        window.AppFX.spawnHearts(16, e.clientX || null, e.clientY || null);
        if (sigEl) {
          sigEl.hidden = false;
          sigEl.classList.add("fade-in-up");
        }
        acceptBtn.textContent = "Flower Accepted 🌷💜";
      });
    }
  }

  return { init };
})();
