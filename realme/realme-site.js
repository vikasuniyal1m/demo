(function () {
  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  // Mobile menu toggle (home uses live markup; inner pages use [data-rm-menu])
  function wireMenu(btn, nav) {
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = nav.hasAttribute('hidden') || nav.hidden === true || getComputedStyle(nav).display === 'none';
      if (nav.hasAttribute('hidden')) {
        if (nav.hidden) {
          nav.hidden = false;
          btn.setAttribute('aria-expanded', 'true');
        } else {
          nav.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
        }
      } else {
        nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', nav.classList.contains('is-open') ? 'true' : 'false');
      }
    });
  }

  wireMenu(qs('[data-rm-menu]'), qs('#rm-subnav'));
  wireMenu(qs('.main-nav-mobile__burger-btn'), qs('.main-nav-mobile__burger-content'));
  wireMenu(qs('#rm-menu-btn'), qs('#rm-nav'));

  // Live home: burger may use different structure — open first nav panel
  var burger = qs('.main-nav-mobile__burger-btn');
  if (burger && !burger.getAttribute('data-wired')) {
    burger.setAttribute('data-wired', '1');
    burger.addEventListener('click', function () {
      var panel = qs('.main-nav-mobile__burger-content') || qs('.main-nav-desktop') || qs('.rm-subnav');
      if (!panel) return;
      var isHidden = panel.hasAttribute('hidden') ? panel.hidden : panel.classList.contains('u-hide');
      if (panel.hasAttribute('hidden')) {
        panel.hidden = !panel.hidden;
      } else {
        panel.classList.toggle('u-hide');
        panel.classList.toggle('is-open');
      }
      var expanded = panel.hasAttribute('hidden') ? !panel.hidden : panel.classList.contains('is-open') || !panel.classList.contains('u-hide');
      burger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // Demo login
  var form = qs('#realme-login-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var u = (qs('#username') || {}).value || '';
      var p = (qs('#password') || {}).value || '';
      var msg = qs('#login-msg');
      if (!msg) return;
      u = String(u).trim();
      if (!u || !p) {
        msg.className = 'rm-msg is-err';
        msg.textContent = 'Enter a username and password to continue.';
        return;
      }
      msg.className = 'rm-msg is-ok';
      msg.textContent = 'Signed in (demo) as ' + u + '. Redirecting to Immigration NZ clone…';
      setTimeout(function () {
        var depth = (location.pathname.match(/\/realme(\/|$)/) || [])[0] ? location.pathname.split('/realme/')[1] || '' : '';
        var ups = depth.split('/').filter(Boolean).length;
        var target = '../'.repeat(Math.max(ups, 1)) + '../index.html';
        // From /realme/login/ -> ../../index.html
        if (/\/realme\/login\/?$/.test(location.pathname) || /\/login\/?$/.test(location.pathname)) {
          target = '../../index.html';
        }
        location.href = target;
      }, 900);
    });
  }

  // Intercept any leftover absolute realme.govt.nz links
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a || !a.href) return;
    try {
      var url = new URL(a.href, location.href);
      if (/realme\.govt\.nz$/i.test(url.hostname) || /account\.home\.realme/i.test(url.hostname)) {
        e.preventDefault();
        var path = url.pathname.replace(/^\/en-nz\//, '/').replace(/\/$/, '') || '/';
        var map = {
          '/': './',
          '/realme-login': './realme-login/',
          '/realme-verified-identity': './realme-verified-identity/',
          '/where-to-use-realme': './where-to-use-realme/',
          '/protecting-your-privacy': './protecting-your-privacy/',
          '/work-with-us': './work-with-us/',
          '/help': './help/',
        };
        var base = location.pathname.indexOf('/realme/') >= 0
          ? location.pathname.replace(/\/realme\/.*/, '/realme/')
          : '/realme/';
        // Prefer relative from current page root
        var root = a.getAttribute('data-clone-root');
        var dest = map[path] || ('./' + path.replace(/^\//, '') + '/');
        if (path === '/' || path === '') dest = './';
        // Resolve from realme root
        var fromRoot = path === '/' || path === '' ? 'index.html' : path.replace(/^\//, '') + '/index.html';
        location.href = new URL(fromRoot, location.origin + base).href;
      }
    } catch (err) {}
  });

  // Simple search page
  var searchForm = qs('#rm-search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = ((qs('#rm-search-q') || {}).value || '').trim().toLowerCase();
      var out = qs('#rm-search-results');
      if (!out) return;
      var items = [
        ['RealMe login', '../realme-login/'],
        ['RealMe verified identity', '../realme-verified-identity/'],
        ['Where to use RealMe', '../where-to-use-realme/'],
        ['Protecting your privacy', '../protecting-your-privacy/'],
        ['Help', '../help/'],
        ['Contact us', '../contact-us/'],
      ];
      var hits = items.filter(function (it) { return !q || it[0].toLowerCase().indexOf(q) !== -1; });
      out.innerHTML = hits.length
        ? '<ul>' + hits.map(function (h) { return '<li><a href="' + h[1] + '">' + h[0] + '</a></li>'; }).join('') + '</ul>'
        : '<p>No results (clone search).</p>';
    });
  }
})();
