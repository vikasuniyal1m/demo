import fs from "fs";
import https from "https";

const LIVE = "https://www.immigration.govt.nz/";

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; INZ-clone-sync/1.0)",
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
          reject(new Error(`${url} -> ${res.statusCode}`));
          return;
        }
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      })
      .on("error", reject);
  });
}

function extractMain(html) {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return match ? match[1] : null;
}

const liveHtml = await fetchText(LIVE);
let main = extractMain(liveHtml);
if (!main) throw new Error("No <main> found on live homepage");

main = main
  .replace(/https?:\/\/(?:www\.)?immigration\.govt\.nz(\/[^"'>\s]*)/gi, "$1")
  .replace(/\s+data-cursor-ref="[^"]*"/g, "");

const file = "index.html";
let page = fs.readFileSync(file, "utf8");
page = page.replace(
  /<main\b[^>]*>[\s\S]*?<\/main>/i,
  `<main id="main" class="main">\n${main.trim()}\n  </main>`
);
page = page
  .replace(/<title>[^<]*<\/title>/i, "<title>Immigration New Zealand :: Immigration New Zealand</title>")
  .replace(/css\/clone\.css(?:\?v=\d+)?/g, "css/clone.css?v=43")
  .replace(/js\/site\.js(?:\?v=\d+)?/g, "js/site.js?v=9");

fs.writeFileSync(file, page);
console.log("Homepage synced:", main.length, "characters");
