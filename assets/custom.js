/* Custom Dictation: student ka apna text, browser speechSynthesis se sunao,
   phir existing checker se transcription result do. */
(function () {
  "use strict";

  var sourceEl = document.getElementById("customText");
  var sourceCountEl = document.getElementById("customWordCount");
  var estimateEl = document.getElementById("customEstimate");
  var statusEl = document.getElementById("speechStatus");
  var playBtn = document.getElementById("customPlayBtn");
  var pauseBtn = document.getElementById("customPauseBtn");
  var stopBtn = document.getElementById("customStopBtn");
  var transcriptionEl = document.getElementById("customTranscription");
  var timerEl = document.getElementById("customTimer");
  var typedCountEl = document.getElementById("customTypedCount");
  var submitBtn = document.getElementById("customSubmitBtn");
  var resetBtn = document.getElementById("customResetBtn");
  var resultPanel = document.getElementById("customResultPanel");

  var language = "auto"; /* auto | en | hi */
  var voicePref = "female";
  var targetWpm = 80;
  var speaking = false;
  var paused = false;
  var utteranceQueue = [];
  var startTime = null;
  var timerInterval = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function words(text) {
    return window.StenoChecker ? window.StenoChecker.tokenize(text).length : 0;
  }

  function detectedLanguage(text) {
    var devanagari = (text.match(/[\u0900-\u097F]/g) || []).length;
    var latin = (text.match(/[A-Za-z]/g) || []).length;
    return devanagari > latin ? "hi" : "en";
  }

  function effectiveLanguage() {
    return language === "auto" ? detectedLanguage(sourceEl.value) : language;
  }

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function updateSourceMeta() {
    var count = words(sourceEl.value);
    sourceCountEl.textContent = count + " shabd";
    if (count) {
      var minutes = count / targetWpm;
      estimateEl.textContent = "Lagbhag " + fmtTime(minutes * 60) + " minute lagega (" + targetWpm + " WPM par, browser awaaz ke hisab se thoda farak ho sakta hai).";
    } else {
      estimateEl.textContent = "Text paste karte hi shabd gin liye jayenge.";
    }
  }

  function wireChoice(selector, attr, setter) {
    document.querySelectorAll(selector).forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(selector).forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        setter(btn.getAttribute(attr));
        updateSourceMeta();
      });
    });
  }

  wireChoice(".custom-lang-btn", "data-lang", function (v) { language = v; });
  wireChoice(".custom-voice-btn", "data-voice", function (v) { voicePref = v; });
  wireChoice(".custom-speed-btn", "data-wpm", function (v) { targetWpm = parseInt(v, 10) || 80; });
  sourceEl.addEventListener("input", updateSourceMeta);

  function voiceScore(voice, lang) {
    var name = (voice.name || "").toLowerCase();
    var voiceLang = (voice.lang || "").toLowerCase().replace("_", "-");
    var score = 0;
    if (voiceLang.indexOf(lang) === 0) score += 40;
    if (lang === "en" && voiceLang === "en-in") score += 25;
    if (lang === "hi" && voiceLang === "hi-in") score += 25;
    if (voice.localService) score += 3;

    var femaleHints = ["female", "woman", "zira", "aria", "jenny", "samantha", "veena", "heera", "kalpana", "lekha", "priya", "swara", "neerja"];
    var maleHints = ["male", "man", "david", "guy", "christopher", "ravi", "hemant", "madhur", "prabhat", "kunal"];
    var hints = voicePref === "female" ? femaleHints : maleHints;
    var opposite = voicePref === "female" ? maleHints : femaleHints;
    hints.forEach(function (h) { if (name.indexOf(h) !== -1) score += 18; });
    opposite.forEach(function (h) { if (name.indexOf(h) !== -1) score -= 18; });
    return score;
  }

  function chooseVoice(lang) {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    var ranked = voices.slice().sort(function (a, b) {
      return voiceScore(b, lang) - voiceScore(a, lang);
    });
    return ranked[0] || null;
  }

  function splitChunks(text) {
    var clean = text.replace(/\s+/g, " ").trim();
    var sentences = clean.match(/[^.!?।]+[.!?।]?/g) || [clean];
    var chunks = [];
    var current = "";
    sentences.forEach(function (sentence) {
      sentence = sentence.trim();
      if (!sentence) return;
      if ((current + " " + sentence).trim().length > 180 && current) {
        chunks.push(current.trim());
        current = sentence;
      } else {
        current = (current + " " + sentence).trim();
      }
      while (current.length > 220) {
        var cut = current.lastIndexOf(" ", 220);
        if (cut < 80) cut = 220;
        chunks.push(current.slice(0, cut).trim());
        current = current.slice(cut).trim();
      }
    });
    if (current) chunks.push(current);
    return chunks;
  }

  function setSpeechButtons() {
    playBtn.disabled = speaking && !paused;
    pauseBtn.disabled = !speaking;
    stopBtn.disabled = !speaking;
    pauseBtn.textContent = paused ? "Dobara Chalao" : "Roko (Pause)";
    playBtn.textContent = speaking ? "Bol Raha Hai…" : "Dictation Suno";
  }

  function finishSpeech(message) {
    speaking = false;
    paused = false;
    utteranceQueue = [];
    statusEl.textContent = message;
    setSpeechButtons();
  }

  function speakNext() {
    if (!utteranceQueue.length) {
      finishSpeech("Dictation poori ho gayi. Ab shorthand dekh kar transcription type karo.");
      return;
    }
    var chunk = utteranceQueue.shift();
    var lang = effectiveLanguage();
    var utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = lang === "hi" ? "hi-IN" : "en-IN";
    /* Aam browser TTS lagbhag 150 WPM ko rate 1.0 manta hai;
       isliye target WPM ko usi hisab se map kiya gaya hai. */
    utterance.rate = Math.max(0.35, Math.min(1.15, targetWpm / 150));
    utterance.pitch = voicePref === "female" ? 1.05 : 0.92;
    var chosen = chooseVoice(lang);
    if (chosen) utterance.voice = chosen;
    utterance.onend = function () {
      if (speaking && !paused) speakNext();
    };
    utterance.onerror = function () {
      if (speaking) finishSpeech("Browser awaaz me dikkat aayi. Dobara Suno dabao ya dusra browser try karo.");
    };
    window.speechSynthesis.speak(utterance);
  }

  playBtn.addEventListener("click", function () {
    var text = sourceEl.value.trim();
    if (words(text) < 5) {
      alert("Pehle kam se kam 5 shabdon ka dictation text paste karo.");
      sourceEl.focus();
      return;
    }
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      statusEl.textContent = "Is browser me bolne wali awaaz (speech synthesis) uplabdh nahi hai. Chrome ya Edge me try karo.";
      return;
    }
    window.speechSynthesis.cancel();
    utteranceQueue = splitChunks(text);
    speaking = true;
    paused = false;
    var lang = effectiveLanguage();
    var chosen = chooseVoice(lang);
    statusEl.textContent = "Dictation chal rahi hai — " + targetWpm + " WPM ke aas-paas, " +
      (voicePref === "female" ? "mahila" : "purush") + " awaaz ki pasand ke saath" +
      (chosen ? " (" + chosen.name + ")." : ". Browser ki default awaaz use hogi.");
    setSpeechButtons();
    /* Kuch browsers me voices der se load hoti hain; chhota sa intezaar. */
    window.setTimeout(function () { if (speaking) speakNext(); }, 60);
  });

  pauseBtn.addEventListener("click", function () {
    if (!("speechSynthesis" in window) || !speaking) return;
    if (paused) {
      window.speechSynthesis.resume();
      paused = false;
      statusEl.textContent = "Dictation dobara chal rahi hai.";
    } else {
      window.speechSynthesis.pause();
      paused = true;
      statusEl.textContent = "Dictation roki hui hai. Dobara Chalao dabakar aage badho.";
    }
    setSpeechButtons();
  });

  stopBtn.addEventListener("click", function () {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    finishSpeech("Dictation band kar di gayi. Chaho to Dobara Suno dabao.");
  });

  window.addEventListener("beforeunload", function () {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  if ("speechSynthesis" in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = function () { /* voices cache refresh */ };
  }

  function elapsedSec() {
    return startTime ? (Date.now() - startTime) / 1000 : 0;
  }

  function resetTyping() {
    transcriptionEl.value = "";
    startTime = null;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerEl.textContent = "00:00";
    typedCountEl.textContent = "0 shabd";
  }

  transcriptionEl.addEventListener("input", function () {
    if (!startTime && transcriptionEl.value.trim()) {
      startTime = Date.now();
      timerInterval = setInterval(function () {
        timerEl.textContent = fmtTime(elapsedSec());
      }, 250);
    }
    typedCountEl.textContent = words(transcriptionEl.value) + " shabd";
  });

  resetBtn.addEventListener("click", function () {
    resetTyping();
    resultPanel.classList.add("hidden");
    transcriptionEl.focus();
  });

  submitBtn.addEventListener("click", function () {
    var original = sourceEl.value.trim();
    if (words(original) < 5) {
      alert("Pehle upar dictation text paste karo.");
      sourceEl.focus();
      return;
    }
    if (!transcriptionEl.value.trim()) {
      alert("Pehle transcription type karo, phir result dekho.");
      transcriptionEl.focus();
      return;
    }
    if (timerInterval) clearInterval(timerInterval);
    var secs = elapsedSec();
    var result = window.StenoChecker.checkTranscription(original, transcriptionEl.value);
    var wpm = window.StenoChecker.typedWpm(result.typedWords, secs);
    var stats = [
      { v: result.accuracy + "%", k: "Accuracy", cls: result.accuracy >= 95 ? "good" : (result.accuracy >= 85 ? "warn" : "bad") },
      { v: wpm, k: "Typing Speed (WPM)", cls: "" },
      { v: result.correct + " / " + result.originalWords, k: "Sahi Shabd", cls: "good" },
      { v: result.omissions, k: "Chhoote Shabd", cls: result.omissions ? "bad" : "good" },
      { v: result.additions, k: "Extra Shabd", cls: result.additions ? "bad" : "good" },
      { v: result.spelling, k: "Spelling Galtiyaan", cls: result.spelling ? "warn" : "good" },
      { v: fmtTime(secs), k: "Typing Time", cls: "" }
    ];
    document.getElementById("customResultStats").innerHTML = stats.map(function (s) {
      return '<div class="stat ' + s.cls + '"><div class="v">' + esc(String(s.v)) +
        '</div><div class="k">' + esc(s.k) + "</div></div>";
    }).join("");

    document.getElementById("customReview").innerHTML = result.ops.map(function (op) {
      if (op.type === "correct") return esc(op.original);
      if (op.type === "omission") return '<span class="omission" title="Ye shabd chhoot gaya">' + esc(op.original) + "</span>";
      if (op.type === "addition") return '<span class="addition" title="Ye extra shabd likha gaya">' + esc(op.typed) + "</span>";
      return '<span class="spelling" title="Spelling galti">' + esc(op.typed) +
        '</span> <span class="fix">(' + esc(op.original) + ")</span>";
    }).join(" ");

    if (window.StenoHistory) {
      window.StenoHistory.save({
        type: "custom",
        ts: Date.now(),
        title: "Custom Dictation",
        category: "Custom",
        language: effectiveLanguage(),
        voice: voicePref,
        speedWpm: targetWpm,
        accuracy: result.accuracy,
        typingWpm: wpm,
        omissions: result.omissions,
        additions: result.additions,
        spelling: result.spelling,
        correct: result.correct,
        originalWords: result.originalWords
      });
    }

    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  updateSourceMeta();
  setSpeechButtons();
})();
