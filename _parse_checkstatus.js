const fs = require("fs");

function dump(file, keys) {
  const js = fs.readFileSync(file, "utf8");
  console.log("\n====", file, js.length);
  for (const k of keys) {
    let i = 0,
      c = 0;
    while ((i = js.indexOf(k, i)) !== -1 && c < 2) {
      console.log("---", k, "@", i);
      console.log(js.slice(Math.max(0, i - 100), i + 350));
      i += k.length;
      c++;
    }
  }
  // extract template literals that look like html
  const templates = [...js.matchAll(/template:\s*`([\s\S]{50,2500}?)`/g)].map((m) => m[1]);
  const templates2 = [...js.matchAll(/template:\s*"((?:\\.|[^"\\]){50,2000})"/g)].map((m) =>
    m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"')
  );
  console.log("templates backtick", templates.length, "quoted", templates2.length);
  [...templates, ...templates2].slice(0, 5).forEach((t, i) => {
    console.log("TMPL", i, t.slice(0, 800));
  });
}

dump("nzeta_865.js", [
  "etaNumber",
  "passport",
  "Check status",
  "qEta",
  "form",
  "mat-form",
  "reference",
  "submit",
]);
dump("nzeta_338.js", [
  "etaCheckStatus",
  "qEtaNumber",
  "qEtaHolder",
  "qEtaStatusResult",
  "Check your NZeTA",
  "reference number",
]);
