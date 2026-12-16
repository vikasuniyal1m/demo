/**
 * Check all Visit/Study/Work/Live/About-us mega-nav links:
 * exist locally, HTTP 200, not placeholder, has real main content.
 */
import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const home = path.join(root, "index.html");
const html = fs.readFileSync(home, "utf8");

// Collect mega-nav child links + section titles from homepage
const sections = [];
const megaItems = [
  ...html.matchAll(
    /<a href="([^"]+)" class="navigation__page-title">[\s\S]*?<span class="navigation navigation--primary">([^<]+)<\/span>[\s\S]*?<ul class="mega-nav__links">([\s\S]*?)<\/ul>/g
  ),
];

for (const m of megaItems) {
  const sectionHref = m[1];
  const sectionName = m[2].trim();
  const linksHtml = m[3];
  const children = [
    ...linksHtml.matchAll(
      /href="([^"]+)"[^>]*>([^<]+)<\/a>/g
    ),
  ].map((c) => ({ href: c[1], title: c[2].trim() }));
  sections.push({
    name: sectionName,
    href: sectionHref,
    children,
  });
}

function resolveFromHome(href) {
  const clean = href.split("?")[0].split("#")[0];
  let target = path.normalize(path.join(root, clean));
  // homepage links are like visit/ or ./visit/
  if (clean.startsWith("./")) {
    target = path.normalize(path.join(root, clean.slice(2)));
  }
  if (target.endsWith(path.sep) || !path.extname(target)) {
    target = path.join(target, "index.html");
  }
  return target;
}

function toUrlPath(absFile) {
  let rel = path.relative(root, absFile).replace(/\\/g, "/");
  if (rel.endsWith("/index.html")) rel = rel.slice(0, -"index.html".length);
  if (!rel.startsWith("/")) rel = "/" + rel;
  if (!rel.endsWith("/") && !path.extname(rel)) rel += "/";
  if (rel === "//") rel = "/";
  return rel;
}

function httpGet(urlPath) {
  return new Promise((resolve) => {
    const req = http.get(
      { hostname: "127.0.0.1", port: 5500, path: urlPath, timeout: 12000 },
      (res) => {
        let body = "";
        res.on("data", (c) => {
          body += c;
          if (body.length > 25000) res.destroy();
        });
        res.on("end", () => resolve({ status: res.statusCode, body }));
        res.on("close", () => resolve({ status: res.statusCode, body }));
      }
    );
    req.on("error", (e) => resolve({ status: 0, error: e.message, body: "" }));
    req.on("timeout", () => {
      req.destroy();
      resolve({ status: 0, error: "timeout", body: "" });
    });
  });
}

function analyze(body, exists, status) {
  const title = ((body.match(/<title>([^<]*)<\/title>/i) || [])[1] || "").trim();
  const placeholder = /This page mirrors|Coming soon|TODO placeholder/i.test(body);
  const hasMain = /<main\b/i.test(body);
  const hasHero = /class="[^"]*hero\b/i.test(body);
  const hasTiles = /childpagetileblock|tile-block__list/i.test(body);
  const hasArticle =
    /hero__summary|typography|elemental|accordion|rich-text|content-prose/i.test(
      body
    );
  const ok =
    exists &&
    status === 200 &&
    !placeholder &&
    hasMain &&
    (hasHero || hasTiles || hasArticle);
  return { title, placeholder, hasMain, hasHero, hasTiles, ok };
}

async function checkOne(label, href) {
  const abs = resolveFromHome(href);
  const exists = fs.existsSync(abs);
  const url = exists ? toUrlPath(abs) : href;
  const res = exists
    ? await httpGet(url)
    : { status: 0, body: "", error: "missing file" };
  const info = analyze(res.body || "", exists, res.status);
  return {
    label,
    href,
    url,
    exists,
    status: res.status,
    error: res.error || null,
    ...info,
  };
}

const all = [];
for (const sec of sections) {
  all.push(await checkOne(`[${sec.name}] (section)`, sec.href));
  for (const c of sec.children) {
    all.push(await checkOne(`[${sec.name}] ${c.title}`, c.href));
  }
}

const bad = all.filter((r) => !r.ok);
const ok = all.filter((r) => r.ok);

console.log("SECTIONS FOUND:", sections.map((s) => s.name).join(", "));
console.log("TOTAL LINKS:", all.length);
console.log("OK:", ok.length);
console.log("BAD:", bad.length);
console.log("\n===== BY SECTION =====");
for (const sec of sections) {
  const rows = all.filter((r) => r.label.startsWith(`[${sec.name}]`));
  const b = rows.filter((r) => !r.ok);
  console.log(
    `\n## ${sec.name}: ${rows.length - b.length}/${rows.length} OK`
  );
  for (const r of rows) {
    const mark = r.ok ? "OK  " : "FAIL";
    console.log(
      `  ${mark} | ${r.status || "---"} | ${r.label.replace(`[${sec.name}] `, "")}`
    );
    if (!r.ok) {
      console.log(
        `       exists:${r.exists} placeholder:${r.placeholder} hero:${r.hasHero} tiles:${r.hasTiles} title:${r.title || "-"} url:${r.url}`
      );
    }
  }
}

console.log("\n===== FAIL DETAIL =====");
for (const r of bad) {
  console.log(JSON.stringify(r, null, 0));
}
