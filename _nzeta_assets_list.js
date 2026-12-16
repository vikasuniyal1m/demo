const fs = require("fs");
const css = fs.readFileSync("nzeta/assets/live/styles.css", "utf8");
const main = fs.readFileSync("nzeta/assets/live/main.js", "utf8");
const urls = new Set();
for (const src of [css, main]) {
  for (const m of src.matchAll(/\/assets\/[^"'\\\s)]+/g)) urls.add(m[0]);
  for (const m of src.matchAll(/https?:\/\/[^"'\\\s)]+/g)) {
    if (/immigration|nzeta|mbie|govt/i.test(m[0])) urls.add(m[0]);
  }
}
console.log([...urls].sort().join("\n"));

// Extract key CSS blocks by searching class names more carefully
const classes = [
  ".form-container",
  ".form-content",
  ".inz-style-h1-page-title",
  ".inz-style-intro-copy",
  ".locale-switcher",
  ".locale-label",
  ".requiredFieldAlert",
  "#requiredFieldAlert",
  ".footer-container",
  ".result-box",
  ".col-header",
  ".col-content",
  ".mat-toolbar",
  "mat-toolbar",
  ".toolbar",
  ".logo",
];
let out = "";
for (const c of classes) {
  let idx = 0;
  let found = 0;
  while ((idx = css.indexOf(c, idx)) !== -1 && found < 2) {
    const brace = css.indexOf("{", idx);
    if (brace < 0 || brace - idx > 200) {
      idx += c.length;
      continue;
    }
    let depth = 0,
      end = brace;
    for (; end < Math.min(css.length, brace + 5000); end++) {
      if (css[end] === "{") depth++;
      else if (css[end] === "}") {
        depth--;
        if (depth === 0) {
          end++;
          break;
        }
      }
    }
    let start = idx;
    while (start > 0 && css[start - 1] !== "}" && !(css[start - 1] === "/" && css[start - 2] === "*")) start--;
    out += css.slice(start, end) + "\n\n";
    found++;
    idx = end;
  }
}
fs.writeFileSync("nzeta/assets/live/key_styles.css", out);
console.log("\nkey styles", out.length);
