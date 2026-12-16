const fs = require('fs');
const h = fs.readFileSync('realme/index.html', 'utf8');
const live = [...h.matchAll(/https?:\/\/[^"'>\s]*realme\.govt\.nz[^"'>\s]*/gi)].map((m) => m[0]);
console.log('live urls', [...new Set(live)]);
const hrefs = [...h.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
const local = [...new Set(hrefs)].filter((u) => u.startsWith('./') || u.startsWith('../'));
console.log('local hrefs sample', local.slice(0, 40));
console.log('total hrefs', hrefs.length, 'unique', new Set(hrefs).size);

// Check body class and key sections
console.log('has banner', /class="[^"]*banner/.test(h));
console.log('has media-block', /media-block/.test(h));
console.log('has footer', /<footer/.test(h));
console.log('has header', /<header/.test(h));
console.log('title', (h.match(/<title[^>]*>([^<]+)/i) || [])[1]);

// CSS url rewrite needed?
const css = fs.readFileSync('realme/screen.css', 'utf8');
const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/['"]/g, '')).slice(0, 20);
console.log('css urls', urls);
