/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Twelve Promises for Twelve Months (js/promises.js)
 * 12 interactive monthly envelopes with persistent opened state.
 * ========================================================================== */

window.PromisesModule = (function () {
  function init() {
    const cfg = window.APP_CONFIG.promises;
    const headingEl = document.getElementById("promises-heading");
    const subEl = document.getElementById("promises-sub");
    const counterEl = document.getElementById("promises-counter");
    const grid = document.getElementById("promises-grid");
    if (!grid || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;

    function updateCounter() {
      const opened = window.AppStorage.load().openedPromises || [];
      if (counterEl) counterEl.textContent = `${opened.length} / ${cfg.months.length} Opened`;
    }

    const openedSet = new Set(window.AppStorage.load().openedPromises || []);
    grid.innerHTML = "";

    cfg.months.forEach((item, idx) => {
      const isOpened = openedSet.has(item.month);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `promise-envelope${isOpened ? " opened" : ""}`;
      card.setAttribute("aria-expanded", String(isOpened));

      function renderCard(open) {
        if (open) {
          card.innerHTML = `
            <span class="promise-month-tag">${item.month.toUpperCase()} &bull; 2027</span>
            <p class="promise-text fade-in-up">"${item.promise}"</p>
          `;
        } else {
          card.innerHTML = `
            <span class="promise-month-tag">${item.short} &bull; ${String(idx + 1).padStart(2, "0")}</span>
            <span class="promise-env-icon" aria-hidden="true">💌</span>
            <span class="muted-text small-note">${item.month}</span>
          `;
        }
      }

      renderCard(isOpened);

      card.addEventListener("click", (e) => {
        const nowOpen = !card.classList.contains("opened");
        card.classList.toggle("opened", nowOpen);
        card.setAttribute("aria-expanded", String(nowOpen));
        renderCard(nowOpen);
        if (nowOpen) {
          window.AppFX.playSFX("envelope");
          window.AppFX.spawnHearts(8, e.clientX || null, e.clientY || null);
          window.AppStorage.addUnique("openedPromises", item.month);
          updateCounter();
        }
      });

      grid.appendChild(card);
    });

    updateCounter();
  }

  return { init };
})();
