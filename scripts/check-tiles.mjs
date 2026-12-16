import fs from "fs";
import path from "path";
import http from "http";

const root = "E:/Downloads/imi";
const page = path.join(root, "visit/what-you-need-to-visit-new-zealand/index.html");
const html = fs.readFileSync(page, "utf8");
const main = (html.match(/<main[\s\S]*?<\/main>/i) || [""])[0];
const pageDir = path.dirname(page);

// tile titles + hrefs
const tiles = [...main.matchAll(/<a[^>]*href="([^"]+)"[^>]*class="tile"[\s\S]*?<span class="tile__first-words">([^<]*)<\/span>[\s\S]*?<span class="tile__last-word">([^<]*)<\/span>/g)].map(m => ({
  href: m[1],
  title: (m[2] + m[3]).replace(/\s+/g, " ").trim()
}));

function resolveLocal(href) {
  const clean = href.split("?")[0].split("#")[0];
  let target = path.normalize(path.join(pageDir, clean));
  if (target.endsWith(path.sep) || !path.extname(target)) target = path.join(target, "index.html");
  return target;
}
function toUrlPath(absFile) {
  let rel = path.relative(root, absFile).replace(/\\/g, "/");
  if (rel.endsWith("/index.html")) rel = rel.slice(0, -10);
  if (!rel.startsWith("/")) rel = "/" + rel;
  if (!rel.endsWith("/") && !path.extname(rel)) rel += "/";
  return rel;
}
function httpGet(urlPath) {
  return new Promise((resolve) => {
    const req = http.get({ hostname: "127.0.0.1", port: 5500, path: urlPath, timeout: 10000 }, (res) => {
      let body = "";
      res.on("data", (c) => { body += c; if (body.length > 30000) res.destroy(); });
      res.on("end", () => resolve({ status: res.statusCode, body }));
      res.on("close", () => resolve({ status: res.statusCode, body }));
    });
    req.on("error", (e) => resolve({ status: 0, error: e.message }));
    req.on("timeout", () => { req.destroy(); resolve({ status: 0, error: "timeout" }); });
  });
}

console.log("TILE DESTINATIONS:", tiles.length);
for (const t of tiles) {
  const abs = resolveLocal(t.href);
  const exists = fs.existsSync(abs);
  const url = exists ? toUrlPath(abs) : null;
  const res = exists ? await httpGet(url) : { status: 0 };
  const body = res.body || "";
  const title = (body.match(/<title>([^<]*)<\/title>/i) || [])[1] || "-";
  const hasHero = /class="hero /i.test(body);
  const hasContent = /class="[^"]*content|elemental|accordion|rich-text|typography/i.test(body);
  const placeholder = /This page mirrors/i.test(body);
  const ok = exists && res.status === 200 && !placeholder && hasHero;
  console.log(`${ok ? "✅" : "❌"} ${t.title}`);
  console.log(`   ${url || t.href}`);
  console.log(`   HTTP ${res.status || "MISS"} | title: ${title.trim()} | hero:${hasHero} contentish:${hasContent}`);
}
