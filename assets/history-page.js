/* History page logic — summary + attempts list (newest first) */
(function () {
  "use strict";

  var listEl = document.getElementById("historyList");
  var emptyEl = document.getElementById("historyEmpty");
  var summaryEl = document.getElementById("summaryStats");
  var clearBtn = document.getElementById("clearBtn");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) +
      ", " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  }

  function render() {
    var attempts = window.StenoHistory.all().slice().reverse(); /* newest first */

    if (!attempts.length) {
      summaryEl.innerHTML =
        '<div class="stat"><div class="v">0</div><div class="k">Kul Attempts</div></div>' +
        '<div class="stat"><div class="v">—</div><div class="k">Average Accuracy</div></div>' +
        '<div class="stat"><div class="v">—</div><div class="k">Best Accuracy</div></div>';
      listEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      clearBtn.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    clearBtn.classList.remove("hidden");

    var total = attempts.length;
    var avg = attempts.reduce(function (s, a) { return s + (a.accuracy || 0); }, 0) / total;
    var best = Math.max.apply(null, attempts.map(function (a) { return a.accuracy || 0; }));
    var avgWpm = attempts.reduce(function (s, a) { return s + (a.typingWpm || 0); }, 0) / total;

    summaryEl.innerHTML = [
      { v: total, k: "Kul Attempts", cls: "" },
      { v: (Math.round(avg * 10) / 10) + "%", k: "Average Accuracy", cls: avg >= 95 ? "good" : (avg >= 85 ? "warn" : "bad") },
      { v: best + "%", k: "Best Accuracy", cls: "good" },
      { v: Math.round(avgWpm * 10) / 10, k: "Average Typing WPM", cls: "" }
    ].map(function (s) {
      return '<div class="stat ' + s.cls + '"><div class="v">' + esc(String(s.v)) +
             '</div><div class="k">' + esc(s.k) + "</div></div>";
    }).join("");

    listEl.innerHTML = attempts.map(function (a) {
      var accCls = a.accuracy >= 95 ? "good" : (a.accuracy >= 85 ? "warn" : "bad");
      if (a.type === "typing") {
        return '<div class="history-item">' +
          '<div class="history-main">' +
            '<div class="t">' + esc(a.title || "Typing Test") +
              '<span class="kind-tag">Typing Test</span></div>' +
            '<div class="m">' + esc(fmtDate(a.ts)) +
              " · " + (a.language === "hi" ? "Hindi" : "English") +
              " · " + esc(a.durationMin) + " minute" +
              " · Net: " + esc(a.netWpm) + " WPM" +
              " · Gross: " + esc(a.grossWpm) + " WPM</div>" +
            '<div class="m">Sahi akshar: ' + esc(a.correctChars) +
              " · Galat akshar: " + esc(a.incorrectChars) +
              " · Kul type: " + esc(a.typedChars) + "</div>" +
          "</div>" +
          '<div class="history-acc ' + accCls + '">' + esc(a.accuracy) + "%</div>" +
          "</div>";
      }
      if (a.type === "custom") {
        return '<div class="history-item">' +
          '<div class="history-main">' +
            '<div class="t">' + esc(a.title || "Custom Dictation") +
              '<span class="kind-tag">Custom Dictation</span></div>' +
            '<div class="m">' + esc(fmtDate(a.ts)) +
              " · " + (a.language === "hi" ? "Hindi" : "English") +
              " · Awaaz: " + (a.voice === "male" ? "Purush" : "Mahila") +
              " · Speed: " + esc(a.speedWpm) + " WPM" +
              " · Typing: " + esc(a.typingWpm) + " WPM</div>" +
            '<div class="m">Chhoote: ' + esc(a.omissions) +
              " · Extra: " + esc(a.additions) +
              " · Spelling: " + esc(a.spelling) +
              " · Sahi: " + esc(a.correct) + "/" + esc(a.originalWords) + "</div>" +
          "</div>" +
          '<div class="history-acc ' + accCls + '">' + esc(a.accuracy) + "%</div>" +
          "</div>";
      }
      return '<div class="history-item">' +
        '<div class="history-main">' +
          '<div class="t">' + esc(a.title || a.dictationId || "Dictation") +
            '<span class="kind-tag">Dictation</span></div>' +
          '<div class="m">' + esc(fmtDate(a.ts)) +
            " · Awaaz: " + (a.voice === "male" ? "Purush" : "Mahila") +
            " · Speed: " + esc(a.speedWpm) + " WPM" +
            " · Typing: " + esc(a.typingWpm) + " WPM</div>" +
          '<div class="m">Chhoote: ' + esc(a.omissions) +
            " · Extra: " + esc(a.additions) +
            " · Spelling: " + esc(a.spelling) +
            " · Sahi: " + esc(a.correct) + "/" + esc(a.originalWords) + "</div>" +
        "</div>" +
        '<div class="history-acc ' + accCls + '">' + esc(a.accuracy) + "%</div>" +
        "</div>";
    }).join("");
  }

  clearBtn.addEventListener("click", function () {
    if (window.confirm("Poori history saaf kar dein? Ye wapas nahi aayegi.")) {
      window.StenoHistory.clear();
      render();
    }
  });

  render();
})();
