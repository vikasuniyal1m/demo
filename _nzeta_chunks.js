const fs = require("fs");
const https = require("https");
const path = require("path");

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return get(res.headers.location).then(resolve, reject);
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

(async () => {
  const runtime = fs.readFileSync("nzeta_runtime.js", "utf8");
  // Angular webpack: find chunk id map like {865:"hash"...}
  const mapMatch = runtime.match(/\{(?:\d+:"[a-f0-9]+",?)+\}/g) || [];
  console.log("map-like blobs", mapMatch.length);
  // Prefer longer maps
  mapMatch
    .sort((a, b) => b.length - a.length)
    .slice(0, 3)
    .forEach((m, i) => console.log(i, m.slice(0, 300)));

  // Also search main for 865
  const main = fs.readFileSync("nzeta_main.js", "utf8");
  const idx = main.indexOf('path:"check-status"');
  console.log("route snippet:\n", main.slice(idx, idx + 400));

  // Try common patterns for chunk files from network - parse from sourceMapping or webpack
  const ids = [865, 338, 76, 301];
  for (const id of ids) {
    const re = new RegExp(id + ':"([a-f0-9]+)"');
    const m = runtime.match(re) || main.match(re);
    console.log("id", id, m && m[1]);
  }
})();
