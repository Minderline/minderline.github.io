/* Minderline Software — Zero-dependency UI interactions (mobile nav + interactive preview tabs) */
(function () {
  // Mobile menu toggle
  var btn = document.querySelector("[data-menu-toggle]");
  var drawer = document.querySelector("[data-mobile-drawer]");
  if (btn && drawer) {
    btn.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Interactive product preview tabs
  var tablists = document.querySelectorAll("[data-preview-tabs]");
  tablists.forEach(function (tablist) {
    var shell = tablist.closest("[data-preview-shell]");
    if (!shell) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(shell.querySelectorAll('[role="tabpanel"]'));

    function activate(tab) {
      var targetId = tab.getAttribute("aria-controls");
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute("aria-selected", active ? "true" : "false");
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      panels.forEach(function (p) {
        p.classList.toggle("is-active", p.id === targetId);
      });
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        activate(tab);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
          activate(tabs[next]);
        }
      });
    });
  });
})();
