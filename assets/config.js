/* ============================================================
   SITE CONFIG — brand name yahin se badlo, poori site par
   apne aap badal jayega (header, footer, page titles).
   ============================================================ */
window.SITE = {
  name: "DictationSetu",
  tagline: "Steno Dictation Practice — SSC, High Court & Court Exams",
  email: "hello@example.com", // launch se pehle asli email daalna
  premiumMonthly: 99,
  premiumYearly: 499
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
