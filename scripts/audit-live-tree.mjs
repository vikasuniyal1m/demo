import fs from "fs";
import https from "https";

const LIVE = "https://www.immigration.govt.nz";
const ROOT = new URL("../", `file://${process.cwd().replace(/\\/g, "/")}/`).pathname;

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; INZ-clone-audit/1.0)",
        Accept: "text/html",
      },
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        fetchText(new URL(res.headers.location, url).href).then(resolve, reject);
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`${res.statusCode} ${url}`));
        return;
      }
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    }).on("error", reject);
  });
}

function normalizeUrl(url) {
  const u = new URL(url, LIVE);
  u.hostname = "www.immigration.govt.nz";
  u.protocol = "https:";
  u.hash = "";
  u.search = "";
  if (!u.pathname.endsWith("/") && !/\.[^/]+$/.test(u.pathname)) u.pathname += "/";
  return u.pathname;
}

const queue = ["/"];
const seen = new Set();
const failed = [];
let checked = 0;

while (queue.length) {
  const route = queue.shift();
  if (seen.has(route) || seen.size >= 300) continue;
  seen.add(route);
  try {
    const html = await fetchText(LIVE + route);
    checked++;
    const hrefs = [...html.matchAll(/\b(?:href|data-href)=["']([^"'#]+)["']/gi)]
      .map((match) => match[1]);
    for (const href of hrefs) {
      if (/^(mailto|tel|javascript):/i.test(href)) continue;
      let path;
      try {
        if (/^https?:/i.test(href)) {
          const u = new URL(href);
          if (!/immigration\.govt\.nz$/i.test(u.hostname)) continue;
          path = normalizeUrl(u.href);
        } else {
          path = normalizeUrl(new URL(href, LIVE + route).href);
        }
      } catch {
        continue;
      }
      if (!path.startsWith("/")) continue;
      if (path.includes("/assets/") || /\.(pdf|jpg|jpeg|png|gif|svg|zip|docx?|xlsx?|pptx?)$/i.test(path)) continue;
      if (!seen.has(path) && !queue.includes(path)) queue.push(path);
    }
  } catch (error) {
    failed.push(`${route} ${error.message}`);
  }
  if (checked % 25 === 0) console.log(`Audited ${checked} live pages, queued ${queue.length}`);
}

const localRoutes = [...seen].map((route) => route.replace(/^\/|\/$/g, ""));
const missing = [];
for (const route of localRoutes) {
  const file = route ? `${process.cwd()}\\${route.split("/").join("\\")}\\index.html` : `${process.cwd()}\\index.html`;
  if (!fs.existsSync(file)) missing.push(route || "(home)");
}

fs.writeFileSync("_live_routes.txt", [...seen].map((route) => route.replace(/^\/|\/$/g, "")).filter(Boolean).join("\n"));
fs.writeFileSync("_missing_live_routes.txt", missing.join("\n"));

console.log(`Live routes discovered: ${seen.size}`);
console.log(`Live fetch failures: ${failed.length}`);
console.log(`Missing local routes: ${missing.length}`);
for (const route of failed.slice(0, 20)) console.log("FETCH_FAIL", route);
for (const route of missing.slice(0, 200)) console.log("MISSING", route);
