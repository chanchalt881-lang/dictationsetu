/* Homepage dashboard: dictation search + original set cards. */
(function () {
  "use strict";

  var dictations = window.DICTATIONS || [];
  var setsApi = window.DictationSets;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function setCard(set, index) {
    var count = setsApi ? setsApi.count(dictations, set.id) : 0;
    return '<article class="card set-card tone-' + (index % 6) + '">' +
      '<div class="set-card-top"><span class="set-icon" aria-hidden="true">' + esc(set.short) + '</span>' +
      '<span class="set-count">' + count + ' dictations</span></div>' +
      '<h3>' + esc(set.name) + '</h3>' +
      '<p>' + esc(set.description) + '</p>' +
      '<p class="set-meta">' + esc(set.languageLabel) + ' · Mahila + Purush awaaz</p>' +
      '<a class="go" href="library.html?set=' + encodeURIComponent(set.id) + '">Practice karo →</a>' +
      '</article>';
  }

  function renderSets(elementId, ids) {
    var el = document.getElementById(elementId);
    if (!el || !setsApi) return;
    el.innerHTML = ids.map(function (id, index) {
      var set = setsApi.get(id);
      return set ? setCard(set, index) : "";
    }).join("");
  }

  renderSets("setGrid", ["exam-800", "exam-1000", "exam-500", "exam-400", "free", "court", "office", "general", "hindi", "long", "speed-builder"]);
  renderSets("englishSetGrid", ["english", "english-court", "english-office", "english-general", "english-long"]);
  renderSets("hindiSetGrid", ["hindi", "hindi-court", "hindi-office", "hindi-general", "hindi-long"]);

  var totalEl = document.getElementById("homeDictationCount");
  if (totalEl) totalEl.textContent = String(dictations.length);

  var form = document.getElementById("homeSearchForm");
  var input = document.getElementById("homeSearchInput");
  var results = document.getElementById("homeSearchResults");
  if (!form || !input || !results) return;

  function searchable(d) {
    return [d.title, d.category, d.exam, d.language === "hi" ? "Hindi हिंदी" : "English"]
      .join(" ").toLowerCase();
  }

  function find(query) {
    var q = query.trim().toLowerCase();
    if (!q) return [];
    return dictations.filter(function (d) {
      return searchable(d).indexOf(q) !== -1;
    }).slice(0, 6);
  }

  function renderResults() {
    var query = input.value;
    if (!query.trim()) {
      results.innerHTML = "";
      results.classList.add("hidden");
      return;
    }
    var found = find(query);
    results.classList.remove("hidden");
    if (!found.length) {
      results.innerHTML = '<p class="search-empty">Is naam se koi dictation nahi mili. Library me saari dictations dekho.</p>';
      return;
    }
    results.innerHTML = found.map(function (d) {
      var words = setsApi ? setsApi.wordCount(d) : 0;
      return '<a class="search-result" href="practice.html?d=' + encodeURIComponent(d.id) + '">' +
        '<span><strong>' + esc(d.title) + '</strong><small>' + esc(d.category) + ' · ' +
        (d.language === "hi" ? "Hindi" : "English") + ' · ' + words + ' shabd</small></span>' +
        '<span aria-hidden="true">→</span></a>';
    }).join("");
  }

  input.addEventListener("input", renderResults);
  input.addEventListener("focus", renderResults);
  document.addEventListener("click", function (event) {
    if (!form.contains(event.target)) results.classList.add("hidden");
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var query = input.value.trim();
    window.location.href = query
      ? "library.html?q=" + encodeURIComponent(query)
      : "library.html";
  });
})();
