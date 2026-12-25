/* ============================================================
   SITE CONFIG — brand name yahin se badlo, poori site par
   apne aap badal jayega (header, footer, page titles).
   ============================================================ */
window.SITE = {
  name: "DictationSetu",
  tagline: "Steno Dictation Practice — SSC, High Court & Court Exams",
  email: "hello@example.com", // launch se pehle asli email daalna
  premiumMonthly: 99,
  premiumYearly: 499,

  /* Backend (login/premium) — TEST live (25 Dec 2026, bina domain).
     Site GitHub Pages par, API Cloudflare Worker par.
     Domain milne ke baad apiBase https://api.dictationsetu.com hoga
     aur Google origin me naya domain jodna hoga. */
  backend: {
    enabled: true,
    apiBase: "https://dictationsetu-api.chanchalt881.workers.dev",
    googleClientId: "513726636499-u1r8oi11n3mm48i6l5afau7a9lvfeo93.apps.googleusercontent.com"
  }
};

/* Header/footer me brand naam bharna + title update */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = window.SITE.name;
  });
  document.querySelectorAll("[data-brand-tagline]").forEach(function (el) {
    el.textContent = window.SITE.tagline;
  });
  if (document.title.indexOf("{{BRAND}}") !== -1) {
    document.title = document.title.replace("{{BRAND}}", window.SITE.name);
  }
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
