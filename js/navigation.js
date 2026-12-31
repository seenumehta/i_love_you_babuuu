/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Persistent Navigation, Four Doors & Progress Tracker (js/navigation.js)
 * ========================================================================== */

window.AppNavigation = (function () {
  const DOOR_PANELS = {
    "door-1": [
      { id: "panel-letter-wall", label: "The Things I Want You To Know" },
      { id: "panel-confession", label: "You Are Mine, And I Am Yours 🫀" },
      { id: "panel-reassurance", label: "For Difficult Days" },
      { id: "panel-hug", label: "A Hug From Me 🤗" }
    ],
    "door-2": [
      { id: "panel-love-quiz", label: "Interactive Love Quiz 🥹" },
      { id: "panel-scratch-cards", label: "Scratch-to-Reveal Cards ✨" },
      { id: "panel-heart-quiz", label: "Know My Heart Quiz 💗" },
      { id: "panel-voice", label: "Voice Surprise 🎙️" }
    ],
    "door-3": [
      { id: "panel-constellation", label: "Our Little Universe 🌌" },
      { id: "panel-flower", label: "The Flower That Blooms 🌷" },
      { id: "panel-museum", label: "Relationship Museum 📸" },
      { id: "panel-promises", label: "12 Promises for 12 Months 💌" },
      { id: "panel-bucket-list", label: "Our Future Bucket List ✨" }
    ],
    "door-4": [
      { id: "panel-secret-letter", label: "Secret Password Letter 🔐" },
      { id: "panel-time-capsule", label: "2027 Digital Time Capsule 💌" }
    ]
  };

  const ALL_EXPERIENCES = Object.values(DOOR_PANELS).flat().map((p) => p.id);
  let currentViewId = "view-opening";
  const activePanelByDoor = {
    "door-1": "panel-letter-wall",
    "door-2": "panel-love-quiz",
    "door-3": "panel-constellation",
    "door-4": "panel-secret-letter"
  };

  function showPersistentNav() {
    const nav = document.getElementById("persistent-nav");
    if (nav) nav.hidden = false;
    document.body.classList.add("nav-visible");
  }

  function showView(viewId, titleLabel) {
    document.querySelectorAll(".app-view").forEach((view) => {
      const isTarget = view.id === viewId;
      view.hidden = !isTarget;
      view.classList.toggle("active", isTarget);
    });
    currentViewId = viewId;

    const targetEl = document.getElementById(viewId);
    window.scrollTo({ top: 0, behavior: "instant" });
    window.AppFX.animateViewIn(targetEl);

    if (viewId !== "view-opening") {
      showPersistentNav();
    }

    const navLabel = document.getElementById("nav-current-experience");
    if (navLabel && titleLabel) {
      navLabel.textContent = titleLabel;
    }

    // Lifecycle hooks for canvas-heavy views
    if (viewId === "view-door-3" && activePanelByDoor["door-3"] === "panel-constellation") {
      if (window.ConstellationModule) window.ConstellationModule.activate();
    } else if (window.ConstellationModule) {
      window.ConstellationModule.pause();
    }

    if (viewId === "view-finale" && window.FinaleModule) {
      window.FinaleModule.startFinale();
    } else if (window.FinaleModule) {
      window.FinaleModule.stopFireworks();
    }

    updateProgressUI();
  }

  function activatePanel(doorId, panelId) {
    const doorView = document.getElementById(`view-${doorId}`);
    if (!doorView) return;

    activePanelByDoor[doorId] = panelId;

    doorView.querySelectorAll(".exp-panel").forEach((panel) => {
      const match = panel.id === panelId;
      panel.hidden = !match;
      panel.classList.toggle("active", match);
    });

    doorView.querySelectorAll(".sub-tab").forEach((tab) => {
      const match = tab.dataset.panel === panelId;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });

    // Mark visited
    window.AppStorage.addUnique("visitedExperiences", panelId);
    window.AppStorage.addUnique("openedDoors", doorId);

    const meta = (DOOR_PANELS[doorId] || []).find((p) => p.id === panelId);
    const navLabel = document.getElementById("nav-current-experience");
    if (navLabel && meta) navLabel.textContent = meta.label;

    // Trigger panel-specific canvas sizing/starts
    if (panelId === "panel-constellation" && window.ConstellationModule) {
      window.ConstellationModule.activate();
    } else if (window.ConstellationModule) {
      window.ConstellationModule.pause();
    }

    if (panelId === "panel-scratch-cards" && window.ScratchCardsModule) {
      window.ScratchCardsModule.refreshCanvases();
    }

    if (panelId === "panel-time-capsule" && window.TimeCapsuleModule) {
      window.TimeCapsuleModule.onPanelOpen();
    }

    updateProgressUI();
  }

  function openDoor(doorId, specificPanelId = null) {
    const card = document.querySelector(`.door-card[data-door="${doorId}"]`);
    window.AppFX.playSFX("door");

    const go = () => {
      if (card) card.classList.remove("opening");
      const panelToOpen = specificPanelId || activePanelByDoor[doorId];
      const meta = (DOOR_PANELS[doorId] || []).find((p) => p.id === panelToOpen);
      showView(`view-${doorId}`, meta ? meta.label : "Exploring");
      activatePanel(doorId, panelToOpen);
    };

    if (card && currentViewId === "view-room" && !window.AppFX.prefersReducedMotion()) {
      card.classList.add("opening");
      setTimeout(go, 420);
    } else {
      go();
    }
  }

  function enterUniverse() {
    showPersistentNav();
    showView("view-room", "The Magical Room");
  }

  function updateProgressUI() {
    const state = window.AppStorage.load();
    const visited = new Set(state.visitedExperiences || []);
    const openedDoors = new Set(state.openedDoors || []);

    // Update each door card & badge
    Object.entries(DOOR_PANELS).forEach(([doorId, panels]) => {
      const doneCount = panels.filter((p) => visited.has(p.id)).length;
      const badge = document.getElementById(`${doorId}-badge`);
      if (badge) badge.textContent = `${doneCount}/${panels.length} explored`;

      const card = document.querySelector(`.door-card[data-door="${doorId}"]`);
      if (card) {
        card.classList.toggle("explored", doneCount > 0 || openedDoors.has(doorId));
      }

      // Mark visited sub-tabs
      panels.forEach((p) => {
        const tab = document.querySelector(`.sub-tab[data-panel="${p.id}"]`);
        if (tab) tab.classList.toggle("visited", visited.has(p.id));
      });
    });

    // Overall progress bar
    const totalVisited = ALL_EXPERIENCES.filter((id) => visited.has(id)).length;
    const pct = Math.round((totalVisited / ALL_EXPERIENCES.length) * 100);
    const fill = document.getElementById("nav-progress-fill");
    if (fill) fill.style.width = `${pct}%`;

    const doorsCount = document.getElementById("nav-doors-count");
    if (doorsCount) doorsCount.textContent = `${openedDoors.size}/4`;

    const summary = document.getElementById("drawer-progress-summary");
    if (summary) {
      summary.textContent = `${totalVisited} of ${ALL_EXPERIENCES.length} experiences explored (${pct}%) • ${openedDoors.size}/4 doors opened`;
    }

    renderDrawerLinks(visited);
  }

  function renderDrawerLinks(visitedSet) {
    const container = document.getElementById("drawer-links");
    if (!container) return;
    container.innerHTML = "";

    const addBtn = (label, status, onClick, isVisited) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `drawer-item-btn${isVisited ? " visited" : ""}`;
      btn.innerHTML = `<span>${label}</span><span>${status}</span>`;
      btn.addEventListener("click", () => {
        closeDrawer();
        onClick();
      });
      container.appendChild(btn);
    };

    addBtn("🏛️ The Magical Room (4 Doors)", "Home", () => showView("view-room", "The Magical Room"), true);

    Object.entries(DOOR_PANELS).forEach(([doorId, panels]) => {
      panels.forEach((p) => {
        const done = visitedSet.has(p.id);
        addBtn(p.label, done ? "✓ Explored" : "Open →", () => openDoor(doorId, p.id), done);
      });
    });

    addBtn("💍 The Last Door: Choose Us Again", "Finale →", () => showView("view-last-door", "The Last Door"), false);
    addBtn("🎆 The Grand New Year Finale", "2027", () => showView("view-finale", "Happy New Year 2027"), false);
  }

  function openDrawer() {
    const overlay = document.getElementById("nav-drawer-overlay");
    if (overlay) overlay.hidden = false;
  }

  function closeDrawer() {
    const overlay = document.getElementById("nav-drawer-overlay");
    if (overlay) overlay.hidden = true;
  }

  function init() {
    // Four Magical Doors click & keyboard
    document.querySelectorAll(".door-card").forEach((card) => {
      const trigger = () => openDoor(card.dataset.door);
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });

    // Sub-tabs inside each door
    document.querySelectorAll(".sub-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        window.AppFX.playSFX("envelope");
        activatePanel(tab.dataset.door, tab.dataset.panel);
      });
    });

    // Next panel button at bottom of each door
    document.querySelectorAll(".next-panel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doorId = btn.dataset.door;
        const panels = DOOR_PANELS[doorId] || [];
        const currentIdx = panels.findIndex((p) => p.id === activePanelByDoor[doorId]);
        if (currentIdx >= 0 && currentIdx < panels.length - 1) {
          activatePanel(doorId, panels[currentIdx + 1].id);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          showView("view-room", "The Magical Room");
        }
      });
    });

    // Return to Magical Room buttons
    document.querySelectorAll(".return-room-btn").forEach((btn) => {
      btn.addEventListener("click", () => showView("view-room", "The Magical Room"));
    });

    // Persistent nav buttons
    const homeBtn = document.getElementById("nav-home-btn");
    if (homeBtn) homeBtn.addEventListener("click", () => showView("view-room", "The Magical Room"));

    const drawerBtn = document.getElementById("nav-doors-pill");
    if (drawerBtn) drawerBtn.addEventListener("click", openDrawer);

    const closeDrawerBtn = document.getElementById("close-drawer-btn");
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);

    const drawerOverlay = document.getElementById("nav-drawer-overlay");
    if (drawerOverlay) {
      drawerOverlay.addEventListener("click", (e) => {
        if (e.target === drawerOverlay) closeDrawer();
      });
    }

    // Last door button in Magical Room
    const lastDoorBtn = document.getElementById("open-last-door-btn");
    if (lastDoorBtn) {
      lastDoorBtn.addEventListener("click", () => {
        window.AppFX.playSFX("door");
        showView("view-last-door", "The Last Door 💍");
      });
    }

    // SFX Mute toggle
    const sfxBtn = document.getElementById("sfx-mute-toggle");
    const sfxIcon = document.getElementById("sfx-mute-icon");
    function syncSfxUI() {
      const muted = Boolean(window.AppStorage.load().preferences.sfxMuted);
      if (sfxBtn) sfxBtn.setAttribute("aria-pressed", String(muted));
      if (sfxIcon) sfxIcon.textContent = muted ? "🔇" : "🔊";
    }
    syncSfxUI();
    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        const state = window.AppStorage.update((s) => {
          s.preferences.sfxMuted = !s.preferences.sfxMuted;
        });
        syncSfxUI();
        if (window.AudioPlayerModule) window.AudioPlayerModule.syncMute(state.preferences.sfxMuted);
        window.AppFX.showToast(state.preferences.sfxMuted ? "Sound muted 🔇" : "Sound unmuted 🔊", 1800);
      });
    }

    updateProgressUI();
  }

  return {
    init,
    enterUniverse,
    showView,
    openDoor,
    activatePanel,
    updateProgressUI,
    closeDrawer
  };
})();
