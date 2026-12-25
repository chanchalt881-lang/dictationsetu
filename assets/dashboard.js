/* Dashboard — bina login ke isi browser ki localStorage history se.
   Login launch hone par yehi summary account ke saath sync hogi. */
(function () {
  "use strict";

  var attempts = window.StenoHistory ? window.StenoHistory.all() : [];
  var dictations = window.DICTATIONS || [];
  var byId = {};
  dictations.forEach(function (d) { byId[d.id] = d; });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function categoryOf(a) {
    if (a.category) return a.category;
    if (a.type === "custom") return "Custom";
    if (a.dictationId && byId[a.dictationId]) return byId[a.dictationId].category;
    if (a.type === "typing") return "Typing";
    return "Dictation";
  }

  function kindOf(a) {
    if (a.type === "typing") return "Typing Test";
    if (a.type === "custom") return "Custom Dictation";
    return "Dictation";
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) +
      ", " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  }

  function round1(n) { return Math.round(n * 10) / 10; }

  var statsEl = document.getElementById("dashboardStats");
  var todayEl = document.getElementById("dashboardToday");
  var weakEl = document.getElementById("dashboardWeak");
  var recentEl = document.getElementById("dashboardRecent");
  var emptyEl = document.getElementById("dashboardEmpty");

  if (!attempts.length) {
    statsEl.innerHTML = [
      ["0", "Kul Attempts"], ["—", "Average Accuracy"],
      ["—", "Best Accuracy"], ["0", "Aaj Ki Practice"]
    ].map(function (s) {
      return '<div class="stat"><div class="v">' + s[0] + '</div><div class="k">' + s[1] + "</div></div>";
    }).join("");
    todayEl.innerHTML = "<h2>Aaj Ki Practice</h2><p class=\"note\">Aaj abhi koi attempt save nahi hai. Ek chhoti dictation se shuruaat karo.</p>";
    weakEl.innerHTML = "<h2>Kamzor Category</h2><p class=\"note\">Kuch attempts ke baad yahan dikhega ki kis category me sabse zyada dhyaan dena hai.</p>";
    recentEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");
  var total = attempts.length;
  var avg = attempts.reduce(function (s, a) { return s + (Number(a.accuracy) || 0); }, 0) / total;
  var best = Math.max.apply(null, attempts.map(function (a) { return Number(a.accuracy) || 0; }));
  var avgWpm = attempts.reduce(function (s, a) { return s + (Number(a.typingWpm) || 0); }, 0) / total;

  var now = new Date();
  var todayAttempts = attempts.filter(function (a) {
    var d = new Date(a.ts);
    return d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  });
  var todayAvg = todayAttempts.length
    ? todayAttempts.reduce(function (s, a) { return s + (Number(a.accuracy) || 0); }, 0) / todayAttempts.length
    : 0;

  statsEl.innerHTML = [
    { v: total, k: "Kul Attempts", cls: "" },
    { v: round1(avg) + "%", k: "Average Accuracy", cls: avg >= 95 ? "good" : (avg >= 85 ? "warn" : "bad") },
    { v: round1(best) + "%", k: "Best Accuracy", cls: "good" },
    { v: todayAttempts.length, k: "Aaj Ki Practice", cls: todayAttempts.length ? "good" : "warn" },
    { v: round1(avgWpm), k: "Average Typing WPM", cls: "" }
  ].map(function (s) {
    return '<div class="stat ' + s.cls + '"><div class="v">' + esc(String(s.v)) +
      '</div><div class="k">' + esc(s.k) + "</div></div>";
  }).join("");

  todayEl.innerHTML = "<h2>Aaj Ki Practice</h2>" + (todayAttempts.length
    ? '<p class="dashboard-big">' + todayAttempts.length + ' attempt' + (todayAttempts.length === 1 ? "" : "s") + "</p>" +
      '<p class="note">Aaj ki average accuracy ' + round1(todayAvg) + '% hai. Roz thodi practice hi speed ko sthir banati hai.</p>'
    : '<p class="note">Aaj abhi practice save nahi hai. Speed Builder Set se ek chhoti dictation kar lo.</p>' +
      '<a class="go" href="library.html?set=speed-builder">Speed Builder kholo →</a>');

  var groups = {};
  attempts.forEach(function (a) {
    var cat = categoryOf(a);
    if (!groups[cat]) groups[cat] = { total: 0, sum: 0 };
    groups[cat].total++;
    groups[cat].sum += Number(a.accuracy) || 0;
  });
  var weak = Object.keys(groups).map(function (cat) {
    return { category: cat, total: groups[cat].total, avg: groups[cat].sum / groups[cat].total };
  }).sort(function (a, b) {
    return a.avg - b.avg || b.total - a.total;
  })[0];

  var setLinks = {
    "Court / Legal": "library.html?set=court",
    "Office / Administrative": "library.html?set=office",
    "General": "library.html?set=general",
    "Custom": "custom.html",
    "Typing": "typing.html"
  };
  weakEl.innerHTML = "<h2>Kamzor Category</h2>" +
    '<p class="dashboard-big">' + esc(weak.category) + "</p>" +
    '<p class="note">Is category me ' + weak.total + " attempt" + (weak.total === 1 ? "" : "s") +
    " ki average accuracy " + round1(weak.avg) + "% hai — sabse kam. Agli practice yahin se rakho.</p>" +
    '<a class="go" href="' + (setLinks[weak.category] || "library.html") + '">Isi category ki practice karo →</a>';

  recentEl.innerHTML = attempts.slice().reverse().slice(0, 5).map(function (a) {
    var acc = Number(a.accuracy) || 0;
    var cls = acc >= 95 ? "good" : (acc >= 85 ? "warn" : "bad");
    return '<div class="history-item"><div class="history-main">' +
      '<div class="t">' + esc(a.title || kindOf(a)) +
      '<span class="kind-tag">' + esc(kindOf(a)) + "</span></div>" +
      '<div class="m">' + esc(fmtDate(a.ts)) + " · " + esc(categoryOf(a)) +
      " · " + (a.language === "hi" ? "Hindi" : "English") +
      (a.typingWpm ? " · Typing " + esc(a.typingWpm) + " WPM" : "") + "</div></div>" +
      '<div class="history-acc ' + cls + '">' + esc(round1(acc)) + "%</div></div>";
  }).join("");
})();
