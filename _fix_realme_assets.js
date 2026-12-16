const fs = require('fs');
const path = require('path');

const CDN = 'https://d2ev5dg63zosux.cloudfront.net/static/1e042259';

// Fix screen.css relative font/asset urls
let css = fs.readFileSync('realme/screen.css', 'utf8');
css = css.replace(/url\(\s*(['"]?)(\.\.\/[^)'"]+)\1\s*\)/g, (m, q, u) => {
  const cleaned = u.replace(/^\.\.\//, '');
  return `url(${q}${CDN}/${cleaned}${q})`;
});
css = css.replace(/url\(\s*(['"]?)(\.\/[^)'"]+)\1\s*\)/g, (m, q, u) => {
  const cleaned = u.replace(/^\.\//, '');
  return `url(${q}${CDN}/assets/${cleaned}${q})`;
});
fs.writeFileSync('realme/screen.css', css);
console.log('screen.css urls fixed');

// Fix icons-fallback.css similarly
let icons = fs.readFileSync('realme/icons-fallback.css', 'utf8');
icons = icons.replace(/url\(\s*(['"]?)(\.\.?\/[^)'"]+)\1\s*\)/g, (m, q, u) => {
  let cleaned = u.replace(/^\.\.\//, '').replace(/^\.\//, '');
  if (!cleaned.startsWith('assets') && !cleaned.startsWith('images') && !cleaned.startsWith('fonts')) {
    cleaned = 'assets/icons/' + cleaned.replace(/^icons\//, '');
  }
  return `url(${q}${CDN}/${cleaned}${q})`;
});
fs.writeFileSync('realme/icons-fallback.css', icons);
console.log('icons css fixed');

// Remove leftover canonical / og live URL references that aren't navigation
let html = fs.readFileSync('realme/index.html', 'utf8');
html = html.replace(/https:\/\/www\.realme\.govt\.nz\/en-nz\/?/g, './');
html = html.replace(/https:\/\/www\.realme\.govt\.nz\/?/g, './');
fs.writeFileSync('realme/index.html', html);

const left = [...html.matchAll(/realme\.govt\.nz/gi)];
console.log('remaining realme.govt.nz mentions', left.length);

// Patch search page with working form
const searchPath = 'realme/search/index.html';
let search = fs.readFileSync(searchPath, 'utf8');
if (!search.includes('rm-search-form')) {
  search = search.replace(
    /<p class="rm-lead">[\s\S]*?<\/p>/,
    `<p class="rm-lead">Search the RealMe site (clone — local filter only).</p>
      <form id="rm-search-form" class="rm-login-form" style="max-width:36rem">
        <div class="rm-field">
          <label for="rm-search-q">Search</label>
          <input id="rm-search-q" type="search" placeholder="e.g. verified identity">
        </div>
        <button type="submit" class="button button--primary">Search</button>
      </form>
      <div id="rm-search-results" style="margin-top:1.5rem"></div>`
  );
  fs.writeFileSync(searchPath, search);
  console.log('search page updated');
}

console.log('ok');
