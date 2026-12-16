const fs = require('fs');
const h = fs.readFileSync('live_realme.html', 'utf8');
console.log('len', h.length);
const title = (h.match(/<title[^>]*>([^<]+)/i) || [])[1];
console.log('title', title);

const links = [...h.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
console.log('\n=== LINK TAGS ===');
links.forEach((l) => console.log(l.slice(0, 300)));

const scripts = [...h.matchAll(/<script[^>]+src=["']([^"']+)/gi)].map((m) => m[1]);
console.log('\n=== SCRIPTS ===');
scripts.forEach((s) => console.log(s));

const imgs = [...h.matchAll(/(?:src|srcset)=["']([^"']+\.(?:jpg|jpeg|png|svg|webp|gif)[^"']*)["']/gi)].map((m) => m[1]);
console.log('\n=== IMAGES (unique) ===');
[...new Set(imgs)].slice(0, 50).forEach((i) => console.log(i.slice(0, 200)));

// Extract main body structure - find classes in header/hero
const bodyMatch = h.match(/<body[^>]*>([\s\S]*)<\/body>/i);
const body = bodyMatch ? bodyMatch[1] : '';
const classes = [...body.matchAll(/class=["']([^"']+)["']/g)].map((m) => m[1]);
const classCounts = {};
classes.join(' ').split(/\s+/).forEach((c) => {
  if (!c) return;
  classCounts[c] = (classCounts[c] || 0) + 1;
});
console.log('\n=== TOP CLASSES ===');
Object.entries(classCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 60)
  .forEach(([c, n]) => console.log(n, c));

// Nav links
console.log('\n=== HREFS (internal paths) ===');
const hrefs = [...h.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
const internal = [...new Set(hrefs)].filter((u) => u.startsWith('/') || u.includes('realme.govt.nz'));
internal.slice(0, 80).forEach((u) => console.log(u));

// Colors in inline styles
console.log('\n=== INLINE STYLE COLORS ===');
const colors = [...h.matchAll(/#[0-9a-fA-F]{3,8}|rgb\([^)]+\)|rgba\([^)]+\)/g)].map((m) => m[0]);
[...new Set(colors)].slice(0, 40).forEach((c) => console.log(c));

// Sections / landmarks
console.log('\n=== SECTION HEADINGS ===');
[...h.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].slice(0, 20).forEach((m) => {
  console.log(m[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120));
});

// Find CSS file URLs
console.log('\n=== CSS HREFS ===');
[...h.matchAll(/href=["']([^"']+\.css[^"']*)["']/gi)].forEach((m) => console.log(m[1]));
