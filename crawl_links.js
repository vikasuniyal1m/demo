const http = require("http");
const path = require("path");

function get(u) {
  return new Promise((res, rej) => {
    http
      .get(u, (r) => {
        let d = "";
        r.on("data", (c) => (d += c));
        r.on("end", () => res({ status: r.statusCode, body: d, url: u }));
      })
      .on("error", rej);
  });
}

(async () => {
  const base = "http://127.0.0.1:5500";
  const seen = new Set();
  const queue = ["/"];
  const broken = [];
  const ok = [];
  while (queue.length) {
    const p = queue.shift();
    if (seen.has(p)) continue;
    seen.add(p);
    const r = await get(base + p);
    if (r.status !== 200) {
      broken.push([p, r.status]);
      continue;
    }
    ok.push(p);
    const hrefs = [...r.body.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const h of hrefs) {
      if (!h || h.startsWith("#") || h.startsWith("http") || h.startsWith("mailto:") || h.startsWith("data:"))
        continue;
      let next = h.split("#")[0];
      if (!next) continue;
      if (!next.startsWith("/")) {
        const dir = p.endsWith("/") ? p : p.replace(/[^/]+$/, "");
        next = path.posix.normalize(dir + next);
        if (!next.startsWith("/")) next = "/" + next;
      }
      if (next.endsWith("/index.html")) next = next.replace(/index.html$/, "");
      if (!next.endsWith("/") && !path.extname(next)) next += "/";
      if (next.includes("css/") || next.includes("js/") || next.includes("assets/")) continue;
      if (!seen.has(next)) queue.push(next);
    }
  }
  console.log("Crawled HTML pages:", ok.length);
  console.log("Broken:", broken.length);
  broken.forEach((b) => console.log(" ", b[0], b[1]));
  for (const a of ["/css/app.css", "/css/clone.css", "/js/site.js", "/assets/mangopare.svg"]) {
    const r = await get(base + a);
    console.log(a, r.status);
  }
})();
