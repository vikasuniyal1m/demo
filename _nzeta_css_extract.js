const fs = require("fs");
const css = fs.readFileSync("nzeta/assets/live/styles.css", "utf8");

const selectors = [
  "mat-toolbar",
  ".app-toolbar",
  ".logo-container",
  ".footer-container",
  ".footer",
  ".form-container",
  ".form-content",
  ".locale-toggle",
  ".locale-switch",
  ".inz-style-intro-copy",
  ".inz-eta-checkstatus",
  ".mat-mdc-tab",
  ".mdc-tab",
  "mat-tab",
  ".application-footer",
  ".text-input-container",
  ".radio",
  ".mat-mdc-raised-button",
  ".page-footer",
  "footer",
  ".govt-footer",
  ".cookie",
  ".required",
];

function extractRule(sel) {
  const out = [];
  let idx = 0;
  while ((idx = css.indexOf(sel, idx)) !== -1 && out.length < 8) {
    // find start of rule (walk back to { or ;)
    let start = idx;
    while (start > 0 && css[start] !== "}" && css[start] !== "") start--;
    // better: find opening brace after selector
    const brace = css.indexOf("{", idx);
    if (brace === -1) break;
    let depth = 0;
    let end = brace;
    for (; end < css.length; end++) {
      if (css[end] === "{") depth++;
      else if (css[end] === "}") {
        depth--;
        if (depth === 0) {
          end++;
          break;
        }
      }
    }
    // include selector start
    let selStart = idx;
    while (selStart > 0 && css[selStart - 1] !== "}" && css[selStart - 1] !== "/") selStart--;
    out.push(css.slice(selStart, end));
    idx = end;
  }
  return out;
}

let dump = "";
for (const s of selectors) {
  const rules = extractRule(s);
  if (!rules.length) continue;
  dump += `\n/* ==== ${s} (${rules.length}) ==== */\n` + rules.slice(0, 3).join("\n") + "\n";
}
fs.writeFileSync("nzeta/assets/live/styles_extract.css", dump);
console.log("wrote", dump.length);

// Find locale toggle template in 338
const js = fs.readFileSync("nzeta/assets/live/338.js", "utf8");
const i = js.indexOf("locale-en");
console.log("locale around", js.slice(i - 400, i + 600).replace(/\\n/g, "\n").replace(/\\'/g, "'"));

// Find app shell / mat-toolbar template
const j = js.indexOf("Request an NZeTA");
console.log("\nRequest around", j);
if (j >= 0) console.log(js.slice(j - 200, j + 400).replace(/\\n/g, "\n"));

// labels for qEtaHolder in capture config
const k = js.indexOf("qEtaHolder");
console.log("\nqEtaHolder contexts:");
let idx = 0, c = 0;
while ((idx = js.indexOf("qEtaHolder", idx)) !== -1 && c < 6) {
  console.log("---", js.slice(idx - 30, idx + 200).replace(/\n/g, " "));
  idx += 10;
  c++;
}
