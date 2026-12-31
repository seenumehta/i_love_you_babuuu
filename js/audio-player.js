/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Voice Surprise Player & Optional Background Music (js/audio-player.js)
 * Zero autoplay. Graceful missing-file fallback. Mobile-safe playback.
 * ========================================================================== */

window.AudioPlayerModule = (function () {
  let voiceAudio = null;
  let bgAudio = null;
  let waveInterval = null;
  let voiceMissing = false;
  let bgMissing = false;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function buildWaveform(container, barCount = 24) {
    if (!container) return [];
    container.innerHTML = "";
    const bars = [];
    for (let i = 0; i < barCount; i++) {
      const bar = document.createElement("span");
      bar.className = "wave-bar";
      bar.style.height = `${12 + (i % 5) * 4}px`;
      container.appendChild(bar);
      bars.push(bar);
    }
    return bars;
  }

  function initVoicePlayer() {
    const cfg = window.APP_CONFIG.audio;
    const headingEl = document.getElementById("voice-heading");
    const subEl = document.getElementById("voice-sub");
    const titleEl = document.getElementById("voice-track-title");
    const statusEl = document.getElementById("voice-track-status");
    const waveformEl = document.getElementById("voice-waveform");
    const currentEl = document.getElementById("voice-current-time");
    const durationEl = document.getElementById("voice-duration");
    const seekBar = document.getElementById("voice-seek-bar");
    const playBtn = document.getElementById("voice-play-btn");
    const replayBtn = document.getElementById("voice-replay-btn");
    const fallbackBox = document.getElementById("voice-fallback-box");
    const fallbackMsg = document.getElementById("voice-fallback-msg");

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.supportingText;
    if (titleEl) titleEl.textContent = cfg.loveMessageTitle;
    if (fallbackMsg) fallbackMsg.textContent = cfg.missingFileMessage;

    const bars = buildWaveform(waveformEl, 24);
    voiceAudio = new Audio();
    voiceAudio.preload = "metadata";
    voiceAudio.src = cfg.loveMessageFile;

    function startWaveAnim() {
      if (waveInterval || window.AppFX.prefersReducedMotion()) return;
      waveInterval = window.setInterval(() => {
        bars.forEach((b) => {
          b.style.height = `${10 + Math.floor(Math.random() * 44)}px`;
        });
      }, 150);
    }

    function stopWaveAnim() {
      if (waveInterval) {
        clearInterval(waveInterval);
        waveInterval = null;
      }
      bars.forEach((b, i) => {
        b.style.height = `${12 + (i % 5) * 4}px`;
      });
    }

    function showMissing() {
      voiceMissing = true;
      stopWaveAnim();
      if (fallbackBox) fallbackBox.hidden = false;
      if (statusEl) statusEl.textContent = "Waiting for your personal recording";
      if (playBtn) playBtn.textContent = "▶ Play Voice";
    }

    voiceAudio.addEventListener("error", showMissing);

    voiceAudio.addEventListener("loadedmetadata", () => {
      voiceMissing = false;
      if (fallbackBox) fallbackBox.hidden = true;
      if (durationEl) durationEl.textContent = formatTime(voiceAudio.duration);
    });

    voiceAudio.addEventListener("timeupdate", () => {
      if (currentEl) currentEl.textContent = formatTime(voiceAudio.currentTime);
      if (seekBar && voiceAudio.duration) {
        seekBar.value = String(Math.round((voiceAudio.currentTime / voiceAudio.duration) * 100));
      }
    });

    voiceAudio.addEventListener("ended", () => {
      stopWaveAnim();
      if (playBtn) playBtn.textContent = "▶ Play Voice";
      if (statusEl) statusEl.textContent = "Finished — tap Replay to listen again 💜";
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (voiceMissing) {
          showMissing();
          return;
        }
        if (voiceAudio.paused) {
          // Pause bg music gently while voice note plays
          if (bgAudio && !bgAudio.paused) bgAudio.pause();
          voiceAudio.play()
            .then(() => {
              playBtn.textContent = "⏸ Pause Voice";
              if (statusEl) statusEl.textContent = "Playing just for you... 💜";
              startWaveAnim();
            })
            .catch(() => showMissing());
        } else {
          voiceAudio.pause();
          playBtn.textContent = "▶ Play Voice";
          if (statusEl) statusEl.textContent = "Paused";
          stopWaveAnim();
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        if (voiceMissing) {
          showMissing();
          return;
        }
        voiceAudio.currentTime = 0;
        voiceAudio.play()
          .then(() => {
            if (playBtn) playBtn.textContent = "⏸ Pause Voice";
            if (statusEl) statusEl.textContent = "Replaying... 💜";
            startWaveAnim();
          })
          .catch(() => showMissing());
      });
    }

    if (seekBar) {
      seekBar.addEventListener("input", () => {
        if (voiceAudio && voiceAudio.duration) {
          voiceAudio.currentTime = (Number(seekBar.value) / 100) * voiceAudio.duration;
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * OPTIONAL INLINE VOICE PLAYBACK (Used in "A Hug From Me")
   * ------------------------------------------------------------------------*/
  function playInlineVoice(btnEl, statusEl) {
    const cfg = window.APP_CONFIG.audio;
    if (!voiceAudio || voiceMissing) {
      if (statusEl) {
        statusEl.textContent = cfg.missingFileMessage;
        statusEl.hidden = false;
      }
      return;
    }

    if (voiceAudio.paused) {
      if (bgAudio && !bgAudio.paused) bgAudio.pause();
      voiceAudio.play()
        .then(() => {
          if (btnEl) btnEl.textContent = "⏸ Pause Voice 🎙️";
          if (statusEl) {
            statusEl.textContent = "Listening to my voice note... 💜";
            statusEl.hidden = false;
          }
        })
        .catch(() => {
          voiceMissing = true;
          if (statusEl) {
            statusEl.textContent = cfg.missingFileMessage;
            statusEl.hidden = false;
          }
        });
    } else {
      voiceAudio.pause();
      if (btnEl) btnEl.textContent = "Hear my voice too 🎙️";
      if (statusEl) statusEl.textContent = "Paused";
    }
  }

  /* --------------------------------------------------------------------------
   * OPTIONAL BACKGROUND MUSIC TOGGLE (No autoplay, immediate mute)
   * ------------------------------------------------------------------------*/
  function initBackgroundMusic() {
    const cfg = window.APP_CONFIG.music;
    const toggleBtn = document.getElementById("bg-music-toggle");
    const iconEl = document.getElementById("bg-music-icon");
    if (!toggleBtn || !cfg) return;

    bgAudio = new Audio();
    bgAudio.loop = true;
    bgAudio.preload = "none";
    bgAudio.volume = cfg.defaultVolume || 0.35;
    bgAudio.src = cfg.file;

    bgAudio.addEventListener("error", () => {
      bgMissing = true;
      toggleBtn.setAttribute("aria-pressed", "false");
      if (iconEl) iconEl.textContent = "🎵";
    });

    toggleBtn.addEventListener("click", () => {
      if (bgMissing) {
        window.AppFX.showToast(cfg.missingNotice, 3600);
        return;
      }
      if (bgAudio.paused) {
        bgAudio.muted = Boolean(window.AppStorage.load().preferences.sfxMuted);
        bgAudio.play()
          .then(() => {
            toggleBtn.setAttribute("aria-pressed", "true");
            if (iconEl) iconEl.textContent = "🎶";
            window.AppFX.showToast("Background music playing 🎶", 2000);
          })
          .catch(() => {
            bgMissing = true;
            window.AppFX.showToast(cfg.missingNotice, 3600);
          });
      } else {
        bgAudio.pause();
        toggleBtn.setAttribute("aria-pressed", "false");
        if (iconEl) iconEl.textContent = "🎵";
        window.AppFX.showToast("Background music paused", 1600);
      }
    });
  }

  function syncMute(muted) {
    if (bgAudio) bgAudio.muted = Boolean(muted);
    if (voiceAudio) voiceAudio.muted = Boolean(muted);
  }

  function init() {
    initVoicePlayer();
    initBackgroundMusic();
  }

  return {
    init,
    playInlineVoice,
    syncMute
  };
})();
