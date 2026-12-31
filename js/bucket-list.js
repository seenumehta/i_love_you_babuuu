/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Our Future Bucket List — Interactive Wish Stars (js/bucket-list.js)
 * 12 glowing stars + custom wish creation persisted in localStorage.
 * ========================================================================== */

window.BucketListModule = (function () {
  function init() {
    const cfg = window.APP_CONFIG.bucketList;
    const headingEl = document.getElementById("bucket-heading");
    const subEl = document.getElementById("bucket-sub");
    const grid = document.getElementById("wish-stars-grid");
    const activeCard = document.getElementById("wish-active-card");
    const activeIcon = document.getElementById("wish-active-icon");
    const activeText = document.getElementById("wish-active-text");
    const form = document.getElementById("add-wish-form");
    const input = document.getElementById("new-wish-input");
    const addBtn = document.getElementById("add-wish-btn");

    if (!grid || !cfg) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;
    if (addBtn) addBtn.textContent = cfg.addButtonText;

    function getAllWishes() {
      const custom = window.AppStorage.load().customWishes || [];
      return [...cfg.initialWishes, ...custom];
    }

    function renderStars() {
      const unlocked = new Set(window.AppStorage.load().unlockedWishes || []);
      const wishes = getAllWishes();
      grid.innerHTML = "";

      wishes.forEach((wish, idx) => {
        const isUnlocked = unlocked.has(wish.id) || wish.isCustom;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `wish-star-btn${isUnlocked ? " unlocked" : ""}`;
        btn.innerHTML = `
          <span class="wish-star-glyph" aria-hidden="true">${isUnlocked ? (wish.icon || "🌟") : "✨"}</span>
          <span class="wish-star-label">${isUnlocked ? wish.text : `Wish Star #${idx + 1}`}</span>
        `;

        btn.addEventListener("click", (e) => {
          window.AppStorage.addUnique("unlockedWishes", wish.id);
          window.AppFX.playSFX("envelope");
          window.AppFX.spawnHearts(6, e.clientX || null, e.clientY || null);

          if (activeCard && activeIcon && activeText) {
            activeIcon.textContent = wish.icon || "🌟";
            activeText.textContent = wish.text;
            activeCard.hidden = false;
            activeCard.classList.remove("fade-in-up");
            void activeCard.offsetWidth;
            activeCard.classList.add("fade-in-up");
          }
          renderStars();
        });

        grid.appendChild(btn);
      });
    }

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        const newWish = {
          id: `custom-${Date.now()}`,
          text,
          icon: "💫",
          isCustom: true
        };
        window.AppStorage.update((s) => {
          if (!Array.isArray(s.customWishes)) s.customWishes = [];
          s.customWishes.push(newWish);
          if (!Array.isArray(s.unlockedWishes)) s.unlockedWishes = [];
          s.unlockedWishes.push(newWish.id);
        });
        input.value = "";
        window.AppFX.playSFX("bloom");
        window.AppFX.spawnHearts(12);
        window.AppFX.showToast("New wish star added to our sky ✨");
        renderStars();
      });
    }

    renderStars();
  }

  return { init };
})();
