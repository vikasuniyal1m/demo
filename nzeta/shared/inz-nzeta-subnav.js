(function () {
  var ROOT = window.INZ_LOCAL_ROOT || "./";
  var mount = document.getElementById("inz-nzeta-subnav-mount");
  if (!mount) return;

  var active = (document.body && document.body.getAttribute("data-nzeta-section")) || "";

  var tabs = [
    { id: "request", href: ROOT + "index.html", label: "Request an NZeTA" },
    { id: "check", href: ROOT + "check-status/", label: "Check your NZeTA status" },
    { id: "update", href: ROOT + "update/", label: "Update your NZeTA" },
  ];

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  var links = tabs
    .map(function (tab) {
      var isActive = tab.id === active;
      return (
        '<a class="inz-nzeta-subnav__tab' +
        (isActive ? " is-active" : "") +
        '" href="' +
        esc(tab.href) +
        '"' +
        (isActive ? ' aria-current="page"' : "") +
        ">" +
        esc(tab.label) +
        "</a>"
      );
    })
    .join("");

  mount.innerHTML =
    '<nav class="inz-nzeta-subnav" aria-label="NZeTA online tools">' +
    '<div class="inz-nzeta-subnav__inner">' +
    links +
    "</div></nav>";
})();
