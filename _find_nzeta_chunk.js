const fs = require("fs");
const js = fs.readFileSync("nzeta/assets/live/main.js", "utf8");

// Angular webpack chunk map often: {865:"hash"} or 865:"hash"
const re = /(?:^|[,{])\s*865\s*:\s*"([a-f0-9]+)"/g;
let m;
const hashes = [];
while ((m = re.exec(js))) hashes.push(m[1]);
console.log("865 hashes", hashes);

const re76 = /(?:^|[,{])\s*76\s*:\s*"([a-f0-9]+)"/g;
const h76 = [];
while ((m = re76.exec(js))) h76.push(m[1]);
console.log("76 hashes", h76);

// Also look for loadChildren pattern with filenames
const i = js.indexOf("CheckStatusModule");
console.log("around CheckStatus:", js.slice(i - 400, i + 250));

// Find all chunk filenames like 865.xxx.js mentioned
const files = [...js.matchAll(/(\d+)\.([a-f0-9]+)\.js/g)].map((x) => x[0]);
console.log("chunk files sample", [...new Set(files)].slice(0, 40));
