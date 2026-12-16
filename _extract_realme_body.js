const fs = require('fs');
const path = require('path');
const h = fs.readFileSync('live_realme.html', 'utf8');

// Extract body
const bodyMatch = h.match(/<body[^>]*>([\s\S]*)<\/body>/i);
if (!bodyMatch) throw new Error('no body');
let body = bodyMatch[1];

// Strip scripts at end (we'll add our own)
body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
body = body.replace(/<!--[\s\S]*?-->/g, (m) => (m.length > 200 ? '' : m));

// Get header / main / footer chunks for inspection
const headerIdx = body.indexOf('<header');
const mainIdx = body.indexOf('<main');
const footerIdx = body.indexOf('<footer');
console.log({ headerIdx, mainIdx, footerIdx, bodyLen: body.length });

// Write raw body for inspection (first 80k)
fs.writeFileSync('_realme_body_snip.html', body.slice(0, 80000));
fs.writeFileSync('_realme_body_mid.html', body.slice(80000, 160000));
fs.writeFileSync('_realme_body_end.html', body.slice(Math.max(0, body.length - 60000)));

// Extract all unique path links
const hrefs = [...h.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
const paths = [...new Set(hrefs)].filter((u) => u.startsWith('/en-nz/') || u === '/mi/' || u === '/');
console.log('\nPATHS');
paths.forEach((p) => console.log(p));

// Extract color vars from screen.css if present later
