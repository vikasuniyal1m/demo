import fs from "fs";
import path from "path";
import http from "http";

const root = "E:/Downloads/imi";
const page = path.join(root, "visit/what-you-need-to-visit-new-zealand/index.html");
const html = fs.readFileSync(page, "utf8");
const main = (html.match(/<main[\s\S]*?<\/main>/i) || [""])[0];
const pageDir = path.dirname(page);

const hrefs = [...main.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const unique = [...new Set(hrefs)].filter(
  (h) => h && !h.startsWith("#") && !h.startsWith("http")
);

function resolveLocal(href) {
  const clean = href.split("?")[0].split("#")[0];
  let target = path.normalize(path.join(pageDir, clean));
  if (target.endsWith(path.sep) || !path.extname(target)) {
    target = path.join(target, "index.html");
  }
  return target;
}

function httpGet(urlPath) {
  return new Promise((resolve) => {
    const req = http.get(
      { hostname: "127.0.0.1", port: 5500, path: urlPath, timeout: 10000 },
      (res) => {
        let body = "";
        res.on("data", (c) => {
          body += c;
          if (body.length > 20000) res.destroy();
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
  if (!rel.startsWith("/")) rel = "/" + rel;
  if (!rel.endsWith("/") && !path.extname(rel)) rel += "/";
  return rel;
}

console.log("MAIN CONTENT LINKS:", unique.length);
for (const href of unique) {
  const abs = resolveLocal(href);
  const exists = fs.existsSync(abs);
  const urlPath = exists ? toUrlPath(abs) : null;
  let status = null,
    title = null,
    hero = false,
    placeholder = false,
    h1 = null;
  if (exists) {
    const res = await httpGet(urlPath);
    status = res.status;
    if (res.body) {
      title = (res.body.match(/<title>([^<]*)<\/title>/i) || [])[1] || null;
      hero = /hero--landingpage|hero--generic|hero--checklist/i.test(res.body);
      placeholder = /This page mirrors|Coming soon/i.test(res.body);
      const h1m = res.body.match(/<h1[^>]*>[\s\S]*?<span class="hero__title-main">\s*([^<]+)/i)
        || res.body.match(/<h1[^>]*>\s*([^<]+)/i);
      h1 = h1m ? h1m[1].trim().replace(/\s+/g, " ") : null;
    }
  }
  const ok = exists && status === 200 && !placeholder;
  console.log(
    `${ok ? "OK" : "FAIL"} | ${status || "-"} | ${href}`
  );
  console.log(`     title: ${title || "-"}`);
  console.log(`     h1: ${h1 || "-"} | hero:${hero} placeholder:${placeholder}`);
}
