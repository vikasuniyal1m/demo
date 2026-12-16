const fs = require('fs');
let css = fs.readFileSync('realme/login/assets/bundle.css', 'utf8');
const CDN = 'https://config.realme.govt.nz/b2c-ui';
// Rewrite relative urls to CDN
css = css.replace(/url\(\s*(['"]?)(\.\.\/[^)'"]+|\/b2c-ui\/[^)'"]+|images\/[^)'"]+|fonts\/[^)'"]+)\1\s*\)/gi, (m, q, u) => {
  let path = u.replace(/^\.\.\//, '').replace(/^\//, '');
  if (path.startsWith('b2c-ui/')) path = path.slice('b2c-ui/'.length);
  return `url(${q}${CDN}/${path}${q})`;
});
// Also catch url(../images/...) style already handled
fs.writeFileSync('realme/login/assets/bundle.css', css);
const sample = [...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]).slice(0, 15);
console.log(sample);
console.log('rel left', (css.match(/url\(\.\.\//g) || []).length);
