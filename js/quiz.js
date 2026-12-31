/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Interactive Love Quiz & "How Much Do You Know My Heart?" (js/quiz.js)
 * ========================================================================== */

window.QuizModule = (function () {
  /* --------------------------------------------------------------------------
   * QUIZ 1: INTERACTIVE LOVE QUIZ
   * ------------------------------------------------------------------------*/
  function initLoveQuiz() {
    const cfg = window.APP_CONFIG.quiz.loveQuiz;
    const headingEl = document.getElementById("love-quiz-heading");
    const subEl = document.getElementById("love-quiz-sub");
    const container = document.getElementById("love-quiz-container");
    if (!container) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;

    const saved = window.AppStorage.load().loveQuiz || {};
    let currentIndex = saved.completed ? cfg.questions.length : Object.keys(saved.answers || {}).length;
    if (currentIndex > cfg.questions.length) currentIndex = cfg.questions.length;

    function render() {
      const state = window.AppStorage.load().loveQuiz;

      if (currentIndex >= cfg.questions.length) {
        container.innerHTML = `
          <div class="centered fade-in-up">
            <div style="font-size: 3rem; margin-bottom: 0.6rem;">🏆💗</div>
            <h3 class="serif-title" style="font-size: 1.75rem; color: #fff; margin-bottom: 1rem;">
              ${cfg.finalReveal}
            </h3>
            <div id="love-prize-box" class="quiz-reaction-box" ${state.prizeClaimed ? "" : "hidden"}>
              <p class="serif-body">${cfg.prizeMessage}</p>
            </div>
            <div class="centered-actions">
              <button type="button" id="claim-prize-btn" class="btn-primary btn-glow">
                ${state.prizeClaimed ? "Prize Claimed 💗 (Tap for more hearts)" : cfg.prizeButtonText}
              </button>
              <button type="button" id="retake-love-quiz-btn" class="btn-ghost">Play Again ↺</button>
            </div>
          </div>
        `;

        const claimBtn = document.getElementById("claim-prize-btn");
        const prizeBox = document.getElementById("love-prize-box");
        if (claimBtn) {
          claimBtn.addEventListener("click", (e) => {
            window.AppFX.playSFX("bloom");
            window.AppFX.spawnHearts(24, e.clientX || null, e.clientY || null);
            if (prizeBox) prizeBox.hidden = false;
            window.AppStorage.update((s) => {
              s.loveQuiz.completed = true;
              s.loveQuiz.prizeClaimed = true;
            });
            claimBtn.textContent = "Prize Claimed 💗 (Tap for more hearts)";
          });
        }

        const retakeBtn = document.getElementById("retake-love-quiz-btn");
        if (retakeBtn) {
          retakeBtn.addEventListener("click", () => {
            currentIndex = 0;
            window.AppStorage.update((s) => {
              s.loveQuiz = { answers: {}, completed: false, prizeClaimed: false };
            });
            render();
          });
        }
        return;
      }

      const q = cfg.questions[currentIndex];
      const pct = Math.round(((currentIndex + 1) / cfg.questions.length) * 100);
      const selectedIdx = state.answers ? state.answers[currentIndex] : undefined;

      container.innerHTML = `
        <div class="fade-in-up">
          <div class="quiz-progress-row">
            <span>Question ${currentIndex + 1} of ${cfg.questions.length}</span>
            <span>${pct}%</span>
          </div>
          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" style="width: ${pct}%"></div>
          </div>
          <h3 class="quiz-question-text">${q.question}</h3>
          <div class="quiz-options-list" id="love-quiz-options"></div>
          <div id="love-quiz-reaction" class="quiz-reaction-box" hidden></div>
          <div class="centered-actions">
            <button type="button" id="love-quiz-next-btn" class="btn-primary" hidden>
              ${currentIndex === cfg.questions.length - 1 ? "See Your Prize 💗" : "Next Question →"}
            </button>
          </div>
        </div>
      `;

      const optionsEl = document.getElementById("love-quiz-options");
      const reactionEl = document.getElementById("love-quiz-reaction");
      const nextBtn = document.getElementById("love-quiz-next-btn");

      function showReaction(idx) {
        const opt = q.options[idx];
        if (!opt) return;
        reactionEl.textContent = opt.reaction;
        reactionEl.hidden = false;
        nextBtn.hidden = false;
      }

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `quiz-option-btn${selectedIdx === idx ? " selected" : ""}`;
        btn.textContent = opt.label;
        btn.addEventListener("click", (e) => {
          optionsEl.querySelectorAll(".quiz-option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          window.AppFX.playSFX("envelope");
          window.AppFX.spawnHearts(8, e.clientX || null, e.clientY || null);
          window.AppStorage.update((s) => {
            s.loveQuiz.answers[currentIndex] = idx;
          });
          showReaction(idx);
        });
        optionsEl.appendChild(btn);
      });

      if (typeof selectedIdx === "number") {
        showReaction(selectedIdx);
      }

      nextBtn.addEventListener("click", () => {
        currentIndex += 1;
        if (currentIndex >= cfg.questions.length) {
          window.AppStorage.update((s) => {
            s.loveQuiz.completed = true;
          });
        }
        render();
      });
    }

    render();
  }

  /* --------------------------------------------------------------------------
   * QUIZ 2: HOW MUCH DO YOU KNOW MY HEART?
   * ------------------------------------------------------------------------*/
  function initHeartQuiz() {
    const cfg = window.APP_CONFIG.quiz.heartQuiz;
    const headingEl = document.getElementById("heart-quiz-heading");
    const subEl = document.getElementById("heart-quiz-sub");
    const container = document.getElementById("heart-quiz-container");
    if (!container) return;

    if (headingEl) headingEl.textContent = cfg.heading;
    if (subEl) subEl.textContent = cfg.subheading;

    const saved = window.AppStorage.load().heartQuiz || {};
    let currentIndex = saved.completed ? cfg.questions.length : 0;

    function render() {
      const state = window.AppStorage.load().heartQuiz;

      if (currentIndex >= cfg.questions.length) {
        container.innerHTML = `
          <div class="centered fade-in-up">
            <div style="font-size: 2.8rem; margin-bottom: 0.5rem;">💗✨</div>
            <h3 class="serif-title" style="font-size: 1.7rem; margin-bottom: 0.75rem;">
              Now you know what lives in my heart, Babuu 💜
            </h3>
            <p class="muted-text" style="margin-bottom: 1.25rem;">
              Every answer leads back to the same truth — you matter to me more than words can easily explain.
            </p>
            <button type="button" id="retake-heart-quiz-btn" class="btn-secondary">Read All Questions Again ↺</button>
          </div>
        `;
        const retake = document.getElementById("retake-heart-quiz-btn");
        if (retake) {
          retake.addEventListener("click", () => {
            currentIndex = 0;
            window.AppStorage.update((s) => {
              s.heartQuiz = { answers: {}, completed: false };
            });
            render();
          });
        }
        return;
      }

      const q = cfg.questions[currentIndex];
      const pct = Math.round(((currentIndex + 1) / cfg.questions.length) * 100);
      const selectedIdx = state.answers ? state.answers[currentIndex] : undefined;

      container.innerHTML = `
        <div class="fade-in-up">
          <div class="quiz-progress-row">
            <span>Heart Question ${currentIndex + 1} of ${cfg.questions.length}</span>
            <span>${pct}%</span>
          </div>
          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" style="width: ${pct}%"></div>
          </div>
          <h3 class="quiz-question-text">${q.question}</h3>
          <div class="quiz-options-list" id="heart-quiz-options"></div>
          <div id="heart-quiz-reveal" class="quiz-reaction-box" hidden></div>
          <div class="centered-actions">
            <button type="button" id="heart-quiz-next-btn" class="btn-primary" hidden>
              ${currentIndex === cfg.questions.length - 1 ? "Finish 💗" : "Next Question →"}
            </button>
          </div>
        </div>
      `;

      const optionsEl = document.getElementById("heart-quiz-options");
      const revealEl = document.getElementById("heart-quiz-reveal");
      const nextBtn = document.getElementById("heart-quiz-next-btn");

      function showMyAnswer(chosenIdx) {
        const matched = chosenIdx === q.myAnswerIndex;
        const prefix = matched
          ? "You know my heart so well! 🥹 "
          : "Every choice is sweet — here is what's in my heart: ";
        revealEl.innerHTML = `
          <strong style="display:block; color:#f5d08a; margin-bottom:0.35rem;">${q.myAnswerTitle}</strong>
          <span>${prefix}${q.myAnswerNote}</span>
        `;
        revealEl.hidden = false;
        nextBtn.hidden = false;
      }

      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `quiz-option-btn${selectedIdx === idx ? " selected" : ""}`;
        btn.textContent = optText;
        btn.addEventListener("click", (e) => {
          optionsEl.querySelectorAll(".quiz-option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          window.AppFX.playSFX("envelope");
          window.AppFX.spawnHearts(7, e.clientX || null, e.clientY || null);
          window.AppStorage.update((s) => {
            s.heartQuiz.answers[currentIndex] = idx;
          });
          showMyAnswer(idx);
        });
        optionsEl.appendChild(btn);
      });

      if (typeof selectedIdx === "number") {
        showMyAnswer(selectedIdx);
      }

      nextBtn.addEventListener("click", () => {
        currentIndex += 1;
        if (currentIndex >= cfg.questions.length) {
          window.AppStorage.update((s) => {
            s.heartQuiz.completed = true;
          });
        }
        render();
      });
    }

    render();
  }

  function init() {
    initLoveQuiz();
    initHeartQuiz();
  }

  return { init };
})();
