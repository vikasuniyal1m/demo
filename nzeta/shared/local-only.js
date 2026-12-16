(function () {
  var ROOT = window.INZ_LOCAL_ROOT || "./";

  function stripTrail(s) {
    return s.replace(/\/+$/, "");
  }

  function siteRoot() {
    var r = window.INZ_SITE_ROOT || ROOT;
    return r.endsWith("/") ? r : r + "/";
  }

  function localHrefFromImmigration(url) {
    try {
      var u = new URL(url, location.href);
      var host = u.hostname.toLowerCase();
      if (host === "nzeta.immigration.govt.nz") {
        if (u.pathname.indexOf("/check-status") === 0) return ROOT + "check-status/";
        if (u.pathname.indexOf("/update") === 0) return ROOT + "update/";
        return ROOT + "index.html";
      }
      if (host !== "www.immigration.govt.nz" && host !== "immigration.govt.nz") {
        return null;
      }
      var p = stripTrail(u.pathname) || "/";
      var base = siteRoot();
      if (p === "/" || p === "/new-zealand-visas" || p === "/visas") {
        return base + "index.html";
      }
      if (p === "/process-to-apply" || p.indexOf("/process-to-apply/") === 0) {
        return base + "process-to-apply/";
      }
      if (p === "/contact" || p === "/contact-us") {
        return base + "about-us/";
      }
      if (p === "/cookie-preferences") {
        return base + "about-us/about-this-site/privacy-statement/";
      }
      if (p.indexOf("/formshelp/site-information/") === 0) {
        var tail = p.replace("/formshelp/site-information/", "about-us/about-this-site/");
        return base + stripTrail(tail).slice(1) + "/";
      }
      if (p.indexOf("/about-us/about-this-site/") === 0) {
        return base + stripTrail(p).slice(1) + "/";
      }
      var clonePath = stripTrail(p).slice(1);
      if (!clonePath) return base + "index.html";
      return base + clonePath + "/";
    } catch (e) {
      return null;
    }
  }

  function rewriteAnchor(a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0) return;
    if (a.hasAttribute("data-allow-external")) return;
    if (href.indexOf("immigration.govt.nz") !== -1) {
      var local = localHrefFromImmigration(href);
      if (local) {
        a.setAttribute("href", local);
        if (a.getAttribute("target") === "_blank") a.removeAttribute("target");
        a.removeAttribute("rel");
      }
    }
    if (/^https?:\/\//i.test(href) && href.indexOf("immigration.govt.nz") === -1) {
      if (href.indexOf("mbie.govt.nz") !== -1 || href.indexOf("govt.nz") !== -1 || href.indexOf("shielded.co.nz") !== -1) {
        a.setAttribute("href", "#");
        a.setAttribute("data-blocked-external", "1");
      }
    }
  }

  function rewriteAll() {
    document.querySelectorAll("a[href]").forEach(rewriteAnchor);
    document.querySelectorAll("form[action]").forEach(function (form) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("immigration.govt.nz") !== -1) {
        form.setAttribute("action", "#");
        form.addEventListener("submit", function (e) {
          e.preventDefault();
        });
      }
    });
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest("a[href]");
      if (!a || a.hasAttribute("data-allow-external")) return;
      if (a.getAttribute("data-blocked-external") === "1") {
        e.preventDefault();
        return;
      }
      var href = a.getAttribute("href");
      if (!href) return;
      if (href.indexOf("immigration.govt.nz") !== -1) {
        e.preventDefault();
        var dest = localHrefFromImmigration(href);
        if (dest) location.href = dest;
        return;
      }
      if (/^https?:\/\//i.test(href) && href.indexOf(location.host) === -1) {
        e.preventDefault();
      }
    },
    true
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", rewriteAll);
  } else {
    rewriteAll();
  }

  window.INZ_rewriteLocalLinks = rewriteAll;
})();
