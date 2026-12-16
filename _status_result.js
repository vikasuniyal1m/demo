const fs = require("fs");
const js = fs.readFileSync("nzeta_338.js", "utf8");
const i = js.indexOf("inz-eta-status-result");
console.log(js.slice(i, i + 2500));
const j = js.indexOf("qEtaStatusResultHeader");
console.log("\nHDR", js.slice(j, j + 500));
// Translate loader
const files = ["nzeta_main.js", "nzeta_338.js", "nzeta_865.js"];
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  for (const k of ["TranslateHttpLoader", "assets/i18n", "/i18n/", "getTranslations", "locale/"]) {
    const x = t.indexOf(k);
    if (x !== -1) console.log(f, k, t.slice(x, x + 150));
  }
}
