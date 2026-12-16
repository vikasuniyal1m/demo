const fs = require('fs');
const h = fs.readFileSync('realme/index.html', 'utf8');
const i = h.search(/<header\b/i);
console.log(h.slice(i, i + 3500));
