import fs from "fs";
import path from "path";
import http from "http";

const root = "E:/Downloads/imi";
const page = path.join(root, "visit/what-you-need-to-visit-new-zealand/index.html");
const html = fs.readFileSync(page, "utf8");
const pageDir = path.dirname(page);

const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const unique = [...new Set(hrefs)].filter(
  (h) =>
    h &&
    !h.startsWith("#") &&
    !h.startsWith("mailto:") &&
    !h.startsWith("tel:") &&
    !h.startsWith("javascript:") &&
    !h.startsWith("http")
);

function resolveLocal(href) {
  // strip query
  const clean = href.split("?")[0].split("#")[0];
  let target = path.normalize(path.join(pageDir, clean));
  if (target.endsWith(path.sep) || !path.extname(target)) {
    // directory style -> index.html
    target = path.join(target, "index.html");
  }
  return target;
}

function httpGet(urlPath) {
  return new Promise((resolve) => {
    const req = http.get(
      { hostname: "127.0.0.1", port: 5500, path: urlPath, timeout: 8000 },
      (res) => {
        let body = "";
        res.on("data", (c) => {
          body += c;
          if (body.length > 8000) res.destroy();
        });
        res.on("end", () => resolve({ status: res.statusCode, body }));
        res.on("close", () => resolve({ status: res.statusCode, body }));
      }
    );
    req.on("error", (e) => resolve({ status: 0, error: e.message }));
    req.on("timeout", () => {
      req.destroy();
      resolve({ status: 0, error: "timeout" });
    });
  });
}

function toUrlPath(absFile) {
  let rel = path.relative(root, absFile).replace(/\\/g, "/");
  if (rel.endsWith("/index.html")) rel = rel.slice(0, -10);
  else if (rel.endsWith("index.html")) rel = rel.slice(0, -10) || "/";
  if (!rel.startsWith("/")) rel = "/" + rel;
  if (!rel.endsWith("/") && !rel.includes(".")) rel += "/";
  return rel;
}

const results = [];
for (const href of unique.sort()) {
  const abs = resolveLocal(href);
  const exists = fs.existsSync(abs);
  let status = null;
  let title = null;
  let hasMain = false;
  let placeholder = false;
  let err = null;
  if (exists) {
    const urlPath = toUrlPath(abs);
    const res = await httpGet(urlPath);
    status = res.status;
    err = res.error || null;
    if (res.body) {
      const tm = res.body.match(/<title>([^<]*)<\/title>/i);
      title = tm ? tm[1].trim() : null;
      hasMain = /<main\b/i.test(res.body);
      placeholder = /This page mirrors|Coming soon|TODO placeholder/i.test(
        res.body
      );
    }
  }
  results.push({
    href,
    exists,
    status,
    title,
    hasMain,
    placeholder,
    err,
    file: path.relative(root, abs).replace(/\\/g, "/"),
  });
}

const bad = results.filter(
  (r) => !r.exists || r.status !== 200 || r.placeholder || !r.hasMain
);
const ok = results.filter((r) => !bad.includes(r));

console.log("TOTAL", results.length);
console.log("OK", ok.length);
console.log("BAD", bad.length);
console.log("\n=== BAD ===");
for (const r of bad) {
  console.log(
    JSON.stringify({
      href: r.href,
      exists: r.exists,
      status: r.status,
      placeholder: r.placeholder,
      hasMain: r.hasMain,
      title: r.title,
      err: r.err,
      file: r.file,
    })
  );
}
console.log("\n=== OK sample (first 15) ===");
for (const r of ok.slice(0, 15)) {
  console.log(`OK ${r.href} -> ${r.title}`);
}
