const fs = require('fs');
const h = fs.readFileSync('live_realme_sso.html', 'utf8');
console.log('len', h.length);
console.log('title', (h.match(/<title[^>]*>([^<]+)/i) || [])[1]);

// Find custom page URL / content definition
const urls = [...new Set([...h.matchAll(/https?:\\?\/\\?\/[^"'\\\s]+/g)].map(m => m[0].replace(/\\+/g, '')))];
console.log('interesting urls:');
urls.filter(u => /b2c-ui|config\.realme|immigration|logo|css|bundle/i.test(u)).slice(0, 40).forEach(u => console.log(u));

// Look for agency logo / cobranding
['agency', 'cobrand', 'immigration', 'bannerlogo', 'img-agency', 'Immigration'].forEach(k => {
  const i = h.toLowerCase().indexOf(k.toLowerCase());
  if (i >= 0) console.log('HIT', k, JSON.stringify(h.slice(Math.max(0,i-40), i+100).replace(/\s+/g,' ')));
});

// Extract any unified HTML template fragments with signInName
const idx = h.indexOf('signInName');
console.log('signInName idx', idx);
if (idx > 0) console.log(h.slice(idx - 200, idx + 400).replace(/\s+/g, ' ').slice(0, 500));

// CSS links
[...h.matchAll(/href=["']([^"']+\.css[^"']*)["']/gi)].forEach(m => console.log('CSS', m[1]));
[...h.matchAll(/src=["']([^"']+\.js[^"']*)["']/gi)].slice(0, 15).forEach(m => console.log('JS', m[1]));
