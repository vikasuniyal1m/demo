const fs = require('fs');
const h = fs.readFileSync('live_realme_auth.html', 'utf8');

// Find CSS / style references differently
const links = [...h.matchAll(/<link[^>]+>/gi)].map(m => m[0]);
console.log('LINKS', links.length);
links.slice(0, 20).forEach(l => console.log(l.slice(0, 250)));

// Find style tags
const styles = [...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
console.log('STYLE TAGS', styles.length, 'lens', styles.map(s => s[1].length));

// Find template strings with login UI text
const texts = [
  'Log in', 'Username', 'Password', 'Remember me', 'Forgot',
  'Create a RealMe', 'Sign in', 'email', 'RealMe login',
  'Don\'t have', 'Need help', 'Continue'
];
texts.forEach(t => {
  const idx = h.toLowerCase().indexOf(t.toLowerCase());
  if (idx >= 0) console.log('FOUND', t, 'at', idx, JSON.stringify(h.slice(idx - 30, idx + 80).replace(/\s+/g, ' ')));
});

// Look for unified.css or similar CDN
const urls = [...h.matchAll(/https?:\/\/[^"'\\\s]+/g)].map(m => m[0]);
const interesting = [...new Set(urls)].filter(u =>
  /\.(css|js|png|svg|jpg|woff)/i.test(u) || /realme|cdn|static|blob/i.test(u)
);
console.log('\nURLS', interesting.slice(0, 40));

// Extract SelfAsserted / page template html fragments
const htmlChunks = [...h.matchAll(/["'](<div[^>]{0,200}(?:intro|login|selfAsserted|api)[^>]*>[\s\S]{0,500})/gi)];
console.log('htmlChunks', htmlChunks.length);

// Search for class names typical of RealMe login
['unified', 'panel', 'entry', 'intro', 'heading', 'buttons', 'attr', 'error'].forEach(c => {
  const re = new RegExp('class=["\'][^"\']*' + c + '[^"\']*', 'gi');
  const m = h.match(re);
  if (m) console.log(c, [...new Set(m)].slice(0, 5));
});
