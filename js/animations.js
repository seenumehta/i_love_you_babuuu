/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Galaxy Canvas, Particle FX, Toast & Subtle Web Audio SFX (js/animations.js)
 * ========================================================================== */

window.AppFX = (function () {
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  /* --------------------------------------------------------------------------
   * SUBTLE WEB AUDIO SOUND EFFECTS (Zero external files required, never autoplays)
   * ------------------------------------------------------------------------*/
  let audioCtx = null;

  function isMuted() {
    return Boolean(window.AppStorage.load().preferences.sfxMuted);
  }

  function ensureAudioCtx() {
    if (isMuted()) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay = 0) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch (e) {
      // Ignore audio errors on restricted devices
    }
  }

  function playSFX(name) {
    if (isMuted()) return;
    switch (name) {
      case "door":
        playTone(392, 0.35, "sine", 0.06, 0);
        playTone(523.25, 0.45, "triangle", 0.05, 0.08);
        playTone(659.25, 0.55, "sine", 0.04, 0.16);
        break;
      case "envelope":
        playTone(587.33, 0.22, "sine", 0.045, 0);
        playTone(880, 0.32, "sine", 0.035, 0.07);
        break;
      case "heartbeat":
        playTone(95, 0.16, "sine", 0.09, 0);
        playTone(82, 0.2, "sine", 0.07, 0.22);
        break;
      case "bloom":
        [392, 493.88, 587.33, 783.99, 987.77].forEach((f, idx) => {
          playTone(f, 0.5, "sine", 0.04, idx * 0.12);
        });
        break;
      case "scratch":
        playTone(740, 0.25, "triangle", 0.05, 0);
        playTone(987.77, 0.35, "sine", 0.045, 0.09);
        playTone(1174.66, 0.4, "sine", 0.035, 0.18);
        break;
      case "firework":
        playTone(220, 0.22, "triangle", 0.05, 0);
        playTone(523.25, 0.38, "sine", 0.04, 0.09);
        playTone(1046.5, 0.45, "sine", 0.03, 0.16);
        break;
      default:
        playTone(523.25, 0.18, "sine", 0.035, 0);
    }
  }

  /* --------------------------------------------------------------------------
   * FLOATING HEARTS, SPARKLES & FALLING PETALS
   * ------------------------------------------------------------------------*/
  function spawnHearts(count = 14, originX = null, originY = null) {
    if (prefersReducedMotion()) return;
    const layer = document.getElementById("global-fx-layer");
    if (!layer) return;
    const glyphs = ["💜", "💗", "✨", "🫶", "💖"];
    const actualCount = window.innerWidth < 680 ? Math.min(count, 10) : count;

    for (let i = 0; i < actualCount; i++) {
      const el = document.createElement("span");
      el.className = "fx-heart";
      el.textContent = glyphs[i % glyphs.length];
      const x = originX !== null ? originX + (Math.random() - 0.5) * 90 : Math.random() * window.innerWidth;
      const y = originY !== null ? originY + (Math.random() - 0.5) * 50 : window.innerHeight * (0.45 + Math.random() * 0.4);
      el.style.left = `${Math.max(12, Math.min(window.innerWidth - 24, x))}px`;
      el.style.top = `${Math.max(40, Math.min(window.innerHeight - 24, y))}px`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 110}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 50}deg`);
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 2100);
    }
  }

  function spawnPetals(count = 20) {
    if (prefersReducedMotion()) return;
    const layer = document.getElementById("global-fx-layer");
    if (!layer) return;
    const petals = ["🌸", "🌷", "🪻", "✨", "💜"];
    const actualCount = window.innerWidth < 680 ? Math.min(count, 14) : count;

    for (let i = 0; i < actualCount; i++) {
      const el = document.createElement("span");
      el.className = "fx-petal";
      el.textContent = petals[i % petals.length];
      el.style.left = `${Math.random() * 100}vw`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 140}px`);
      el.style.setProperty("--rot", `${120 + Math.random() * 240}deg`);
      el.style.animationDelay = `${Math.random() * 1.4}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 5800);
    }
  }

  /* --------------------------------------------------------------------------
   * TOAST NOTIFICATION
   * ------------------------------------------------------------------------*/
  let toastTimer = null;
  function showToast(message, durationMs = 3400) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.remove("fade-in-up");
    void toast.offsetWidth;
    toast.classList.add("fade-in-up");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, durationMs);
  }

  /* --------------------------------------------------------------------------
   * GSAP SAFE ENTRANCE HELPER (graceful fallback if CDN fails)
   * ------------------------------------------------------------------------*/
  function animateViewIn(element) {
    if (!element || prefersReducedMotion()) return;
    if (window.gsap) {
      window.gsap.fromTo(
        element,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform" }
      );
    } else {
      element.classList.remove("fade-in-up");
      void element.offsetWidth;
      element.classList.add("fade-in-up");
    }
  }

  /* --------------------------------------------------------------------------
   * GLOBAL AMBIENT GALAXY CANVAS (Stars + Tiny Floating Hearts)
   * ------------------------------------------------------------------------*/
  function initGalaxyBackground() {
    const canvas = document.getElementById("galaxy-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let hearts = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 680;
      const starCount = isMobile ? 65 : 130;
      const heartCount = isMobile ? 7 : 14;

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        twinkle: Math.random() * 0.02 + 0.005,
        vy: -(Math.random() * 0.14 + 0.03),
        color: Math.random() > 0.75 ? "#f9a8d4" : Math.random() > 0.45 ? "#c8a2ff" : "#ffffff"
      }));

      hearts = Array.from({ length: heartCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 5 + 4,
        vy: -(Math.random() * 0.28 + 0.12),
        vx: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.28 + 0.12
      }));
    }

    function drawMiniHeart(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(249, 168, 212, ${alpha})`;
      ctx.beginPath();
      const s = size * 0.5;
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.9, -s * 1.5, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.9, -s * 1.5, s * 1.4, -s * 0.2, 0, s);
      ctx.fill();
      ctx.restore();
    }

    function render(staticOnly) {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!staticOnly) {
          s.y += s.vy;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
          s.alpha += s.twinkle;
          if (s.alpha > 0.95 || s.alpha < 0.2) s.twinkle *= -1;
        }
        ctx.beginPath();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, s.alpha));
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      for (const h of hearts) {
        if (!staticOnly) {
          h.y += h.vy;
          h.x += h.vx;
          if (h.y < -15) {
            h.y = height + 15;
            h.x = Math.random() * width;
          }
        }
        drawMiniHeart(h.x, h.y, h.size, h.alpha);
      }

      if (!staticOnly && !prefersReducedMotion()) {
        window.requestAnimationFrame(() => render(false));
      }
    }

    resize();
    window.addEventListener("resize", resize);
    render(prefersReducedMotion());
  }

  return {
    prefersReducedMotion,
    playSFX,
    spawnHearts,
    spawnPetals,
    showToast,
    animateViewIn,
    initGalaxyBackground
  };
})();
