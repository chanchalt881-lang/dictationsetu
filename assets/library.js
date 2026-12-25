/* Dictation library: set view + search + language/category filters. */
(function () {
  "use strict";

  var dictations = window.DICTATIONS || [];
  var setsApi = window.DictationSets;
  var lang = "all";
  var cat = "all";
  var setId = "";
  var query = "";

  try {
    var params = new URLSearchParams(window.location.search);
    var pLang = params.get("lang");
    var pCat = params.get("cat");
    var pSet = params.get("set");
    var pQuery = params.get("q");
    if (pLang === "en" || pLang === "hi") lang = pLang;
    var catMap = {
      court: "Court / Legal",
      office: "Office / Administrative",
      general: "General"
    };
    if (pCat && catMap[pCat]) cat = catMap[pCat];
    if (pSet && setsApi && setsApi.get(pSet)) setId = pSet;
    if (pQuery) query = pQuery;
  } catch (e) { /* purana browser — default filters rahenge */ }

  var grid = document.getElementById("libGrid");
  var countEl = document.getElementById("libCount");
  var emptyEl = document.getElementById("libEmpty");
  var searchEl = document.getElementById("libSearch");
  var setBanner = document.getElementById("setBanner");
  var setTitle = document.getElementById("setTitle");
  var setDescription = document.getElementById("setDescription");
  var clearSetBtn = document.getElementById("clearSetBtn");

  if (searchEl) searchEl.value = query;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function fmtDuration(sec) {
    if (!sec) return "";
    var m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s + " min";
  }

  function matchesQuery(d) {
    var q = query.trim().toLowerCase();
    if (!q) return true;
    var haystack = [d.title, d.category, d.exam,
      d.language === "hi" ? "Hindi हिंदी" : "English"].join(" ").toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function renderSetBanner() {
    var set = setId && setsApi ? setsApi.get(setId) : null;
    if (!setBanner) return;
    if (!set) {
      setBanner.classList.add("hidden");
      return;
    }
    setBanner.classList.remove("hidden");
    setTitle.textContent = set.name;
    setDescription.textContent = set.description + " Is set me " +
      setsApi.count(dictations, set.id) + " dictations hain (" + set.languageLabel + ").";
  }

  function render() {
    var base = setId && setsApi ? setsApi.filter(dictations, setId) : dictations;
    var list = base.filter(function (d) {
      return (lang === "all" || d.language === lang) &&
        (cat === "all" || d.category === cat) && matchesQuery(d);
    });

    countEl.textContent = list.length + " dictation" + (list.length === 1 ? "" : "s") +
      " dikh rahi hain (kul " + dictations.length + ").";
    emptyEl.classList.toggle("hidden", list.length > 0);
    renderSetBanner();

    grid.innerHTML = list.map(function (d) {
      var words = setsApi ? setsApi.wordCount(d) :
        window.StenoChecker.tokenize(d.text).length;
      var dur = d.voices && d.voices.female ? d.voices.female.durationSec : null;
      var isLong = words >= 400;
      return '<article class="card lib-card">' +
        '<div><span class="tag">' + esc(d.category) + "</span>" +
        (isLong ? '<span class="tag tag-long">Lamba Dictation</span>' : "") + "</div>" +
        "<h3>" + esc(d.title) + "</h3>" +
        '<p class="lib-meta">' + esc(d.exam) + " · " +
          (d.language === "hi" ? "Hindi" : "English") + " · " +
          words + " shabd" + (dur ? " · lagbhag " + fmtDuration(dur) : "") + "</p>" +
        '<a class="go" href="practice.html?d=' + encodeURIComponent(d.id) + '">Practice karo →</a>' +
        "</article>";
    }).join("");
  }

  function wireRow(rowId, attr, get, set) {
    var row = document.getElementById(rowId);
    if (!row) return;
    row.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute(attr) === get());
      btn.addEventListener("click", function () {
        row.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        set(btn.getAttribute(attr));
        render();
      });
    });
  }

  wireRow("langRow", "data-lang", function () { return lang; }, function (v) { lang = v; });
  wireRow("catRow", "data-cat", function () { return cat; }, function (v) { cat = v; });

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      query = searchEl.value;
      render();
    });
  }
  if (clearSetBtn) {
    clearSetBtn.addEventListener("click", function () {
      setId = "";
      render();
    });
  }

  render();
})();
