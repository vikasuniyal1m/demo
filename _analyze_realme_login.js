const fs = require('fs');
const h = fs.readFileSync('live_realme_auth.html', 'utf8');
console.log('len', h.length);
console.log('title', (h.match(/<title[^>]*>([^<]+)/i) || [])[1]);
const css = [...h.matchAll(/href=["']([^"']+\.css[^"']*)["']/gi)].map(m => m[1]);
console.log('CSS', css);
const scripts = [...h.matchAll(/src=["']([^"']+)["']/gi)].map(m => m[1]).slice(0, 30);
console.log('SCRIPTS', scripts);
const imgs = [...new Set([...h.matchAll(/(?:src|href)=["']([^"']+\.(?:png|svg|jpg|webp|gif)[^"']*)["']/gi)].map(m => m[1]))];
console.log('IMGS', imgs.slice(0, 20));

// Extract visible text headings
[...h.matchAll(/<(h[1-3]|label|button|legend)[^>]*>([\s\S]*?)<\/\1>/gi)].slice(0, 40).forEach(m => {
  const t = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (t) console.log(m[1], t.slice(0, 100));
});

// Find form fields
[...h.matchAll(/<(input|select|textarea)\b[^>]*>/gi)].slice(0, 30).forEach(m => console.log(m[0].slice(0, 200)));

// Body class
console.log('body', (h.match(/<body[^>]*>/i) || [])[0]);

// Write a cleaned body snippet for structure
const body = (h.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [,''])[1]
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<!--[\s\S]*?-->/g, '');
fs.writeFileSync('_realme_auth_body.html', body.slice(0, 50000));
console.log('body written', body.length);
