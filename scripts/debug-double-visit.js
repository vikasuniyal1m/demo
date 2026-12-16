const fs = require("fs");
const http = require("http");
const { URL } = require("url");

const h = fs.readFileSync(
  "visit/what-you-need-to-visit-new-zealand/index.html",
  "utf8"
);
const m = h.match(/sibling-menu-initial-data="([^"]+)"/);
if (m) {
  const raw = m[1].replace(/&quot;/g, '"');
  const j = JSON.parse(raw);
  console.log(
    "sibling links:",
    j.Siblings.slice(0, 4).map((s) => ({ t: s.Title, l: s.Link }))
  );
} else {
  console.log("no sibling-menu attr");
}

const tiles = [...h.matchAll(/href="([^"]*visa-tool-test[^"]*)"/g)].map(
  (x) => x[1]
);
console.log("tile hrefs", tiles);

function get(p) {
  return new Promise((r) =>
    http
      .get("http://127.0.0.1:5500" + p, (res) => {
        let d = "";
        res.on("data", (c) => (d += c));
        res.on("end", () => r({ s: res.statusCode, b: d }));
      })
      .on("error", (e) => r({ s: 0, b: String(e) }))
  );
}

(async () => {
  const seeds = [
    "/visit/",
    "/visit/what-you-need-to-visit-new-zealand/",
    "/visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand/",
  ];
  const doubled = new Set();
  for (const page of seeds) {
    const r = await get(page);
    const hrefs = [...r.b.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) continue;
      if (/^https?:\/\//i.test(href) && !/127\.0\.0\.1|immigration\.govt/.test(href))
        continue;
      let abs;
      try {
        abs = new URL(href, "http://127.0.0.1:5500" + page).pathname;
      } catch {
        continue;
      }
      if (/\/(visit|study|work|live)\/\1\//.test(abs)) {
        doubled.add(`${page} | ${href} => ${abs}`);
      }
    }
  }
  console.log("\nDoubled resolutions:", doubled.size);
  [...doubled].slice(0, 40).forEach((x) => console.log(x));
})();
