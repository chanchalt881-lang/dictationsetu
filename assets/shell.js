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

/* Premium polish: subtle scroll-reveal for cards/panels.
   Progressive enhancement only — content is visible without JS,
   and prefers-reduced-motion disables the effect entirely. */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function init() {
    var els = document.querySelectorAll(
      ".feature-card, .exam-card, .set-card, .lib-card, .step, .price-card, " +
      ".custom-strip, .panel, .quick-link, .history-item"
    );
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 4, 3) * 45 + "ms";
      io.observe(el);
    });
    /* Safety: never leave content hidden if observer misfires. */
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add("in"); });
    }, 2500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
