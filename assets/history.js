/* Result history — abhi browser ke localStorage me save hoti hai.
   Login aane par yehi data account ke saath sync hoga (Week 3+).
   Har attempt: { ts, dictationId, title, language, voice, speedWpm,
                  accuracy, typingWpm, omissions, additions, spelling,
                  correct, originalWords } */
(function (global) {
  "use strict";
  var KEY = "dictationsetu_history_v1";

  function all() {
    try {
      var raw = global.localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function save(attempt) {
    try {
      var list = all();
      list.push(attempt);
      /* Zyada purane attempts hata do taaki storage na bhare (aakhri 500 rakho) */
      if (list.length > 500) list = list.slice(list.length - 500);
      global.localStorage.setItem(KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clear() {
    try { global.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  global.StenoHistory = { all: all, save: save, clear: clear, KEY: KEY };
})(typeof window !== "undefined" ? window : globalThis);
