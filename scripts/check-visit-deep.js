const http = require("http");
const path = require("path");
const { URL } = require("url");

const BASE = "http://127.0.0.1:5500";
const seeds = [
  "/visit/",
  "/visit/what-you-need-to-visit-new-zealand/",
  "/visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta/",
  "/visit/visiting-on-business/",
  "/visit/transiting-through-new-zealand/",
  "/visit/crew-travelling-to-new-zealand/",
];

function get(p) {
  return new Promise((resolve) => {
    http
      .get(BASE + p, { timeout: 12000 }, (res) => {
        let d = "";
        res.on("data", (c) => (d += c));
        res.on("end", () =>
          resolve({ s: res.statusCode, b: d, soft: /not in the local demo/i.test(d) })
        );
      })
      .on("error", (e) => resolve({ s: 0, b: "", soft: false, e: String(e) }));
  });
}

function abs(from, href) {
  if (!href) return null;
  href = href.trim();
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("javascript:") || href.startsWith("tel:") || href.startsWith("data:"))
    return null;
  if (/^https?:\/\//i.test(href)) {
    try {
      const u = new URL(href);
      if (u.hostname !== "127.0.0.1" && !/immigration\.govt\.nz$/i.test(u.hostname)) return null;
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
  const queue = [...seeds];
  const seen = new Set();
  const soft = [];
  const okVisit = [];

  while (queue.length) {
    const page = queue.shift();
    if (seen.has(page)) continue;
    seen.add(page);
    const r = await get(page);
    if (r.s !== 200 || r.soft) {
      soft.push(page);
      continue;
    }
    if (page.startsWith("/visit/")) okVisit.push(page);

    // only enqueue deeper links when page is under /visit/ OR linked FROM visit seeds (1 hop outside ok to check)
    const fromVisit = page.startsWith("/visit/") || seeds.includes(page);
    if (!fromVisit && !page.startsWith("/process-to-apply/") && !page.startsWith("/visas/")) continue;

    const hrefs = [...r.b.matchAll(/\b(?:href|data-href)=["']([^"']+)["']/gi)].map((m) => m[1]);
    for (const h of hrefs) {
      let p = abs(page, h);
      if (!p) continue;
      const ext = path.extname(p).toLowerCase();
      if (ext && ext !== ".html") continue;
      if (!p.endsWith("/") && !ext) p += "/";
      // stay focused: visit tree + common outbound from these pages
      if (
        !(
          p.startsWith("/visit/") ||
          p.startsWith("/visas/") ||
          p.startsWith("/process-to-apply/") ||
          p === "/contact-us/" ||
          p.startsWith("/nzeta/")
        )
      )
        continue;
      if (!seen.has(p) && !queue.includes(p)) queue.push(p);
    }
  }

  console.log("Checked:", seen.size);
  console.log("OK visit pages:", okVisit.length);
  console.log("BROKEN/SOFT:", soft.length);
  soft.sort().forEach((p) => console.log(p));
})();
