const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const live = fs.readFileSync(path.join(ROOT, 'live_realme.html'), 'utf8');

// Body attrs
const bodyOpen = (live.match(/<body([^>]*)>/i) || ['', ''])[1];

let body = (live.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [,''])[1];

// Remove analytics / third-party scripts; keep structure
body = body.replace(/<script[\s\S]*?<\/script>/gi, '');

// Find header start (after icon sprite)
const headerPos = body.search(/<header\b/i);
if (headerPos < 0) throw new Error('header not found');
const beforeHeader = body.slice(0, headerPos);
const fromHeader = body.slice(headerPos);

// Keep only first SVG sprite block if present (icons), truncate insane size by keeping symbols used... 
// Actually keep a trimmed sprite: extract symbols we need, or keep first 100k of hide div then skip rest until header
let sprite = '';
const hideMatch = beforeHeader.match(/<div class="u-hide">([\s\S]*?)<\/div>\s*(?=<header|$)/i);
if (hideMatch) {
  // Keep entire sprite - it's needed for icons. File will be large but OK.
  sprite = `<div class="u-hide">${hideMatch[1]}</div>\n`;
} else {
  // fallback: take everything before header but strip noscript etc lightly
  sprite = beforeHeader.replace(/<noscript[\s\S]*?<\/noscript>/gi, '');
}

let content = sprite + fromHeader;

// Link rewrite map: live path -> local relative from realme/
const linkMap = {
  '/': './',
  '/en-nz/': './',
  '/mi/': './mi/',
  'https://account.home.realme.govt.nz': './login/',
  'https://account.home.realme.govt.nz/': './login/',
  'https://www.realme.govt.nz/': './',
  'https://www.realme.govt.nz/en-nz/': './',
  'https://developers.realme.govt.nz/': './developers/',
  'https://developers.realme.govt.nz': './developers/',
  '/en-nz/realme-login/': './realme-login/',
  '/en-nz/realme-verified-identity/': './realme-verified-identity/',
  '/en-nz/where-to-use-realme/': './where-to-use-realme/',
  '/en-nz/protecting-your-privacy/': './protecting-your-privacy/',
  '/en-nz/work-with-us/': './work-with-us/',
  '/en-nz/help/': './help/',
  '/en-nz/realme-verified-identity/taking-your-own-photo/': './realme-verified-identity/taking-your-own-photo/',
  '/en-nz/realme-verified-identity/find-realme-partner-store/': './realme-verified-identity/find-realme-partner-store/',
  '/en-nz/realme-verified-identity/renew-your-verified-identity/': './realme-verified-identity/renew-your-verified-identity/',
  '/en-nz/about-us-new/': './about-us/',
  '/en-nz/contact-us/': './contact-us/',
  '/en-nz/terms-use/': './terms-use/',
  '/en-nz/privacy/': './privacy/',
  '/en-nz/changelog/': './changelog/',
  '/en-nz/site-information/': './site-information/',
  '/search/': './search/',
};

function rewriteUrl(url) {
  if (!url) return url;
  const trimmed = url.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:') || trimmed.startsWith('javascript:')) {
    return trimmed;
  }
  // cloudfront / external assets keep as-is
  if (/^https?:\/\/d2ev5dg63zosux\.cloudfront\.net/i.test(trimmed)) return trimmed;
  if (/^https?:\/\/fonts\.googleapis\.com/i.test(trimmed)) return trimmed;
  if (/^\/\/fonts\.googleapis\.com/i.test(trimmed)) return 'https:' + trimmed;

  // absolute realme
  let u = trimmed;
  if (/^https?:\/\/(www\.)?realme\.govt\.nz/i.test(u)) {
    u = u.replace(/^https?:\/\/(www\.)?realme\.govt\.nz/i, '');
  }
  if (linkMap[u]) return linkMap[u];
  if (linkMap[u.replace(/\/$/, '') + '/']) return linkMap[u.replace(/\/$/, '') + '/'];
  if (linkMap[trimmed]) return linkMap[trimmed];

  // account.home.realme
  if (/account\.home\.realme/i.test(trimmed)) return './login/';
  if (/developers\.realme/i.test(trimmed)) return './developers/';

  // leftover /en-nz/... paths
  if (u.startsWith('/en-nz/')) {
    const rest = u.replace(/^\/en-nz\//, '').replace(/\/$/, '');
    return './' + rest + '/';
  }
  if (u === '/' || u === '') return './';
  return trimmed;
}

content = content.replace(/\b(href|action)=(["'])([^"']+)\2/gi, (m, attr, q, url) => {
  return `${attr}=${q}${rewriteUrl(url)}${q}`;
});

// Build head from live, rewrite CSS to local
const headMatch = live.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
let head = headMatch ? headMatch[1] : '';
head = head.replace(/<script[\s\S]*?<\/script>/gi, '');
head = head.replace(
  /https:\/\/d2ev5dg63zosux\.cloudfront\.net\/static\/[^"']+\/assets\/screen\.css/gi,
  'screen.css'
);
head = head.replace(
  /https:\/\/d2ev5dg63zosux\.cloudfront\.net\/static\/[^"']+\/assets\/icons\/icons-fallback\.css/gi,
  'icons-fallback.css'
);
head = head.replace(/href=(["'])\/\/fonts\.googleapis/gi, 'href=$1https://fonts.googleapis');
// Remove CSP / preload clutter that breaks local
head = head.replace(/<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]*>/gi, '');
head = head.replace(/<link[^>]+rel=["']preload["'][^>]*>/gi, '');

const cloneBanner = `
<!-- LOCAL CLONE of https://www.realme.govt.nz/en-nz/ — links stay inside this clone -->
`;

const localJs = `
<script src="realme-site.js"></script>
`;

const html = `<!DOCTYPE html>
<html lang="en-NZ">
<head>
${head}
<link rel="stylesheet" href="realme-overrides.css">
</head>
<body${bodyOpen}>
${cloneBanner}
${content}
${localJs}
</body>
</html>
`;

const outDir = path.join(ROOT, 'realme');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('Wrote realme/index.html', html.length);

// Pages to generate as dummies
const pages = [
  { slug: 'login', title: 'Log in – RealMe', h1: 'Log in with RealMe', blurb: 'Use your RealMe login to access government online services. This is a local clone — no real account is contacted.' },
  { slug: 'realme-login', title: 'RealMe login – RealMe', h1: 'RealMe login', blurb: 'A RealMe login lets you securely access New Zealand Government online services with one username and password.' },
  { slug: 'realme-verified-identity', title: 'RealMe verified identity – RealMe', h1: 'RealMe verified identity', blurb: 'A RealMe verified identity proves beyond doubt that you are who you say you are.' },
  { slug: 'realme-verified-identity/taking-your-own-photo', title: 'Taking your own photo – RealMe', h1: 'Taking your own photo', blurb: 'Guidance for taking a RealMe verified identity photo (clone placeholder).' },
  { slug: 'realme-verified-identity/find-realme-partner-store', title: 'Find a RealMe partner store – RealMe', h1: 'Find a RealMe partner store', blurb: 'Locate a partner store near you (clone placeholder).' },
  { slug: 'realme-verified-identity/renew-your-verified-identity', title: 'Renew your verified identity – RealMe', h1: 'Renew your verified identity', blurb: 'Renew your RealMe verified identity (clone placeholder).' },
  { slug: 'where-to-use-realme', title: 'Where to use RealMe – RealMe', h1: 'Where to use RealMe', blurb: 'See where you can use a RealMe login or verified identity across government and partner services.' },
  { slug: 'protecting-your-privacy', title: 'Protecting your privacy – RealMe', h1: 'Protecting your privacy', blurb: 'How RealMe protects your personal information (clone placeholder).' },
  { slug: 'work-with-us', title: 'Work with us – RealMe', h1: 'Work with us', blurb: 'Partner with RealMe for identity and login services (clone placeholder).' },
  { slug: 'help', title: 'Help – RealMe', h1: 'Help', blurb: 'Get help with RealMe login and verified identity. Call 0800 664 774 (clone — not connected to live helpdesk).' },
  { slug: 'about-us', title: 'About us – RealMe', h1: 'About us', blurb: 'About the RealMe service (clone placeholder).' },
  { slug: 'contact-us', title: 'Contact us – RealMe', h1: 'Contact us', blurb: 'Contact RealMe — clone placeholder. Live helpdesk: 0800 664 774.' },
  { slug: 'terms-use', title: 'Terms of use – RealMe', h1: 'Terms of use', blurb: 'Terms of use for RealMe services (clone placeholder).' },
  { slug: 'privacy', title: 'Privacy statements – RealMe', h1: 'Privacy statements', blurb: 'RealMe privacy statements (clone placeholder).' },
  { slug: 'changelog', title: 'Log of changes – RealMe', h1: 'Log of changes', blurb: 'Site changelog (clone placeholder).' },
  { slug: 'site-information', title: 'Site info – RealMe', h1: 'Site info', blurb: 'Information about this website (clone placeholder).' },
  { slug: 'search', title: 'Search – RealMe', h1: 'Search', blurb: 'Search the RealMe site (clone — local filter only).' },
  { slug: 'developers', title: 'Developer website – RealMe', h1: 'Developers', blurb: 'RealMe developer resources (clone placeholder).' },
  { slug: 'mi', title: 'RealMe – te reo Māori', h1: 'Be you. Really.', blurb: 'Te reo Māori language toggle page (clone placeholder). Content mirrors the English home experience.' },
];

function depthPrefix(slug) {
  const depth = slug.split('/').filter(Boolean).length;
  return '../'.repeat(depth);
}

function pageHtml(p) {
  const prefix = depthPrefix(p.slug);
  const isLogin = p.slug === 'login';
  return `<!DOCTYPE html>
<html lang="en-NZ">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.title}</title>
  <link href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,600,700" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}screen.css">
  <link rel="stylesheet" href="${prefix}icons-fallback.css">
  <link rel="stylesheet" href="${prefix}realme-overrides.css">
  <link rel="icon" type="image/png" sizes="32x32" href="https://d2ev5dg63zosux.cloudfront.net/static/1e042259/images/favicon/favicon-32x32.png">
</head>
<body class="template-contentpage">
  <a class="access access-skip" href="#main">Skip to main content</a>
  <header class="header">
    <div class="header__top wrapper u-gutter-l">
      <a class="header__logo" href="${prefix}" aria-label="RealMe home">
        <span class="i i-realme-refresh" aria-hidden="true"></span>
        <span class="u-sr-only">RealMe</span>
      </a>
      <div class="header__actions">
        <a class="lang-toggle__lang" href="${prefix}">English</a>
        <a class="header__login-btn" href="${prefix}login/">Log in</a>
        <button type="button" class="main-nav-mobile__burger-btn" data-rm-menu aria-expanded="false" aria-controls="rm-subnav">
          <span class="main-nav-mobile__burger-btn-content">Menu</span>
        </button>
      </div>
    </div>
    <nav id="rm-subnav" class="rm-subnav" hidden>
      <ul>
        <li><a href="${prefix}realme-login/">RealMe login</a></li>
        <li><a href="${prefix}realme-verified-identity/">RealMe verified identity</a></li>
        <li><a href="${prefix}where-to-use-realme/">Where to use RealMe</a></li>
        <li><a href="${prefix}protecting-your-privacy/">Protecting your privacy</a></li>
        <li><a href="${prefix}work-with-us/">Work with us</a></li>
        <li><a href="${prefix}help/">Help</a></li>
      </ul>
    </nav>
  </header>

  <main id="main" class="rm-inner-page">
    <div class="wrapper u-gutter-l">
      <p class="rm-breadcrumb"><a href="${prefix}">Home</a> / ${p.h1}</p>
      <h1>${p.h1}</h1>
      <p class="rm-lead">${p.blurb}</p>
      ${isLogin ? `
      <form class="rm-login-form" id="realme-login-form" novalidate>
        <div class="rm-field">
          <label for="username">Username or email</label>
          <input id="username" name="username" type="text" autocomplete="username" required>
        </div>
        <div class="rm-field">
          <label for="password">Password</label>
          <input id="password" name="password" type="password" autocomplete="current-password" required>
        </div>
        <button type="submit" class="button button--primary">Log in</button>
        <p class="rm-form-note">Demo only — any non-empty username/password will succeed.</p>
        <div id="login-msg" class="rm-msg" role="status"></div>
      </form>` : `
      <p><a class="button button--primary" href="${prefix}login/">Log in</a>
         <a class="button button--secondary" href="${prefix}help/">Help</a></p>
      <ul class="rm-related">
        <li><a href="${prefix}realme-login/">RealMe login</a></li>
        <li><a href="${prefix}realme-verified-identity/">RealMe verified identity</a></li>
        <li><a href="${prefix}where-to-use-realme/">Where to use RealMe</a></li>
        <li><a href="${prefix}protecting-your-privacy/">Protecting your privacy</a></li>
        <li><a href="${prefix}help/">Help</a></li>
      </ul>`}
      <p class="rm-clone-note">This is a local clone page. Links open other clone pages, not the live RealMe site.</p>
    </div>
  </main>

  <footer class="footer theme--sand">
    <div class="wrapper u-gutter-l">
      <ul class="footer__link-list">
        <li><a href="${prefix}realme-login/">RealMe login</a></li>
        <li><a href="${prefix}realme-verified-identity/">RealMe verified identity</a></li>
        <li><a href="${prefix}where-to-use-realme/">Where to use RealMe</a></li>
        <li><a href="${prefix}help/">Help</a></li>
        <li><a href="${prefix}contact-us/">Contact us</a></li>
        <li><a href="${prefix}../index.html">Immigration NZ clone</a></li>
      </ul>
      <p class="footer__copy">© 2026 New Zealand Government (clone)</p>
    </div>
  </footer>
  <script src="${prefix}realme-site.js"></script>
</body>
</html>`;
}

for (const p of pages) {
  const dir = path.join(outDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml(p));
  console.log('page', p.slug);
}

console.log('Done. Pages:', pages.length + 1);
