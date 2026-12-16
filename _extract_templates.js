const fs = require("fs");

function extractTemplates(file) {
  const js = fs.readFileSync(file, "utf8");
  const out = [];
  // Angular AOT often uses template:'...'
  const re = /template:'((?:\\'|[^']){80,8000})'/g;
  let m;
  while ((m = re.exec(js))) {
    const t = m[1]
      .replace(/\\r\\n/g, "\n")
      .replace(/\\n/g, "\n")
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"');
    out.push(t);
  }
  const re2 = /template:"((?:\\"|[^"]){80,8000})"/g;
  while ((m = re2.exec(js))) {
    const t = m[1]
      .replace(/\\r\\n/g, "\n")
      .replace(/\\n/g, "\n")
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'");
    out.push(t);
  }
  return out;
}

for (const file of ["nzeta_865.js", "nzeta_338.js"]) {
  const tmpls = extractTemplates(file);
  console.log(file, "templates", tmpls.length);
  tmpls.forEach((t, i) => {
    if (
      /eta-search|check-status|qEtaNumber|btnSearch|Check another|etaCheckStatus|biographic/i.test(
        t
      ) ||
      t.includes("inz-eta")
    ) {
      console.log("\n## RELEVANT", i, "len", t.length);
      console.log(t.slice(0, 3000));
      console.log("---END---");
    }
  });
}

// Also dump i18n keys around qEtaNumberText
const mainish = fs.readFileSync("nzeta_338.js", "utf8");
const keys = [
  "qEtaNumberText",
  "qEtaHolderText",
  "etaCheckStatusGuidanceTitle",
  "btnSearch",
  "btnCheckAnother",
  "qEtaStatusResultHeader",
  "etavr028",
  "etavr008",
  "etavr054",
  "etavr060",
];
for (const k of keys) {
  const i = mainish.indexOf(k);
  if (i === -1) {
    // try 865
    const j = fs.readFileSync("nzeta_865.js", "utf8").indexOf(k);
    console.log(k, "not in 338, 865@", j);
    continue;
  }
  console.log("\nKEY", k);
  console.log(mainish.slice(i, i + 250));
}
