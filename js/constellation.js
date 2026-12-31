/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Our Little Universe: Moving Names to a Heart & Blooming Flower
 * (js/constellation.js)
 * Real Canvas API particle & name choreography with touch/mouse interaction.
 * ========================================================================== */

window.ConstellationModule = (function () {
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let rafId = null;
  let isActive = false;

  // Stages: 0 = orbiting names, 1 = forming heart, 2 = blooming flower constellation
  let stage = 0;
  let stageStartTime = 0;
  let autoTimers = [];

  let particles = [];
  let nameNodes = [];
  let pointer = { x: -9999, y: -9999, active: false };

  const palette = ["#f9a8d4", "#c8a2ff", "#a78bfa", "#f472b6", "#f5d08a", "#e9d5ff"];

  function heartPoint(t, scale, cx, cy) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x: cx + x * scale, y: cy + y * scale };
  }

  function flowerPoint(t, scale, cx, cy) {
    const r = Math.cos(5 * t) * 14 + 5;
    const x = r * Math.cos(t);
    const y = r * Math.sin(t);
    return { x: cx + x * scale, y: cy + y * scale };
  }

  function buildScene() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, Math.floor(rect.width || window.innerWidth));
    height = Math.max(400, Math.floor(rect.height || 520));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height * 0.44;
    const scale = Math.min(width, height) / 46;
    const isMobile = width < 680;
    const particleCount = isMobile ? 110 : 190;

    particles = Array.from({ length: particleCount }, (_, i) => {
      const t = (i / particleCount) * Math.PI * 2;
      const hp = heartPoint(t, scale, cx, cy);
      const fp = flowerPoint(t, scale * 0.92, cx, cy);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        heartX: hp.x + (Math.random() - 0.5) * 6,
        heartY: hp.y + (Math.random() - 0.5) * 6,
        flowerX: fp.x + (Math.random() - 0.5) * 5,
        flowerY: fp.y + (Math.random() - 0.5) * 5,
        r: Math.random() * 2.2 + 1.1,
        color: palette[i % palette.length],
        phase: Math.random() * Math.PI * 2
      };
    });

    const names = (window.APP_CONFIG.constellationNames && window.APP_CONFIG.constellationNames.names) || [
      "NEHA", "MY LOVE", "BABUU", "MY PURPLE", "JAANU", "MY FAVOURITE PERSON"
    ];

    nameNodes = names.map((text, idx) => {
      const angle = (idx / names.length) * Math.PI * 2;
      const orbitRx = Math.min(width * 0.34, 210);
      const orbitRy = Math.min(height * 0.24, 130);
      // Inside-heart arranged positions
      const innerY = cy - 44 + idx * 18;
      return {
        text,
        appearDelay: idx * 650,
        angle,
        speed: 0.0045 + (idx % 3) * 0.0014,
        orbitRx,
        orbitRy,
        x: cx + Math.cos(angle) * orbitRx,
        y: cy + Math.sin(angle) * orbitRy,
        targetHeartX: cx + (idx % 2 === 0 ? -1 : 1) * (idx === 0 ? 0 : 18),
        targetHeartY: innerY,
        color: palette[idx % palette.length],
        alpha: 0
      };
    });
  }

  function clearAutoTimers() {
    autoTimers.forEach((id) => clearTimeout(id));
    autoTimers = [];
  }

  function setStage(newStage) {
    stage = newStage;
    stageStartTime = performance.now();

    const cfg = window.APP_CONFIG.constellationNames;
    const stageLabel = document.getElementById("constellation-stage-label");
    const centralEl = document.getElementById("constellation-central-text");
    const supportEl = document.getElementById("constellation-supporting-text");
    const finalEl = document.getElementById("constellation-final-text");
    const nextBtn = document.getElementById("constellation-next-stage-btn");

    if (stage === 0) {
      if (stageLabel) stageLabel.textContent = "✨ Stage 1: Glowing names drifting through our galaxy";
      if (centralEl) centralEl.hidden = true;
      if (supportEl) supportEl.hidden = true;
      if (finalEl) finalEl.hidden = true;
      if (nextBtn) nextBtn.textContent = "Form Heart 💜";
    } else if (stage === 1) {
      if (stageLabel) stageLabel.textContent = "💜 Stage 2: Every name drawn to one glowing heart";
      if (centralEl) {
        centralEl.textContent = cfg.centralText;
        centralEl.hidden = false;
      }
      if (supportEl) {
        supportEl.textContent = cfg.supportingText;
        supportEl.hidden = false;
      }
      if (finalEl) finalEl.hidden = true;
      if (nextBtn) nextBtn.textContent = "Bloom Into Flower 🌸";
      window.AppFX.playSFX("heartbeat");
    } else {
      if (stageLabel) stageLabel.textContent = "🌸 Stage 3: Blooming constellation for my purple";
      if (centralEl) {
        centralEl.textContent = cfg.centralText;
        centralEl.hidden = false;
      }
      if (supportEl) {
        supportEl.textContent = cfg.supportingText;
        supportEl.hidden = false;
      }
      if (finalEl) {
        finalEl.textContent = cfg.finalTransitionText;
        finalEl.hidden = false;
      }
      if (nextBtn) nextBtn.textContent = "Drift Again 🌌";
      window.AppFX.playSFX("bloom");
    }
  }

  function startSequence() {
    clearAutoTimers();
    setStage(0);
    if (!window.AppFX.prefersReducedMotion()) {
      autoTimers.push(setTimeout(() => { if (isActive && stage === 0) setStage(1); }, 6500));
      autoTimers.push(setTimeout(() => { if (isActive && stage === 1) setStage(2); }, 13500));
    }
  }

  function drawFrame(now) {
    if (!isActive || !ctx) return;

    ctx.fillStyle = "rgba(8, 3, 20, 0.28)";
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height * 0.44;
    const pulse = stage >= 1 ? 1 + Math.sin(now * 0.004) * 0.035 : 1;

    // Update & draw cosmic constellation particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (stage === 0) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      } else {
        const tx = stage === 1
          ? cx + (p.heartX - cx) * pulse
          : cx + (p.flowerX - cx) * pulse;
        const ty = stage === 1
          ? cy + (p.heartY - cy) * pulse
          : cy + (p.flowerY - cy) * pulse;
        p.x += (tx - p.x) * 0.055;
        p.y += (ty - p.y) * 0.055;
      }

      // Pointer repulsion interaction
      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 85 && dist > 0.1) {
          const force = (85 - dist) / 85;
          p.x += (dx / dist) * force * 6;
          p.y += (dy / dist) * force * 6;
        }
      }

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw subtle constellation lines in stages 1 & 2
    if (stage >= 1) {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = stage === 1 ? "rgba(249, 168, 212, 0.22)" : "rgba(200, 162, 255, 0.24)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 2) {
        const p = particles[i];
        const next = particles[(i + 2) % particles.length];
        if (Math.hypot(p.x - next.x, p.y - next.y) < 55) {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(next.x, next.y);
        }
      }
      ctx.stroke();
    }

    // Update & draw glowing names
    const elapsed = now - stageStartTime;
    const isMobile = width < 680;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    nameNodes.forEach((node, idx) => {
      if (stage === 0) {
        if (elapsed >= node.appearDelay) {
          node.alpha = Math.min(1, node.alpha + 0.025);
        }
        node.angle += node.speed;
        const targetX = cx + Math.cos(node.angle) * node.orbitRx;
        const targetY = cy + Math.sin(node.angle * 1.2) * node.orbitRy;
        node.x += (targetX - node.x) * 0.08;
        node.y += (targetY - node.y) * 0.08;
      } else if (stage === 1) {
        node.alpha = Math.min(1, node.alpha + 0.04);
        node.x += (node.targetHeartX - node.x) * 0.06;
        node.y += (node.targetHeartY - node.y) * 0.06;
      } else {
        // Soft orbit around blooming flower
        node.alpha = Math.min(0.92, node.alpha + 0.03);
        node.angle += node.speed * 0.65;
        const r = Math.min(width, height) * 0.26;
        const tx = cx + Math.cos(node.angle + idx) * r;
        const ty = cy + Math.sin(node.angle + idx) * (r * 0.72);
        node.x += (tx - node.x) * 0.05;
        node.y += (ty - node.y) * 0.05;
      }

      if (pointer.active) {
        const dx = node.x - pointer.x;
        const dy = node.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 70 && dist > 1) {
          node.x += (dx / dist) * 3.5;
          node.y += (dy / dist) * 3.5;
        }
      }

      if (node.alpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = node.alpha;
        ctx.font = `600 ${idx === 0 ? (isMobile ? 16 : 20) : (isMobile ? 12 : 14)}px 'Cormorant Garamond', Georgia, serif`;
        ctx.fillStyle = node.color;
        ctx.shadowBlur = 16;
        ctx.shadowColor = node.color;
        ctx.fillText(node.text, node.x, node.y);
        ctx.restore();
      }
    });

    rafId = window.requestAnimationFrame(drawFrame);
  }

  function activate() {
    if (!canvas) return;
    isActive = true;
    buildScene();
    ctx.clearRect(0, 0, width, height);
    startSequence();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(drawFrame);
  }

  function pause() {
    isActive = false;
    clearAutoTimers();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function init() {
    canvas = document.getElementById("constellation-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    const setPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    canvas.addEventListener("pointermove", setPointer);
    canvas.addEventListener("pointerdown", setPointer);
    canvas.addEventListener("pointerleave", () => { pointer.active = false; });
    canvas.addEventListener("pointerup", () => { pointer.active = false; });

    const nextStageBtn = document.getElementById("constellation-next-stage-btn");
    if (nextStageBtn) {
      nextStageBtn.addEventListener("click", () => {
        clearAutoTimers();
        setStage((stage + 1) % 3);
      });
    }

    const replayBtn = document.getElementById("constellation-replay-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        buildScene();
        startSequence();
      });
    }

    window.addEventListener("resize", () => {
      if (isActive) buildScene();
    });
  }

  return { init, activate, pause };
})();
