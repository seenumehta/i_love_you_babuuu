/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Application Bootstrapper (js/main.js)
 * ========================================================================== */

(function () {
  function bootstrap() {
    if (!window.APP_CONFIG) {
      console.error("APP_CONFIG is missing. Ensure js/config.js is loaded first.");
      return;
    }

    // Apply document title from config
    if (window.APP_CONFIG.recipient && window.APP_CONFIG.recipient.projectTitle) {
      document.title = window.APP_CONFIG.recipient.projectTitle;
    }

    // Register GSAP ScrollTrigger if CDN loaded cleanly
    if (window.gsap && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
      } catch (e) {
        // Graceful fallback if plugin unavailable
      }
    }

    // Initialize ambient galaxy & all modular experiences
    window.AppFX.initGalaxyBackground();
    window.CountdownModule.init();
    window.QuizModule.init();
    window.ScratchCardsModule.init();
    window.ConstellationModule.init();
    window.FlowerModule.init();
    window.ConfessionModule.init();
    window.LetterWallModule.init();
    window.MuseumModule.init();
    window.PromisesModule.init();
    window.BucketListModule.init();
    window.AudioPlayerModule.init();
    window.TimeCapsuleModule.init();
    window.FinaleModule.init();
    window.AppNavigation.init();

    // Global Escape key closes open modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        window.AppNavigation.closeDrawer();
        window.MuseumModule.closeLightbox();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
