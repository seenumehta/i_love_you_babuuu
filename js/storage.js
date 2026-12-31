/**
 * ============================================================================
 * 00:00 — A NEW YEAR WITH YOU 💜
 * Safe LocalStorage Persistence (js/storage.js)
 * Handles disabled/unavailable localStorage gracefully with in-memory fallback.
 * ========================================================================== */

window.AppStorage = (function () {
  const STORAGE_KEY = "new_year_2027_neha_progress_v1";

  const defaultState = {
    visitedExperiences: [],
    openedDoors: [],
    loveQuiz: { answers: {}, completed: false, prizeClaimed: false },
    heartQuiz: { answers: {}, completed: false },
    scratchedCards: [],
    openedPromises: [],
    openedLetters: [],
    unlockedWishes: [],
    customWishes: [],
    secretLetterUnlocked: false,
    preferences: {
      sfxMuted: false
    }
  };

  let memoryFallback = null;
  let storageAvailable = false;

  try {
    const testKey = "__ny2027_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    storageAvailable = true;
  } catch (e) {
    storageAvailable = false;
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function load() {
    if (!storageAvailable) {
      if (!memoryFallback) memoryFallback = cloneDefault();
      return memoryFallback;
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        loveQuiz: { ...defaultState.loveQuiz, ...(parsed.loveQuiz || {}) },
        heartQuiz: { ...defaultState.heartQuiz, ...(parsed.heartQuiz || {}) },
        preferences: { ...defaultState.preferences, ...(parsed.preferences || {}) }
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function save(state) {
    memoryFallback = state;
    if (!storageAvailable) return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function update(mutator) {
    const state = load();
    mutator(state);
    save(state);
    return state;
  }

  function addUnique(arrayKey, value) {
    return update((state) => {
      if (!Array.isArray(state[arrayKey])) state[arrayKey] = [];
      if (!state[arrayKey].includes(value)) {
        state[arrayKey].push(value);
      }
    });
  }

  return {
    isAvailable: () => storageAvailable,
    load,
    save,
    update,
    addUnique
  };
})();
