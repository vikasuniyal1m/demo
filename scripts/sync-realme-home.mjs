import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIVE = "https://www.realme.govt.nz/en-nz/";
const out = path.join(root, "realme", "index.html");

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; RealMe-clone/1.0)",
            Accept: "text/html",
          },
        },
        (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            const next = new URL(res.headers.location, url).href;
            res.resume();
            return resolve(get(next));
          }
          const chunks = [];
          res.on("data", (c) => chunks.push(c));
          res.on("end", () =>
            resolve({
              status: res.statusCode,
              body: Buffer.concat(chunks).toString("utf8"),
            })
          );
        }
      )
      .on("error", reject);
  });
}

function rewrite(html) {
  // Absolute live site -> local relative from /realme/
  html = html.replace(/https?:\/\/www\.realme\.govt\.nz\/en-nz\//gi, "./");
  html = html.replace(/https?:\/\/www\.realme\.govt\.nz\/mi-nz\//gi, "./mi/");
  html = html.replace(/https?:\/\/www\.realme\.govt\.nz\/realme\//gi, "./");
  html = html.replace(/https?:\/\/www\.realme\.govt\.nz\//gi, "./");

  // Root-absolute paths on realme site
  html = html.replace(/\b(href|src|action)=["']\/en-nz\//gi, `$1="./`);
  html = html.replace(/\b(href|src|action)=["']\/mi-nz\//gi, `$1="./mi/`);
  html = html.replace(/\b(href|src|action)=["']\/realme\//gi, `$1="./`);
  // Keep CDN assets (cloudfront) as-is — they work offline-ish with network

  // Local screen.css / icons if referenced as /realme/
  html = html.replace(/href=["']\.\/screen\.css["']/gi, 'href="screen.css"');
  html = html.replace(/href=["']\.\/icons-fallback\.css["']/gi, 'href="icons-fallback.css"');

  // Map common en-nz paths to local folder structure
  const map = [
    ["realme-login/", "realme-login/"],
    ["realme-verified-identity/", "realme-verified-identity/"],
    ["where-to-use-realme/", "where-to-use-realme/"],
    ["protecting-your-privacy/", "protecting-your-privacy/"],
    ["work-with-us/", "work-with-us/"],
    ["help/", "help/"],
    ["about-us/", "about-us/"],
    ["contact-us/", "contact-us/"],
    ["terms-use/", "terms-use/"],
    ["privacy/", "privacy/"],
    ["changelog/", "changelog/"],
    ["developers/", "developers/"],
    ["search/", "search/"],
    ["site-information/", "site-information/"],
    ["login/", "login/"],
  ];
  // already relative after rewrite

  // Prefer local site.bundle.js if present
  if (fs.existsSync(path.join(root, "realme", "site.bundle.js"))) {
    html = html.replace(
      /src=["']https?:\/\/www\.realme\.govt\.nz\/realme\/site\.bundle\.js["']/gi,
      'src="site.bundle.js"'
    );
    html = html.replace(/src=["']\.\/site\.bundle\.js["']/gi, 'src="site.bundle.js"');
  }

  // Strip analytics optional - keep for fidelity
  return html;
}

const { status, body } = await get(LIVE);
if (status !== 200) {
  console.error("FAIL fetch", status);
  process.exit(1);
}
const rewritten = rewrite(body);
fs.writeFileSync(out, rewritten);
console.log("OK wrote realme/index.html", rewritten.length, "bytes");
console.log("title", (rewritten.match(/<title>([^<]+)/) || [])[1]);
