const fs = require("fs");

function extractTemplates(file) {
  const js = fs.readFileSync(file, "utf8");
  const out = [];
  const re = /template:'((?:\\'|[^']){80,12000})'/g;
  let m;
  while ((m = re.exec(js))) {
    out.push(
      m[1]
        .replace(/\\r\\n/g, "\n")
        .replace(/\\n/g, "\n")
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"')
        .replace(/\\x3c/gi, "<")
        .replace(/\\x3e/gi, ">")
    );
  }
  return out;
}

const all = [...extractTemplates("nzeta_865.js"), ...extractTemplates("nzeta_338.js")];
all.forEach((t, i) => {
  if (/biographic-search|eta-status-result|qEtaHolder|qDOB|btnCheckAnother|passportNationality/i.test(t)) {
    fs.writeFileSync(`nzeta_tmpl_${i}.html`, t);
    console.log("wrote nzeta_tmpl_" + i + ".html", t.length);
  }
});

// Find i18n content in vendor or 338 - look for etaCheckStatusGuidanceTitle actual English
const files = ["nzeta_338.js", "nzeta_865.js", "nzeta_main.js"];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const js = fs.readFileSync(f, "utf8");
  for (const k of [
    "etaCheckStatusGuidanceTitle",
    "Check your NZeTA status",
    "qEtaHolderText",
    "qEtaNumberText",
    "qPassportNumberText",
    "qCitizenshipText",
    "btnSearch",
    "btnCheckAnother",
    "Are you",
  ]) {
    let i = js.indexOf(k);
    if (i !== -1) console.log(f, k, "=>", JSON.stringify(js.slice(i, i + 180)));
  }
}

// Find nationality list sample
const js = fs.readFileSync("nzeta_338.js", "utf8");
const ni = js.indexOf("passportNationalityList");
console.log("nationality around", js.slice(ni, ni + 400));
