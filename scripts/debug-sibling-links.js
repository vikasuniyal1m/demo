const fs = require("fs");
const path = require("path");

const file =
  "visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand/index.html";
const html = fs.readFileSync(file, "utf8");

// find sibling menu attr - may use :sibling-menu-initial-data
const re =
  /(?:\:sibling-menu-initial-data|sibling-menu-initial-data)=["']([^"']+)["']/;
const m = html.match(re);
if (!m) {
  console.log("no sibling data");
  // show snippet around sibling-menu
  const i = html.indexOf("sibling-menu");
  console.log(html.slice(i, i + 200));
  process.exit(0);
}
const raw = m[1]
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, "&")
  .replace(/&#39;/g, "'");
const data = JSON.parse(raw);
for (const s of data.Siblings) {
  console.log(s.LinkingMode, s.Title.slice(0, 40), "=>", s.Link);
}

// simulate localHref at this page
const pathname =
  "/visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand/";
const parts = pathname.split("/").filter(Boolean);
const prefix = "../".repeat(parts.length);
console.log("\ndepth", parts.length, "prefix", prefix);
for (const s of data.Siblings.slice(0, 3)) {
  const clean = String(s.Link).replace(/^\//, "");
  const href = prefix + clean;
  const abs = new URL(href, "http://x" + pathname).pathname;
  console.log(href, "=>", abs);
}
