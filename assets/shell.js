/* App-shell behavior: mobile sidebar drawer + active navigation. */
(function () {
  "use strict";

  var toggle = document.getElementById("sidebarToggle");
  var sidebar = document.getElementById("appSidebar");
  var overlay = document.getElementById("sidebarOverlay");

  function setOpen(open) {
    document.body.classList.toggle("sidebar-open", !!open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (sidebar) sidebar.setAttribute("aria-hidden", open ? "false" : "true");
  }

  function isMobile() {
    return window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
  }

  if (toggle && sidebar) {
    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("sidebar-open"));
    });
  }
  if (overlay) overlay.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
  if (sidebar) {
    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (isMobile()) setOpen(false);
      });
    });
  }
  window.addEventListener("resize", function () {
    if (!isMobile()) setOpen(false);
    else if (sidebar && !document.body.classList.contains("sidebar-open")) {
      sidebar.setAttribute("aria-hidden", "true");
    }
  });
  if (sidebar) sidebar.setAttribute("aria-hidden", isMobile() ? "true" : "false");

  function activeKey() {
    var file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    var hash = window.location.hash;
    if (file === "" || file === "index.html") {
      if (hash === "#sets") return "sets";
      if (hash === "#exams") return "exams";
      if (hash === "#pricing") return "premium";
      return "home";
    }
    if (file === "dashboard.html") return "dashboard";
    if (file === "library.html" || file === "practice.html") return "sets";
    if (file === "custom.html") return "custom";
    if (file === "typing.html") return "typing";
    if (file === "weekly-test.html") return "weekly";
    if (file === "history.html") return "history";
    if (file === "guides.html" || file.indexOf("guide-") === 0) return "guide";
    if (["ssc-stenographer.html", "high-court-steno.html", "dsssb-steno.html", "aiims-steno.html"].indexOf(file) !== -1) return "exams";
    return "";
  }

  function markActive() {
    var key = activeKey();
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var active = link.getAttribute("data-nav") === key;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  markActive();
  window.addEventListener("hashchange", markActive);
})();
