const fs = require('fs');
const css = fs.readFileSync('realme/login/assets/bundle.css', 'utf8');
const keys = [
  '.btn{', 'button.btn', '#api button', '.buttons button',
  'input[type=text]', 'input[type=password]', '.textInput',
  '.attrEntry', 'label[for', '.page h2', '.details',
  '.third-party-logo', '.banner .inner', 'header.banner',
  '.split-page-left.is-selected', '.is-selected',
  '@media(min-width:895px)', '@media(min-width:576px)',
];
keys.forEach(k => {
  let i = 0, n = 0;
  while ((i = css.indexOf(k, i)) !== -1 && n < 2) {
    console.log('\n---', k, '---');
    console.log(css.slice(i, i + 350));
    i += k.length;
    n++;
  }
  if (!n) console.log('MISSING', k);
});
