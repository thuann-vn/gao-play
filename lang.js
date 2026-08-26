// Both language panes are in the DOM and both render with JavaScript off.
// Only once this runs does the page start hiding one, so a failed script
// degrades to "everything visible" rather than "nothing visible".
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("gaoplay-lang"); } catch (e) { stored = null; }

  var lang = stored === "en" || stored === "vi" ? stored : (navigator.language || "vi").slice(0, 2) === "vi" ? "vi" : "en";

  function apply(next) {
    lang = next;
    root.classList.toggle("show-en", next === "en");
    root.setAttribute("lang", next);
    document.querySelectorAll(".langswitch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === next));
    });
    try { localStorage.setItem("gaoplay-lang", next); } catch (e) {}
  }

  root.classList.add("js-ready");
  apply(lang);

  document.querySelectorAll(".langswitch button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.lang); });
  });
})();
