const fs = require('fs');
const css = fs.readFileSync('realme/login/assets/bundle.css', 'utf8');

function extract(sel) {
  const re = new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\{[^{}]*\\}', 'gi');
  const m = css.match(re);
  if (!m) {
    // try looser
    const i = css.indexOf(sel);
    if (i < 0) return console.log(sel, 'NOT FOUND');
    console.log('\n===', sel, '===');
    console.log(css.slice(i, i + 600));
    return;
  }
  m.slice(0, 3).forEach(x => console.log('\n', x.slice(0, 500)));
}

[
  '.split-page',
  '.split-page-section',
  '.split-page-left',
  '.split-page-right',
  '.btn-icon',
  '.btn.primary',
  'button#next',
  '#next',
  '.banner.cobranding',
  '.realme-logo',
  '.bg-web-tangerine',
  '.return-link',
  '.mobile-split-select',
  '.hideInMobile',
  '#api',
  '.entry-item',
  'input.textInput',
  '.control',
].forEach(extract);

// Check for @font-face
const fonts = [...css.matchAll(/@font-face\{[^}]+\}/g)];
console.log('\n@font-face count', fonts.length);
fonts.slice(0, 3).forEach(f => console.log(f[0].slice(0, 200)));
