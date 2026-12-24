/* Dictation library page logic — filter + cards */
(function () {
  "use strict";

  var dictations = window.DICTATIONS || [];
  var lang = "all";
  var cat = "all";

  /* URL se filter preset (homepage cards se aane par) */
  try {
    var params = new URLSearchParams(window.location.search);
    var pLang = params.get("lang");
    var pCat = params.get("cat");
    if (pLang === "en" || pLang === "hi") lang = pLang;
    var catMap = {
      court: "Court / Legal",
      office: "Office / Administrative",
      general: "General"
    };
    if (pCat && catMap[pCat]) cat = catMap[pCat];
  } catch (e) { /* purana browser — filter default rahega */ }

  var grid = document.getElementById("libGrid");
  var countEl = document.getElementById("libCount");
  var emptyEl = document.getElementById("libEmpty");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmtDuration(sec) {
    if (!sec) return "";
    var m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s + " min";
  }

  function render() {
    var list = dictations.filter(function (d) {
      return (lang === "all" || d.language === lang) &&
             (cat === "all" || d.category === cat);
    });

    countEl.textContent = list.length + " dictation" + (list.length === 1 ? "" : "s") +
      " dikh rahi hain (kul " + dictations.length + ").";
    emptyEl.classList.toggle("hidden", list.length > 0);

    grid.innerHTML = list.map(function (d) {
      var words = window.StenoChecker.tokenize(d.text).length;
      var dur = d.voices && d.voices.female ? d.voices.female.durationSec : null;
      var isLong = words >= 350;
      return '<div class="card lib-card">' +
        '<span class="tag">' + esc(d.category) + "</span>" +
        (isLong ? '<span class="tag tag-long">Lamba Dictation</span>' : "") +
        "<h3>" + esc(d.title) + "</h3>" +
        '<p class="lib-meta">' + esc(d.exam) + " · " +
          (d.language === "hi" ? "Hindi" : "English") + " · " +
          words + " shabd" + (dur ? " · lagbhag " + fmtDuration(dur) : "") + "</p>" +
        '<a class="go" href="practice.html?d=' + encodeURIComponent(d.id) + '">Practice karo →</a>' +
        "</div>";
    }).join("");
  }

  function wireRow(rowId, attr, set) {
    var row = document.getElementById(rowId);
    row.querySelectorAll(".filter-btn").forEach(function (btn) {
      if (btn.getAttribute(attr) === set()) btn.classList.add("active");
      else btn.classList.remove("active");
      btn.addEventListener("click", function () {
        row.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        set(btn.getAttribute(attr));
        render();
      });
    });
  }

  wireRow("langRow", "data-lang", function (v) {
    if (v !== undefined) lang = v;
    return lang;
  });
  wireRow("catRow", "data-cat", function (v) {
    if (v !== undefined) cat = v;
    return cat;
  });

  render();
})();
