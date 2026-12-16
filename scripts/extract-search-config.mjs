import https from "https";

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve(Buffer.concat(chunks).toString("utf8"))
        );
      })
      .on("error", reject);
  });
}

const js = await get(
  "https://www.immigration.govt.nz/_resources/themes/app/dist/app.js?m=1783974477"
);
const needles = [
  "engines/",
  "search-key",
  "searchKey",
  "APP_SEARCH",
  "private-key",
  "endpointBase",
  "engineName",
  "news-announcement",
];
for (const n of needles) {
  let i = 0;
  let count = 0;
  while ((i = js.indexOf(n, i)) !== -1 && count < 3) {
    console.log("\n===", n, "@", i, "===");
    console.log(js.slice(Math.max(0, i - 80), i + 160).replace(/\n/g, " "));
    i += n.length;
    count++;
  }
}
console.log("\njs length", js.length);
