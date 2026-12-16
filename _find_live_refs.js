const fs = require('fs');
const h = fs.readFileSync('realme/index.html', 'utf8');
const idxs = [];
let i = 0;
while ((i = h.toLowerCase().indexOf('realme.govt.nz', i)) !== -1) {
  idxs.push(h.slice(Math.max(0, i - 40), i + 60));
  i += 1;
}
console.log('count', idxs.length);
idxs.forEach((s, n) => console.log(n, JSON.stringify(s)));

const css = fs.readFileSync('realme/screen.css', 'utf8');
console.log('font cdn', (css.match(/d2ev5dg63zosux\.cloudfront\.net\/static[^)'"]+woff2/g) || []).slice(0, 3));
console.log('rel fonts left', (css.match(/url\(\.\.\//g) || []).length);
