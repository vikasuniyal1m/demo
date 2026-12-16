const fs = require("fs");
const https = require("https");

function get(url) {
  return new Promise((res, rej) => {
    https
      .get(url, (r) => {
        const c = [];
        r.on("data", (d) => c.push(d));
        r.on("end", () => res({ code: r.statusCode, body: Buffer.concat(c).toString("utf8") }));
      })
      .on("error", rej);
  });
}

(async () => {
  const paths = [
    "/assets/i18n/en.json",
    "/assets/i18n/en-NZ.json",
    "/assets/locale/en.json",
    "/assets/data/i18n/en.json",
    "/api/i18n/en",
    "/assets/config.json",
    "/assets/data/countries.json",
    "/assets/data/nationalities.json",
  ];
  for (const p of paths) {
    const r = await get("https://nzeta.immigration.govt.nz" + p);
    console.log(p, r.code, r.body.slice(0, 120).replace(/\n/g, " "));
  }

  // search in 338 for English phrases that look like translations embedded
  const js = fs.readFileSync("nzeta_338.js", "utf8");
  for (const phrase of [
    "NZeTA reference number",
    "Are you the holder",
    "Check status",
    "Check another",
    "Passport number",
    "Date of birth",
    "Citizenship",
    "Nationality",
    "not found",
  ]) {
    const i = js.indexOf(phrase);
    console.log(phrase, i);
    if (i !== -1) console.log(js.slice(i - 40, i + 120));
  }

  // Look in scripts.js
  if (fs.existsSync("nzeta_live.html")) {
    // download scripts bundle
  }
})();
