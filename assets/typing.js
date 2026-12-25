/* Typing test logic — English + Hindi, 1/2/5 minute.
   English me akshar-dar-akshar (character) feedback, Hindi me
   shabd-dar-shabd feedback (Devanagari akshar todne se matra
   bigad jati hai, isliye Hindi me word-level sahi rehta hai).
   Result history me type:"typing" ke saath save hota hai. */
(function (global) {
  "use strict";

  /* ---- Shudh ganit (node test ke liye alag rakha hai) ---- */
  function computeStats(typed, passage, elapsedSec) {
    var t = Array.from(typed || "");
    var p = Array.from(passage || "");
    var correct = 0;
    var n = Math.min(t.length, p.length);
    for (var i = 0; i < n; i++) {
      if (t[i] === p[i]) correct++;
    }
    var typedChars = t.length;
    var incorrect = typedChars - correct;
    var minutes = elapsedSec > 0 ? elapsedSec / 60 : 0;
    var grossWpm = minutes > 0 ? (typedChars / 5) / minutes : 0;
    var accuracy = typedChars > 0 ? (correct / typedChars) * 100 : 100;
    var netWpm = grossWpm * (accuracy / 100);
    return {
      typedChars: typedChars,
      correctChars: correct,
      incorrectChars: incorrect,
      mistakes: incorrect,
      accuracy: Math.round(accuracy * 10) / 10,
      grossWpm: Math.round(grossWpm * 10) / 10,
      netWpm: Math.round(netWpm * 10) / 10
    };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { computeStats: computeStats };
  }
  if (typeof document === "undefined") return;

  var passages = global.TYPING_PASSAGES || [];
  var lang = "en";
  var durationMin = 2;
  var current = null;        /* chuna hua passage */
  var startedAt = null;      /* pehle akshar ka samay */
  var timerId = null;
  var finished = false;
  var lastTypedLen = 0;      /* char feedback incremental update ke liye */

  var passageListEl = document.getElementById("passageList");
  var passageEl = document.getElementById("passageText");
  var inputEl = document.getElementById("typingInput");
  var timerEl = document.getElementById("typingTimer");
  var liveEl = document.getElementById("liveStats");
  var resultPanel = document.getElementById("typingResult");
  var resultStats = document.getElementById("typingResultStats");
  var startNote = document.getElementById("typingNote");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function elapsedSec() {
    return startedAt ? (Date.now() - startedAt) / 1000 : 0;
  }

  /* ---- Passage chunna ---- */
  function renderPassageList() {
    var list = passages.filter(function (p) { return p.language === lang; });
    passageListEl.innerHTML = list.map(function (p) {
      var words = p.text.trim().split(/\s+/).length;
      var sel = current && current.id === p.id ? " selected" : "";
      return '<button type="button" class="dict-item' + sel + '" data-id="' + esc(p.id) + '">' +
        '<span><span class="t">' + esc(p.title) + '</span><br>' +
        '<span class="m">' + esc(p.category) + " · " + words + " shabd</span></span>" +
        '<span class="m">' + (lang === "hi" ? "Hindi" : "English") + "</span></button>";
    }).join("");
    passageListEl.querySelectorAll(".dict-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectPassage(btn.getAttribute("data-id"));
      });
    });
  }

  function selectPassage(id) {
    current = passages.filter(function (p) { return p.id === id; })[0] || null;
    resetTest();
    renderPassageList();
  }

  /* ---- Passage dikhana (feedback spans ke saath) ---- */
  function renderPassage() {
    if (!current) { passageEl.innerHTML = ""; return; }
    if (current.language === "hi") {
      /* Hindi: shabd-dar-shabd span */
      passageEl.innerHTML = current.text.split(" ").map(function (w, i) {
        return '<span class="tw" data-w="' + i + '">' + esc(w) + "</span>";
      }).join(" ");
    } else {
      /* English: akshar-dar-akshar span */
      passageEl.innerHTML = Array.from(current.text).map(function (ch, i) {
        return '<span class="tc" data-i="' + i + '">' + esc(ch) + "</span>";
      }).join("");
    }
    markCurrent();
  }

  function markCurrent() {
    if (!current) return;
    var typed = inputEl.value;
    if (current.language === "hi") {
      var typedWords = typed.length ? typed.split(" ") : [""];
      var curIdx = typedWords.length - 1;
      passageEl.querySelectorAll(".tw").forEach(function (el, i) {
        el.classList.toggle("current", i === curIdx && !finished);
      });
    } else {
      var idx = Array.from(typed).length;
      var prev = passageEl.querySelector(".tc.current");
      if (prev) prev.classList.remove("current");
      var el = passageEl.querySelector('.tc[data-i="' + idx + '"]');
      if (el && !finished) el.classList.add("current");
    }
  }

  function updateFeedback() {
    if (!current) return;
    var typed = inputEl.value;
    if (current.language === "hi") {
      var words = current.text.split(" ");
      var typedWords = typed.length ? typed.split(" ") : [""];
      passageEl.querySelectorAll(".tw").forEach(function (el, i) {
        el.classList.remove("ok", "bad");
        if (i < typedWords.length - 1) {
          el.classList.add(typedWords[i] === words[i] ? "ok" : "bad");
        } else if (i === typedWords.length - 1 && typedWords[i].length > 0) {
          /* chal raha shabd: abhi tak sahi ja raha hai ya nahi */
          if (words[i] && words[i].indexOf(typedWords[i]) !== 0) el.classList.add("bad");
        }
      });
    } else {
      var t = Array.from(typed);
      var p = Array.from(current.text);
      var from = Math.min(lastTypedLen, t.length);
      var to = Math.max(lastTypedLen, t.length);
      for (var i = from; i < to; i++) {
        var el = passageEl.querySelector('.tc[data-i="' + i + '"]');
        if (!el) continue;
        el.classList.remove("ok", "bad");
        if (i < t.length) el.classList.add(t[i] === p[i] ? "ok" : "bad");
      }
      lastTypedLen = t.length;
    }
    markCurrent();
  }

  function updateLive() {
    var remain = durationMin * 60 - elapsedSec();
    timerEl.textContent = fmtTime(startedAt ? remain : durationMin * 60);
    if (startedAt && !finished) {
      var s = computeStats(inputEl.value, current ? current.text : "", elapsedSec());
      liveEl.textContent = "Speed: " + s.netWpm + " WPM (net) · Accuracy: " + s.accuracy + "%";
    } else if (!finished) {
      liveEl.textContent = "Type karna shuru karte hi timer chalega";
    }
  }

  /* ---- Test chalana ---- */
  function resetTest() {
    finished = false;
    startedAt = null;
    lastTypedLen = 0;
    if (timerId) { clearInterval(timerId); timerId = null; }
    inputEl.value = "";
    inputEl.disabled = false;
    resultPanel.classList.add("hidden");
    renderPassage();
    updateLive();
    if (startNote) {
      startNote.textContent = current
        ? "Upar wala passage neeche type karo. Paste band hai — exam ki tarah khud type karna hoga."
        : "";
    }
  }

  function finishTest(reason) {
    if (finished || !current) return;
    finished = true;
    if (timerId) { clearInterval(timerId); timerId = null; }
    inputEl.disabled = true;
    markCurrent();
    var secs = Math.min(elapsedSec(), durationMin * 60);
    var s = computeStats(inputEl.value, current.text, secs);
    timerEl.textContent = fmtTime(durationMin * 60 - secs);
    liveEl.textContent = reason === "time" ? "Samay khatm!" :
      (reason === "complete" ? "Passage poora ho gaya!" : "Test khatm kiya gaya.");

    var accCls = s.accuracy >= 95 ? "good" : (s.accuracy >= 85 ? "warn" : "bad");
    resultStats.innerHTML = [
      { v: s.netWpm, k: "Net WPM", cls: "" },
      { v: s.grossWpm, k: "Gross WPM", cls: "" },
      { v: s.accuracy + "%", k: "Accuracy", cls: accCls },
      { v: s.correctChars, k: "Sahi Akshar", cls: "good" },
      { v: s.incorrectChars, k: "Galat Akshar", cls: s.incorrectChars ? "bad" : "good" },
      { v: s.mistakes, k: "Kul Galtiyaan", cls: "" }
    ].map(function (x) {
      return '<div class="stat ' + x.cls + '"><div class="v">' + esc(String(x.v)) +
             '</div><div class="k">' + esc(x.k) + "</div></div>";
    }).join("");
    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });

    if (global.StenoHistory) {
      global.StenoHistory.save({
        type: "typing",
        ts: Date.now(),
        passageId: current.id,
        title: current.title,
        category: current.category,
        language: current.language,
        durationMin: durationMin,
        grossWpm: s.grossWpm,
        netWpm: s.netWpm,
        typingWpm: s.netWpm,
        accuracy: s.accuracy,
        correctChars: s.correctChars,
        incorrectChars: s.incorrectChars,
        typedChars: s.typedChars
      });
    }
  }

  inputEl.addEventListener("paste", function (e) { e.preventDefault(); });
  inputEl.addEventListener("input", function () {
    if (finished || !current) return;
    if (!startedAt && inputEl.value.length > 0) {
      startedAt = Date.now();
      timerId = setInterval(function () {
        updateLive();
        if (elapsedSec() >= durationMin * 60) finishTest("time");
      }, 250);
    }
    /* Passage se zyada type na ho */
    var maxLen = Array.from(current.text).length;
    if (Array.from(inputEl.value).length > maxLen) {
      inputEl.value = Array.from(inputEl.value).slice(0, maxLen).join("");
    }
    updateFeedback();
    updateLive();
    if (Array.from(inputEl.value).length >= maxLen) finishTest("complete");
  });

  /* ---- Controls ---- */
  function wireToggle(rowId, attr, onPick) {
    var row = document.getElementById(rowId);
    if (!row) return;
    row.querySelectorAll(".speed-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        row.querySelectorAll(".speed-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        onPick(btn.getAttribute(attr));
      });
    });
  }

  wireToggle("typingLangRow", "data-lang", function (v) {
    lang = v;
    var first = passages.filter(function (p) { return p.language === lang; })[0];
    current = first || null;
    resetTest();
    renderPassageList();
  });

  wireToggle("durationRow", "data-min", function (v) {
    durationMin = parseInt(v, 10) || 2;
    resetTest();
  });

  document.getElementById("finishBtn").addEventListener("click", function () {
    if (startedAt) finishTest("manual");
  });
  document.getElementById("restartBtn").addEventListener("click", function () {
    resetTest();
    inputEl.focus();
  });
  document.getElementById("nextPassageBtn").addEventListener("click", function () {
    var list = passages.filter(function (p) { return p.language === lang; });
    if (!list.length) return;
    var idx = list.findIndex(function (p) { return current && p.id === current.id; });
    current = list[(idx + 1) % list.length];
    resetTest();
    renderPassageList();
    inputEl.focus();
  });

  /* Shuruaat: pehla English passage */
  current = passages.filter(function (p) { return p.language === "en"; })[0] || passages[0] || null;
  renderPassageList();
  resetTest();
})(typeof window !== "undefined" ? window : globalThis);
