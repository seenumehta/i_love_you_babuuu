/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Live IST Midnight Countdown (js/countdown.js)
 * Target: 1 January 2027, 00:00:00 Asia/Kolkata (+05:30)
 * ========================================================================== */

window.CountdownModule = (function () {
  let intervalId = null;

  function pad(num) {
    return String(Math.max(0, Math.floor(num))).padStart(2, "0");
  }

  /**
   * Computes remaining time relative to an explicit ISO-8601 +05:30 timestamp.
   * Works identically regardless of the viewer's device timezone.
   */
  function getTimeRemaining(targetIsoString, nowMs = Date.now()) {
    const targetMs = Date.parse(targetIsoString);
    if (Number.isNaN(targetMs)) {
      return { passed: false, days: 0, hours: 0, minutes: 0, seconds: 0, diffMs: 0 };
    }
    const diffMs = targetMs - nowMs;
    if (diffMs <= 0) {
      return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0, diffMs: 0 };
    }
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { passed: false, days, hours, minutes, seconds, diffMs };
  }

  function init() {
    const cfg = window.APP_CONFIG.countdown;
    const headingEl = document.getElementById("opening-heading");
    const subEl = document.getElementById("opening-subtitle");
    const startBtn = document.getElementById("start-journey-btn");
    const gridEl = document.getElementById("countdown-grid");
    const postMsgEl = document.getElementById("countdown-post-message");
    const tzNoteEl = document.getElementById("countdown-tz-note");

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.supportingText;
    if (startBtn) startBtn.textContent = cfg.startButtonText;
    if (postMsgEl) postMsgEl.textContent = cfg.afterTargetMessage;
    if (tzNoteEl) tzNoteEl.textContent = `Counting down to 1 January 2027, 00:00:00 ${cfg.timezoneLabel}`;

    function tick() {
      const t = getTimeRemaining(cfg.targetDateIST);
      if (t.passed) {
        if (gridEl) gridEl.hidden = true;
        if (tzNoteEl) tzNoteEl.hidden = true;
        if (postMsgEl) postMsgEl.hidden = false;
        if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
        return;
      }
      if (gridEl) gridEl.hidden = false;
      if (postMsgEl) postMsgEl.hidden = true;
      if (daysEl) daysEl.textContent = pad(t.days);
      if (hoursEl) hoursEl.textContent = pad(t.hours);
      if (minsEl) minsEl.textContent = pad(t.minutes);
      if (secsEl) secsEl.textContent = pad(t.seconds);
    }

    tick();
    intervalId = window.setInterval(tick, 1000);

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        window.AppFX.playSFX("door");
        window.AppFX.spawnHearts(18);
        window.AppNavigation.enterUniverse();
      });
    }
  }

  return {
    init,
    getTimeRemaining
  };
})();
