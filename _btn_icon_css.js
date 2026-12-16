const fs = require('fs');
const css = fs.readFileSync('realme/login/assets/bundle.css', 'utf8');
['.btn-icon','.img-icon','input.control','input.input','#api input','.highlightError','div.entry-item>input','padding-right:5rem'].forEach(k => {
  let i = css.indexOf(k);
  console.log('\n===', k, i, '===');
  if (i >= 0) console.log(css.slice(i, i + 400));
});
