const fs = require('fs');
const live = fs.readFileSync('live_home.html', 'utf8');
// Extract Planned upgrade banner HTML
const idx = live.indexOf('Planned upgrade');
console.log(live.slice(idx - 800, idx + 1200));
