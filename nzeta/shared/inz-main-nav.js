(function () {
  var DATA = window.INZ_NAV_DATA;
  if (!DATA) return;

  var CHEVRON =
    '<svg viewBox="0 0 12 9" width="12" height="9"><path d="M9.004 5.228 6.008 8.5 3.004 5.22A412.023 412.023 0 0 1 0 1.92c0-.01.289-.333.642-.719L1.284.5l2.358 2.575a255.804 255.804 0 0 0 2.374 2.576c.01 0 1.072-1.153 2.363-2.562L10.724.527l.638.696c.35.384.638.705.638.715 0 .01-1.348 1.49-2.996 3.29Z"/></svg>';

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function siteRoot() {
    var r = window.INZ_SITE_ROOT || window.INZ_LOCAL_ROOT || "../";
    return r.endsWith("/") ? r : r + "/";
  }

  function sharedRoot() {
    var r = window.INZ_LOCAL_ROOT || "./";
    return r.endsWith("/") ? r : r + "/";
  }

  function sitePath(slug) {
    var root = siteRoot();
    if (!slug) return root + "index.html";
    return root + String(slug).replace(/^\//, "") + "/";
  }

  var CLOSE_SVG =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 0C12.4153 0 16 3.58467 16 8C16 12.4153 12.4153 16 8 16C3.58467 16 0 12.4153 0 8C0 3.58467 3.58467 0 8 0ZM8 0.666667C12.0473 0.666667 15.3333 3.95267 15.3333 8C15.3333 12.0473 12.0473 15.3333 8 15.3333C3.95267 15.3333 0.666667 12.0473 0.666667 8C0.666667 3.95267 3.95267 0.666667 8 0.666667ZM8 7.52867L11.5287 4L12 4.47133L8.47133 8L12 11.5287L11.5287 12L8 8.47133L4.47133 12L4 11.5287L7.52867 8L4 4.47133L4.47133 4L8 7.52867Z"></path></svg>';

  var ARROW_SVG =
    '<svg aria-hidden="true" focusable="false" viewBox="0 0 23 17" xmlns="http://www.w3.org/2000/svg"><path d="m14.635 16.255 7.944-7.15a.812.812 0 0 0 .278-.605.813.813 0 0 0-.278-.605L14.635.748A.99.99 0 0 0 13.97.5c-.245 0-.49.085-.676.252a.793.793 0 0 0-.005 1.206l6.322 5.685H.952C.427 7.643 0 8.027 0 8.5s.427.857.952.857h18.66l-6.324 5.686a.793.793 0 0 0 .007 1.204c.188.169.434.253.677.253.242 0 .48-.082.663-.245Z"></path></svg>';

  var megaMenuSeq = 0;

  function buildMegaItem(key, sec) {
    megaMenuSeq += 1;
    var menuId = "menu-" + megaMenuSeq;
    var alt = sec.alt
      ? '<span class="navigation navigation--alt">' + esc(sec.alt) + "</span>"
      : '<span class="navigation navigation--alt"></span>';
    var kids = sec.links
      .map(function (link) {
        return (
          '<li class="mega-nav__item"><a class="navigation navigation--child-link" href="' +
          esc(sitePath(link.slug)) +
          '">' +
          esc(link.title) +
          "</a></li>"
        );
      })
      .join("");

    return (
      '<li class="nav__item mega" data-mega>' +
      '<button type="button" class="nav__link" aria-expanded="false" aria-controls="' +
      menuId +
      '">' +
      '<span class="navigation__title">' +
      '<span class="navigation navigation--primary">' +
      esc(sec.primary) +
      "</span>" +
      alt +
      '<span class="navigation__chevron" aria-hidden="true">' +
      CHEVRON +
      "</span></span></button>" +
      '<div id="' +
      menuId +
      '" class="mega-nav__holder bg--darkest-blue" hidden>' +
      '<div class="mega-nav container">' +
      '<div class="mega-nav__actions">' +
      '<button type="button" class="mega-nav__close" aria-controls="' +
      menuId +
      '">' +
      '<span class="mega-nav__close-icon" aria-hidden="true">' +
      CLOSE_SVG +
      "</span>" +
      '<span class="mega-nav__close-text">Close</span></button></div>' +
      '<div class="mega-nav__content">' +
      '<div class="mega-nav__page-info">' +
      '<a href="' +
      esc(sitePath(key)) +
      '" class="navigation__page-title">' +
      '<span class="navigation navigation--primary">' +
      esc(sec.primary) +
      "</span>" +
      alt +
      '<span class="navigation__arrow" role="presentation">' +
      ARROW_SVG +
      "</span></a>" +
      '<p class="paragraph">' +
      esc(sec.intro) +
      "</p></div>" +
      '<nav class="mega-nav__items" aria-label="' +
      esc(sec.primary) +
      ' links"><ul class="mega-nav__links">' +
      kids +
      "</ul></nav></div></div>" +
      '<span class="mega-nav__pattern" aria-hidden="true"></span></div></li>'
    );
  }

  function loadLogos() {
    var root = siteRoot();
    return Promise.all([
      fetch(root + "assets/logo-desktop.svg", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("desktop logo");
        return r.text();
      }),
      fetch(root + "assets/logo-mobile.svg", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("mobile logo");
        return r.text();
      }),
    ]).catch(function () {
      return ["", ""];
    });
  }

  function ensureModals(logos) {
    if (document.getElementById("search-modal")) return Promise.resolve();
    var root = siteRoot();
    return fetch(sharedRoot() + "shared/clone-modals.html", { credentials: "same-origin" })
      .then(function (r) {
        if (!r.ok) throw new Error("modals");
        return r.text();
      })
      .then(function (html) {
        html = html.replace(/__SITE_ROOT__/g, root);
        var wrap = document.createElement("div");
        wrap.id = "inz-clone-modals";
        wrap.innerHTML = html;
        document.body.appendChild(wrap);
        var loginLogo = wrap.querySelector(".splash-login__logo-svg");
        if (loginLogo && logos && logos[0]) {
          loginLogo.innerHTML = logos[0];
        }
      })
      .catch(function () {
        /* modals optional */
      });
  }

  function loadSiteJs() {
    if (window.__inzSiteJsLoaded || document.querySelector("script[data-inz-site-js]")) return;
    window.CLONE_PREFIX = siteRoot();
    var s = document.createElement("script");
    s.src = siteRoot() + "js/site.js?v=6";
    s.setAttribute("data-inz-site-js", "1");
    s.async = false;
    document.body.appendChild(s);
    window.__inzSiteJsLoaded = true;
  }

  function render(mount, logos) {
    var p = siteRoot();
    var sections = Object.keys(DATA)
      .map(function (key) {
        return buildMegaItem(key, DATA[key]);
      })
      .join("");

    var mobileNav = Object.keys(DATA)
      .map(function (key) {
        return (
          '<li><a href="' + esc(sitePath(key)) + '">' + esc(DATA[key].primary) + "</a></li>"
        );
      })
      .join("");

    mount.innerHTML =
      '<header class="header">' +
      '<div class="header__container">' +
      '<div class="header__top">' +
      '<a href="' +
      esc(p + "index.html") +
      '" class="header__logo" aria-label="Immigration New Zealand">' +
      '<span class="header__logo-desktop">' +
      (logos[0] || "") +
      "</span>" +
      '<span class="header__logo-mobile">' +
      (logos[1] || "") +
      "</span></a>" +
      '<nav class="header-quicklinks" id="secondary-nav" aria-label="Header quick links">' +
      '<ul class="header-quicklinks__items">' +
      '<li class="header-quicklinks__item"><a class="header-quicklinks__link" href="' +
      esc(sitePath("process-to-apply")) +
      '">Process to apply</a></li>' +
      '<li class="header-quicklinks__item"><a class="header-quicklinks__link" href="' +
      esc(sitePath("work/for-employers")) +
      '">For employers</a></li></ul>' +
      '<button type="button" class="modal__button--wrapper header-quicklinks__button" data-open-login aria-label="Open login modal">Login</button>' +
      "</nav>" +
      '<div class="header__actions">' +
      '<button type="button" class="header__actions-button header__actions-button--search" data-open-search aria-label="Open search">' +
      '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M2.4 9.6a7.2 7.2 0 1 1 14.4 0 7.2 7.2 0 0 1-14.4 0ZM9.6 0a9.6 9.6 0 0 0 0 19.2 9.558 9.558 0 0 0 5.887-2.016l6.464 6.464a1.2 1.2 0 1 0 1.697-1.697l-6.464-6.464A9.558 9.558 0 0 0 19.2 9.6 9.6 9.6 0 0 0 9.6 0Z"/></svg>' +
      "</button>" +
      '<button type="button" class="header__actions-button header__actions-button--menu" data-open-menu aria-label="Open menu">Menu</button>' +
      "</div></div>" +
      '<div class="header__bottom">' +
      '<nav class="nav" id="nav" aria-label="Header navigation">' +
      '<ul class="nav__items">' +
      sections +
      "</ul></nav></div></div></header>" +
      '<div class="overlay overlay--mega-nav" id="mega-nav-overlay" hidden></div>' +
      '<div class="mobile-drawer" id="mobile-drawer" hidden>' +
      '<button type="button" class="mobile-drawer__close" data-close-menu aria-label="Close menu">&times;</button>' +
      "<ul>" +
      mobileNav +
      '<li><a href="' +
      esc(sitePath("process-to-apply")) +
      '">Process to apply</a></li>' +
      '<li><a href="' +
      esc(sitePath("work/for-employers")) +
      '">For employers</a></li></ul></div>';
  }

  function init() {
    var mount = document.getElementById("inz-main-nav-mount");
    if (!mount) return;
    if (mount.getAttribute("data-inz-nav-ready") === "1") return;

    loadLogos().then(function (logos) {
      render(mount, logos);
      mount.setAttribute("data-inz-nav-ready", "1");
      return ensureModals(logos).then(function () {
        loadSiteJs();
        if (typeof window.INZ_rewriteLocalLinks === "function") {
          window.INZ_rewriteLocalLinks();
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
