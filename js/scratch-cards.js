/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Real HTML5 Canvas Scratch-to-Reveal Cards (js/scratch-cards.js)
 * Supports mouse & touch movement, gradual reveal, progress & localStorage.
 * ========================================================================== */

window.ScratchCardsModule = (function () {
  const cardControllers = [];

  function drawFoilCover(canvas, ctx, width, height, label) {
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#4c1d95");
    grad.addColorStop(0.5, "#7e22ce");
    grad.addColorStop(1, "#be185d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle cosmic sparkles on the scratch foil
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = i % 3 === 0 ? "rgba(245, 208, 138, 0.45)" : "rgba(255, 255, 255, 0.25)";
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ Scratch Gently ✨", width / 2, height / 2 - 10);
    ctx.font = "400 12px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "rgba(249, 168, 212, 0.9)";
    ctx.fillText(label, width / 2, height / 2 + 14);
  }

  function setupCard(cardData) {
    const grid = document.getElementById("scratch-cards-grid");
    if (!grid) return;

    const savedScratched = (window.AppStorage.load().scratchedCards || []).includes(cardData.id);

    const wrapper = document.createElement("article");
    wrapper.className = "scratch-card-item";
    wrapper.innerHTML = `
      <div class="scratch-card-header">
        <span>${cardData.icon} ${cardData.title}</span>
        <span class="scratch-badge">${savedScratched ? "Revealed 💜" : "Locked ✨"}</span>
      </div>
      <div class="scratch-surface">
        <div class="scratch-secret-content">${cardData.message}</div>
        <canvas class="scratch-canvas" aria-label="Scratch card for ${cardData.title}"></canvas>
      </div>
      <div class="scratch-card-footer">
        <span class="scratch-pct">${savedScratched ? "100% revealed" : "0% scratched"}</span>
        <button type="button" class="btn-ghost btn-sm scratch-reset-btn">${savedScratched ? "Scratch Again ↺" : "Reveal"}</button>
      </div>
    `;
    grid.appendChild(wrapper);

    const canvas = wrapper.querySelector(".scratch-canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const badgeEl = wrapper.querySelector(".scratch-badge");
    const pctEl = wrapper.querySelector(".scratch-pct");
    const actionBtn = wrapper.querySelector(".scratch-reset-btn");

    let isDrawing = false;
    let isCompleted = savedScratched;
    let strokeMoves = 0;

    function sizeCanvas(preserveDone) {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(220, Math.floor(rect.width || 280));
      const h = Math.max(180, Math.floor(rect.height || 200));
      canvas.width = w;
      canvas.height = h;
      if (preserveDone && isCompleted) {
        ctx.clearRect(0, 0, w, h);
        canvas.style.pointerEvents = "none";
      } else {
        canvas.style.pointerEvents = "auto";
        drawFoilCover(canvas, ctx, w, h, cardData.title);
      }
    }

    function computeScratchedPercent() {
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return 0;
      const data = ctx.getImageData(0, 0, w, h).data;
      let transparent = 0;
      const step = 16; // sample every 4th pixel for crisp mobile performance
      let sampled = 0;
      for (let i = 3; i < data.length; i += step) {
        sampled++;
        if (data[i] < 128) transparent++;
      }
      return sampled ? Math.round((transparent / sampled) * 100) : 0;
    }

    function completeCard(clientX, clientY) {
      if (isCompleted) return;
      isCompleted = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.pointerEvents = "none";
      badgeEl.textContent = "Revealed 💜";
      pctEl.textContent = "100% revealed";
      actionBtn.textContent = "Scratch Again ↺";
      window.AppStorage.addUnique("scratchedCards", cardData.id);
      window.AppFX.playSFX("scratch");
      window.AppFX.spawnHearts(14, clientX || null, clientY || null);
    }

    function scratchAt(clientX, clientY) {
      if (isCompleted) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      strokeMoves++;
      if (strokeMoves % 6 === 0) {
        const pct = computeScratchedPercent();
        pctEl.textContent = `${Math.min(100, pct)}% scratched`;
        if (pct >= 52) {
          completeCard(clientX, clientY);
        }
      }
    }

    // Pointer Events (handles mouse, touch & stylus uniformly)
    canvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      scratchAt(e.clientX, e.clientY);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing) return;
      scratchAt(e.clientX, e.clientY);
    });

    const endDraw = () => {
      if (!isDrawing) return;
      isDrawing = false;
      const pct = computeScratchedPercent();
      if (!isCompleted) {
        pctEl.textContent = `${Math.min(100, pct)}% scratched`;
        if (pct >= 52) completeCard(null, null);
      }
    };

    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);

    actionBtn.addEventListener("click", (e) => {
      if (!isCompleted) {
        completeCard(e.clientX, e.clientY);
      } else {
        isCompleted = false;
        strokeMoves = 0;
        badgeEl.textContent = "Locked ✨";
        pctEl.textContent = "0% scratched";
        actionBtn.textContent = "Reveal";
        sizeCanvas(false);
      }
    });

    sizeCanvas(true);
    cardControllers.push({ refresh: () => sizeCanvas(true) });
  }

  function init() {
    const cards = window.APP_CONFIG.scratchCards || [];
    cards.forEach(setupCard);
  }

  function refreshCanvases() {
    cardControllers.forEach((c) => c.refresh());
  }

  return { init, refreshCanvases };
})();
