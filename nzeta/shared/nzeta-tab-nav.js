(function () {
  document.querySelectorAll('.mat-mdc-tab-labels [role="tab"][data-href]').forEach(function (tab) {
    var href = tab.getAttribute("data-href");
    if (!href) return;
    tab.addEventListener("click", function () {
      if (tab.classList.contains("mdc-tab--active")) return;
      window.location.href = href;
    });
    tab.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!tab.classList.contains("mdc-tab--active")) window.location.href = href;
      }
    });
  });
})();
