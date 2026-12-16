import http from "http";
import { URL } from "url";
import fs from "fs";

const base = "http://127.0.0.1:8080";
const seen = new Set();
const broken = [];
const queue = ["/"];

function get(pathname, redirects = 0, requestUrl = base + pathname) {
  return new Promise((resolve) => {
    const req = http.get(requestUrl, { timeout: 10000 }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        if (redirects >= 5) {
          resolve({ status: res.statusCode, body: "", requestUrl, error: "too many redirects" });
          return;
        }
        const next = new URL(res.headers.location, requestUrl);
        if (next.origin !== base) {
          resolve({ status: 200, body: "", requestUrl: next.href });
          return;
        }
        resolve(get(next.pathname + next.search, redirects + 1, next.href));
        return;
      }
      let body = "";
      res.on("data", (chunk) => body += chunk);
      res.on("end", () => resolve({ status: res.statusCode, body, requestUrl }));
    });
    req.on("timeout", () => req.destroy());
    req.on("error", (error) => resolve({ status: 0, body: "", error: error.message }));
  });
}

while (queue.length) {
  const route = queue.shift();
  if (seen.has(route)) continue;
  seen.add(route);
  const res = await get(route);
  if (res.status !== 200) {
    broken.push([route, res.status, res.error || ""]);
    continue;
  }
  const hrefs = [...res.body.matchAll(/\b(?:href|data-href)=["']([^"']+)["']/gi)].map((match) => match[1]);
  for (const href of hrefs) {
    if (/^(mailto|tel|javascript|data):/i.test(href) || href.startsWith("#")) continue;
    let pathname;
    try {
      const u = new URL(href, res.requestUrl || base + route);
      if (u.origin !== base) continue;
      pathname = u.pathname;
    } catch {
      continue;
    }
    if (pathname.endsWith("/index.html")) pathname = pathname.slice(0, -"index.html".length);
    if (/\.[^/]+$/.test(pathname) && !pathname.endsWith(".html")) continue;
    if (!pathname.endsWith("/") && !pathname.endsWith(".html")) pathname += "/";
    if (!seen.has(pathname) && !queue.includes(pathname)) queue.push(pathname);
  }
}

console.log(`Local HTML routes checked: ${seen.size}`);
console.log(`Broken local routes: ${broken.length}`);
fs.writeFileSync(
  "_local_broken_routes.txt",
  broken.map((item) => item[0].replace(/^\/|\/$/g, "")).join("\n")
);
for (const item of broken) console.log("BROKEN", item[0], item[1], item[2]);
