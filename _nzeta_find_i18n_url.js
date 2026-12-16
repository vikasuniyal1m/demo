const fs = require("fs");
const files = ["main.js", "common.js", "865.js", "runtime.js"];
for (const f of files) {
  const js = fs.readFileSync("nzeta/assets/live/" + f, "utf8");
  console.log("\n====", f);
  for (const n of [
    "TranslateHttpLoader",
    "prefix",
    "suffix",
    ".json",
    "i18n",
    "locale",
    "etavr054",
    "cms",
    "content",
    "strings",
    "https://",
  ]) {
    let idx = 0, c = 0;
    while ((idx = js.indexOf(n, idx)) !== -1 && c < 2) {
      if (n === "https://" || n === ".json" || n === "prefix" || n === "i18n" || n === "etavr054" || n === "cms") {
        console.log(n, "@", idx, "=>", js.slice(idx, idx + 120).replace(/\n/g, " "));
      }
      idx += n.length;
      c++;
    }
  }
}

// status result full template
const js338 = fs.readFileSync("nzeta/assets/live/338.js", "utf8");
const i = js338.indexOf('selector:"inz-eta-status-result"');
const t = js338.slice(i, i + 2500);
fs.writeFileSync(
  "nzeta/assets/live/status_result.html",
  t
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\\'/g, "'")
);
console.log("\nstatus template saved");
