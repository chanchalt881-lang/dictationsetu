/* ============================================================
   Transcription mistake checker — pure logic, browser + Node dono
   me chalta hai (unit test ke liye).
   Word-level alignment (edit distance) se galtiyaan nikalta hai:
   - omission  : asli shabd chhoot gaya
   - addition  : extra shabd likh diya
   - spelling  : shabd galat likha (milta-julta shabd)
   Bilkul alag shabd likhne par omission + addition dono gine jate hain.
   ============================================================ */
(function (global) {
  "use strict";

  function normalizeWord(w) {
    return w
      .toLowerCase()
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/^[.,;:!?'"“”‘’()\[\]{}।॥]+|[.,;:!?'"“”‘’()\[\]{}।॥]+$/g, "");
  }

  function tokenize(text) {
    if (!text) return [];
    return text
      .replace(/[-–—]/g, " ")
      .split(/\s+/)
      .map(function (raw) { return { raw: raw, norm: normalizeWord(raw) }; })
      .filter(function (t) { return t.norm.length > 0; });
  }

  function charDistance(a, b) {
    var m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }

  function isSpellingMistake(originalNorm, typedNorm) {
    var d = charDistance(originalNorm, typedNorm);
    var limit = Math.max(1, Math.floor(Math.max(originalNorm.length, typedNorm.length) / 3));
    return d <= limit;
  }

  function checkTranscription(originalText, typedText) {
    var orig = tokenize(originalText);
    var typed = tokenize(typedText);
    var m = orig.length, n = typed.length;

    /* DP table */
    var dp = [];
    for (var i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); dp[i][0] = i; }
    for (var j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        if (orig[i - 1].norm === typed[j - 1].norm) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    /* Backtrack */
    var ops = [];
    i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && orig[i - 1].norm === typed[j - 1].norm && dp[i][j] === dp[i - 1][j - 1]) {
        ops.push({ type: "correct", original: orig[i - 1].raw, typed: typed[j - 1].raw });
        i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        if (isSpellingMistake(orig[i - 1].norm, typed[j - 1].norm)) {
          ops.push({ type: "spelling", original: orig[i - 1].raw, typed: typed[j - 1].raw });
        } else {
          ops.push({ type: "addition", original: null, typed: typed[j - 1].raw });
          ops.push({ type: "omission", original: orig[i - 1].raw, typed: null });
        }
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.push({ type: "omission", original: orig[i - 1].raw, typed: null });
        i--;
      } else {
        ops.push({ type: "addition", original: null, typed: typed[j - 1].raw });
        j--;
      }
    }
    ops.reverse();

    var correct = 0, omissions = 0, additions = 0, spelling = 0;
    ops.forEach(function (op) {
      if (op.type === "correct") correct++;
      else if (op.type === "omission") omissions++;
      else if (op.type === "addition") additions++;
      else if (op.type === "spelling") spelling++;
    });

    var accuracy = m === 0 ? 100 : Math.round((correct / m) * 1000) / 10;
    return {
      originalWords: m,
      typedWords: n,
      correct: correct,
      omissions: omissions,
      additions: additions,
      spelling: spelling,
      totalMistakes: omissions + additions + spelling,
      accuracy: accuracy,
      ops: ops
    };
  }

  function typedWpm(typedWordCount, seconds) {
    if (!seconds || seconds <= 0) return 0;
    return Math.round((typedWordCount / (seconds / 60)) * 10) / 10;
  }

  var api = {
    tokenize: tokenize,
    normalizeWord: normalizeWord,
    checkTranscription: checkTranscription,
    typedWpm: typedWpm
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.StenoChecker = api;
})(typeof window !== "undefined" ? window : globalThis);
