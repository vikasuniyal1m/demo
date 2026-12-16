const fs = require("fs");
const js = fs.readFileSync("nzeta/assets/live/338.js", "utf8") + "\n" + fs.readFileSync("nzeta/assets/live/865.js", "utf8");

const needles = [
  "inz-eta-status-result",
  "btnSearch",
  "btnCheckAnother",
  "etaCheckStatusGuidance",
  "Do you have an NZeTA",
  "Use this form to check",
  "Required field",
  "NZeTA reference",
  "Passport number",
  "Citizenship",
  "Date of birth",
  "Passport expiry",
  "Check another",
  "Search",
  "help-icon",
  "mat-tab-link",
  "Update your NZeTA",
  "EXTERNALLINKS",
  "i18n/",
  "translations",
  "contentApi",
  "api/v",
];

for (const n of needles) {
  const i = js.indexOf(n);
  console.log(n, i >= 0 ? "FOUND@" + i : "missing");
  if (i >= 0) console.log(js.slice(Math.max(0, i - 80), i + 220).replace(/\\n/g, "\n").replace(/\\u7b80\\u4f53\\u4e2d\\u6587/g, "简体中文").slice(0, 350));
  console.log("---");
}

// Pretty-print locale toggle full template from earlier cut
const i = js.indexOf('selector:"inz-locale-toggle"');
console.log("\nFULL LOCALE\n", js.slice(i, i + 1200).replace(/\\n/g, "\n").replace(/\\'/g, "'"));
