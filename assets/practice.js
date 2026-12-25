/* Practice page logic */
(function () {
  "use strict";

  var dictations = window.DICTATIONS || [];
  var selected = dictations[0] || null;

  /* Library se aane par ?d=<id> wali dictation pehle se chuni hui milegi */
  try {
    var wanted = new URLSearchParams(window.location.search).get("d");
    if (wanted) {
      var found = dictations.filter(function (d) { return d.id === wanted; })[0];
      if (found) selected = found;
    }
  } catch (e) { /* purana browser — pehli dictation default rahegi */ }
  var targetWpm = 100;
  var voice = "female"; /* "female" (Mahila) ya "male" (Purush) */

  function currentAudio(d) {
    return (d.voices && (d.voices[voice] || d.voices.female)) || { audio: d.audio, baseWpm: d.baseWpm };
  }

  var listEl = document.getElementById("dictList");
  var player = document.getElementById("player");
  var speedNote = document.getElementById("speedNote");
  var textarea = document.getElementById("transcription");
  var timerEl = document.getElementById("timer");
  var wordCountEl = document.getElementById("wordCount");
  var resultPanel = document.getElementById("resultPanel");

  /* ---------- Dictation list ---------- */
  function renderList() {
    listEl.innerHTML = "";
    dictations.forEach(function (d) {
      var words = window.StenoChecker.tokenize(d.text).length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dict-item" + (selected && selected.id === d.id ? " selected" : "");
      btn.innerHTML =
        '<span><span class="t"></span><br><span class="m"></span></span>' +
        '<span class="m"></span>';
      btn.querySelector(".t").textContent = d.title;
      btn.querySelectorAll(".m")[0].textContent = d.category + " · " + d.exam;
      btn.querySelectorAll(".m")[1].textContent = words + " shabd · asli speed " + currentAudio(d).baseWpm + " WPM";
      btn.addEventListener("click", function () { selectDictation(d); });
      listEl.appendChild(btn);
    });
  }

  function selectDictation(d) {
    selected = d;
    renderList();
    player.src = currentAudio(d).audio;
    applySpeed();
    resetTyping();
    resultPanel.classList.add("hidden");
  }

  /* ---------- Speed ---------- */
  function applySpeed() {
    if (!selected) return;
    var baseWpm = currentAudio(selected).baseWpm;
    var rate = targetWpm / baseWpm;
    player.playbackRate = rate;
    if ("preservesPitch" in player) player.preservesPitch = true;
    if ("mozPreservesPitch" in player) player.mozPreservesPitch = true;
    if ("webkitPreservesPitch" in player) player.webkitPreservesPitch = true;
    speedNote.textContent =
      "Audio ki asli (recorded) speed " + baseWpm + " WPM hai. " +
      targetWpm + " WPM par chalane ke liye player ki speed " + rate.toFixed(2) + "× kar di gayi hai (awaaz ki pitch wahi rahegi).";
  }

  /* ---------- Awaaz (Mahila / Purush) ---------- */
  document.querySelectorAll(".voice-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".voice-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      voice = btn.getAttribute("data-voice");
      renderList();
      if (selected) {
        player.src = currentAudio(selected).audio;
        applySpeed();
      }
    });
  });

  document.querySelectorAll(".speed-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".speed-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      targetWpm = parseInt(btn.getAttribute("data-wpm"), 10);
      applySpeed();
    });
  });

  /* ---------- Timer + word count ---------- */
  var startTime = null;
  var timerInterval = null;

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function elapsedSec() {
    return startTime ? (Date.now() - startTime) / 1000 : 0;
  }
  function resetTyping() {
    textarea.value = "";
    startTime = null;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerEl.textContent = "00:00";
    wordCountEl.textContent = "0 shabd";
  }

  textarea.addEventListener("input", function () {
    if (!startTime && textarea.value.trim().length > 0) {
      startTime = Date.now();
      timerInterval = setInterval(function () {
        timerEl.textContent = fmtTime(elapsedSec());
      }, 250);
    }
    var count = window.StenoChecker.tokenize(textarea.value).length;
    wordCountEl.textContent = count + " shabd";
  });

  document.getElementById("resetBtn").addEventListener("click", function () {
    resetTyping();
    resultPanel.classList.add("hidden");
    textarea.focus();
  });

  /* ---------- Result ---------- */
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  document.getElementById("submitBtn").addEventListener("click", function () {
    if (!selected) return;
    if (!textarea.value.trim()) {
      alert("Pehle transcription type karo, phir result dekho.");
      textarea.focus();
      return;
    }
    if (timerInterval) clearInterval(timerInterval);
    var secs = elapsedSec();
    var r = window.StenoChecker.checkTranscription(selected.text, textarea.value);
    var wpm = window.StenoChecker.typedWpm(r.typedWords, secs);

    var stats = [
      { v: r.accuracy + "%", k: "Accuracy", cls: r.accuracy >= 95 ? "good" : (r.accuracy >= 85 ? "warn" : "bad") },
      { v: wpm, k: "Typing Speed (WPM)", cls: "" },
      { v: r.correct + " / " + r.originalWords, k: "Sahi Shabd", cls: "good" },
      { v: r.omissions, k: "Chhoote Shabd", cls: r.omissions ? "bad" : "good" },
      { v: r.additions, k: "Extra Shabd", cls: r.additions ? "bad" : "good" },
      { v: r.spelling, k: "Spelling Galtiyaan", cls: r.spelling ? "warn" : "good" },
      { v: fmtTime(secs), k: "Typing Time", cls: "" }
    ];
    document.getElementById("resultStats").innerHTML = stats.map(function (s) {
      return '<div class="stat ' + s.cls + '"><div class="v">' + esc(String(s.v)) +
             '</div><div class="k">' + esc(s.k) + "</div></div>";
    }).join("");

    var html = r.ops.map(function (op) {
      if (op.type === "correct") return esc(op.original);
      if (op.type === "omission") return '<span class="omission" title="Ye shabd chhoot gaya">' + esc(op.original) + "</span>";
      if (op.type === "addition") return '<span class="addition" title="Ye extra shabd likha gaya">' + esc(op.typed) + "</span>";
      /* spelling */
      return '<span class="spelling" title="Spelling galti">' + esc(op.typed) +
             '</span> <span class="fix">(' + esc(op.original) + ")</span>";
    }).join(" ");
    document.getElementById("review").innerHTML = html;

    /* Attempt history me save karo (browser localStorage) */
    if (window.StenoHistory) {
      window.StenoHistory.save({
        ts: Date.now(),
        dictationId: selected.id,
        title: selected.title,
        category: selected.category,
        language: selected.language,
        voice: voice,
        speedWpm: targetWpm,
        accuracy: r.accuracy,
        typingWpm: wpm,
        omissions: r.omissions,
        additions: r.additions,
        spelling: r.spelling,
        correct: r.correct,
        originalWords: r.originalWords
      });
    }

    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Init ---------- */
  renderList();
  if (selected) {
    player.src = currentAudio(selected).audio;
    applySpeed();
    var selBtn = listEl.querySelector(".dict-item.selected");
    if (selBtn && selBtn.scrollIntoView) selBtn.scrollIntoView({ block: "nearest" });
  }
})();
