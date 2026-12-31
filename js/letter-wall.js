/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * The Things I Want You To Know — Floating Letter Wall (js/letter-wall.js)
 * ========================================================================== */

window.LetterWallModule = (function () {
  function init() {
    const cfg = window.APP_CONFIG.letters;
    const headingEl = document.getElementById("letter-wall-heading");
    const subEl = document.getElementById("letter-wall-sub");
    const grid = document.getElementById("letter-wall-grid");
    if (!grid || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;

    const openedSet = new Set(window.AppStorage.load().openedLetters || []);

    grid.innerHTML = "";
    cfg.cards.forEach((card) => {
      const isOpened = openedSet.has(card.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `letter-wall-card${isOpened ? " opened" : ""}`;
      btn.setAttribute("aria-expanded", String(isOpened));
      btn.innerHTML = `
        <div class="letter-prompt">${card.prompt}</div>
        <div class="letter-tap-hint">${isOpened ? "Unfolded 💜" : "Tap to unfold ✨"}</div>
        <div class="letter-answer" ${isOpened ? "" : "hidden"}>${card.answer}</div>
      `;

      btn.addEventListener("click", (e) => {
        const answerEl = btn.querySelector(".letter-answer");
        const hintEl = btn.querySelector(".letter-tap-hint");
        const willOpen = answerEl.hidden;
        answerEl.hidden = !willOpen;
        btn.classList.toggle("opened", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
        hintEl.textContent = willOpen ? "Unfolded 💜" : "Tap to unfold ✨";

        if (willOpen) {
          answerEl.classList.add("fade-in-up");
          window.AppFX.playSFX("envelope");
          window.AppFX.spawnHearts(6, e.clientX || null, e.clientY || null);
          window.AppStorage.addUnique("openedLetters", card.id);
        }
      });

      grid.appendChild(btn);
    });
  }

  return { init };
})();
