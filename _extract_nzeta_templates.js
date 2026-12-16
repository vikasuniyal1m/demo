const fs = require("fs");

function extractTemplates(src, outPrefix) {
  const re = /template:\s*'((?:\\'|[^'])*)'/g;
  let m;
  let n = 0;
  while ((m = re.exec(src)) && n < 40) {
    const t = m[1]
      .replace(/\\r\\n/g, "\n")
      .replace(/\\n/g, "\n")
      .replace(/\\'/g, "'")
      .replace(/\\x3c/gi, "<")
      .replace(/\\x3e/gi, ">");
    if (t.includes("inz-") || t.includes("form") || t.includes("NZeTA") || t.includes("locale")) {
      fs.writeFileSync(`nzeta/assets/live/${outPrefix}_${n}.html`, t);
      console.log(outPrefix, n, "len", t.length, "start", t.slice(0, 80).replace(/\n/g, " "));
      n++;
    }
  }
}

extractTemplates(fs.readFileSync("nzeta/assets/live/865.js", "utf8"), "tpl865");
extractTemplates(fs.readFileSync("nzeta/assets/live/338.js", "utf8"), "tpl338");

// Also search for translation JSON URLs / assets
const all = fs.readFileSync("nzeta/assets/live/338.js", "utf8") + fs.readFileSync("nzeta/assets/live/main.js", "utf8");
const urls = [...all.matchAll(/assets\/[^"'\\\s]+/g)].map((x) => x[0]);
console.log("asset urls", [...new Set(urls)].slice(0, 50));
