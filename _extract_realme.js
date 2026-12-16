const fs = require("fs");
const html = fs.readFileSync("realme_live.html", "utf8");
const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
const body = m ? m[1] : "";
const clean = body.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
fs.writeFileSync("realme_body.txt", clean.slice(0, 80000));
const hs = [...clean.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map((x) =>
  x[1].replace(/<[^>]+>/g, "").trim()
);
console.log("headings:", hs.slice(0, 40));
const links = [...clean.matchAll(/href="([^"]+)"/g)].map((x) => x[1]);
console.log(
  "unique links:",
  [...new Set(links)].filter((l) => !l.startsWith("#") && !l.includes("cloudfront") && !l.includes("javascript")).slice(0, 60)
);
