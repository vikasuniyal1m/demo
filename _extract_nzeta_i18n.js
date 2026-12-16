const fs = require("fs");
const js = fs.readFileSync("nzeta/assets/live/338.js", "utf8");

// Find translation keys related to check status
const keys = [
  "etaCheckStatusGuidance",
  "qEtaHolder",
  "qEtaNumber",
  "qPassportNumber",
  "qCitizenship",
  "qPassportExpiryDate",
  "qDOB",
  "btnSearch",
  "btnCheckAnother",
  "Required field",
  "Use this form",
  "Do you have",
  "reference number",
  "NZeTA holder",
  "Check your NZeTA",
  "Update your NZeTA",
  "Request an NZeTA",
  "简体中文",
  "English",
  "Not found",
  "Approved",
  "Declined",
];

for (const k of keys) {
  let idx = 0;
  let count = 0;
  while ((idx = js.indexOf(k, idx)) !== -1 && count < 3) {
    console.log("\nKEY", k, "@", idx);
    console.log(js.slice(Math.max(0, idx - 60), idx + 280).replace(/\r/g, ""));
    idx += k.length;
    count++;
  }
}

// Dump full 865 template-ish by unescaping
const c865 = fs.readFileSync("nzeta/assets/live/865.js", "utf8");
fs.writeFileSync("nzeta/assets/live/865_pretty.txt", c865.replace(/\\r\\n/g, "\n").replace(/\\n/g, "\n"));
console.log("\nWrote 865_pretty.txt", c865.length);
