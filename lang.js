(function () {
  var STORAGE_KEY = "artlens_legal_lang";

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "en" || q === "tr") return q;
    } catch (_) {}

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "tr") return saved;
    } catch (_) {}

    var navLang = (navigator.language || "").toLowerCase();
    if (navLang.indexOf("tr") === 0) return "tr";
    return "en";
  }

  function applyLang(lang, persist) {
    var safeLang = lang === "tr" ? "tr" : "en";
    var root = document.documentElement;
    root.setAttribute("data-lang", safeLang);
    root.setAttribute("lang", safeLang);

    var titleKey = safeLang === "tr" ? "data-title-tr" : "data-title-en";
    var nextTitle = root.getAttribute(titleKey);
    if (nextTitle) {
      document.title = nextTitle;
    }

    var buttons = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isActive = btn.getAttribute("data-set-lang") === safeLang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (_) {}
    }
  }

  var initial = detectInitialLang();
  document.documentElement.setAttribute("data-lang", initial);
  document.documentElement.setAttribute("lang", initial);

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(initial, false);

    var buttons = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (e) {
        var nextLang = e.currentTarget.getAttribute("data-set-lang");
        applyLang(nextLang, true);
      });
    }
  });
})();
