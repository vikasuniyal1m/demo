const http = require("http");
const path = require("path");
const { URL } = require("url");

const BASE = "http://127.0.0.1:5500";
const START = "/visit/what-you-need-to-visit-new-zealand/";

function get(p) {
  return new Promise((resolve) => {
    http
      .get(BASE + p, { timeout: 10000 }, (res) => {
        let d = "";
        res.on("data", (c) => (d += c));
        res.on("end", () =>
          resolve({
            s: res.statusCode,
            b: d,
            soft: /not in the local demo/i.test(d),
          })
        );
      })
      .on("error", (e) => resolve({ s: 0, b: "", soft: false, e: String(e) }));
  });
}

function localPath(from, href) {
  if (!href) return null;
  href = href.trim();
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:") ||
    href.startsWith("data:")
  )
    return null;
  if (/^https?:\/\//i.test(href)) {
    try {
      const u = new URL(href);
      if (!/immigration\.govt\.nz$/i.test(u.hostname) && u.hostname !== "127.0.0.1")
        return null;
      return u.pathname;
    } catch {
      return null;
    }
  }
  try {
    return new URL(href, BASE + from).pathname;
  } catch {
    return null;
  }
}

(async () => {
  const start = await get(START);
  console.log("START", start.s, "soft", start.soft, "bytes", start.b.length);
  const hrefs = [...start.b.matchAll(/\b(?:href|data-href)=["']([^"']+)["']/gi)].map(
    (m) => m[1]
  );
  const pages = new Set();
  for (const h of hrefs) {
    let p = localPath(START, h);
    if (!p) continue;
    const ext = path.extname(p).toLowerCase();
    if (ext && ext !== ".html") continue;
    if (!p.endsWith("/") && !ext) p += "/";
    // focus under visit/ or visas/ or process related to this section
    pages.add(p);
  }

  const ok = [];
  const soft = [];
  const bad = [];
  for (const p of [...pages].sort()) {
    const r = await get(p);
    if (r.s === 200 && !r.soft) ok.push(p);
    else if (r.soft || r.s === 404) soft.push(p);
    else bad.push({ p, s: r.s });
  }

  console.log("\nLinked pages from What-you-need:", pages.size);
  console.log("OK:", ok.length);
  console.log("BROKEN/SOFT:", soft.length);
  soft.forEach((p) => console.log(" 404/soft", p));
  bad.forEach((x) => console.log(" ERR", x.s, x.p));

  // Also list visit/what-you-need children folders on disk
  const fs = require("fs");
  const dir = "e:/Downloads/imi/visit/what-you-need-to-visit-new-zealand";
  function walk(d, out = []) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = require("path").join(d, ent.name);
      if (ent.isDirectory()) walk(full, out);
      else if (ent.name === "index.html") {
        let rel = full.replace(/\\/g, "/").split("/imi/")[1];
        out.push("/" + rel.replace(/index\.html$/, ""));
      }
    }
    return out;
  }
  console.log("\nOn-disk under what-you-need:");
  walk(dir).forEach((p) => console.log(" ", p));
})();
