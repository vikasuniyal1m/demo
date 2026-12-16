const fs = require('fs');
const live = fs.readFileSync('live_home.html', 'utf8');
const clone = fs.readFileSync('index.html', 'utf8');

function headings(html) {
  return [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
    .map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 25);
}
function classes(html, list) {
  return list.map(c => ({ c, live: live.includes(c), clone: clone.includes(c) }));
}
function count(re, html) {
  return (html.match(re) || []).length;
}

console.log('=== SIZES ===');
console.log({ live: live.length, clone: clone.length });

console.log('\n=== LIVE HEADINGS ===');
headings(live).forEach(h => console.log('-', h.slice(0, 100)));
console.log('\n=== CLONE HEADINGS ===');
headings(clone).forEach(h => console.log('-', h.slice(0, 100)));

console.log('\n=== KEY SECTIONS ===');
[
  'Latest announcements',
  'Top visas',
  'Find a visa',
  'Visa lookup',
  'Popular information',
  'Cookie',
  'Travel disrupted',
  'Planned upgrade',
  'data-open-login',
  'login-modal',
  'mega-menu',
  'hero',
].forEach(k => {
  console.log(k, { live: live.toLowerCase().includes(k.toLowerCase()), clone: clone.toLowerCase().includes(k.toLowerCase()) });
});

console.log('\n=== LOGIN LINKS IN CLONE ===');
[...clone.matchAll(/href=["']([^"']*login[^"']*)["']/gi)].forEach(m => console.log(m[1]));
[...clone.matchAll(/data-open-login[^>]*/gi)].slice(0, 5).forEach(m => console.log(m[0].slice(0, 120)));

console.log('\n=== CSS/JS ===');
[...clone.matchAll(/<(link|script)[^>]+(href|src)=["']([^"']+)/gi)].forEach(m => console.log(m[3]));

console.log('\n=== IMG COUNT ===', { live: count(/<img\b/gi, live), clone: count(/<img\b/gi, clone) });
console.log('=== ANNOUNCEMENTS links ===');
[...clone.matchAll(/href=["']([^"']*news-centre[^"']*)["']/gi)].slice(0, 10).forEach(m => console.log(m[1]));
