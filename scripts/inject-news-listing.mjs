/**
 * Inject captured live news-listing HTML into local news-centre page.
 * Rewrites absolute /paths to local relative paths.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const listingFile = path.join(root, "about-us/news-centre/_live-news-listing.html");
const pageFile = path.join(root, "about-us/news-centre/index.html");

let listing = fs.readFileSync(listingFile, "utf8");
// root-absolute -> relative from about-us/news-centre/
listing = listing.replace(/\b(href|src|action)=["']\/(?!\/)/gi, `$1="../../`);
listing = listing.replace(/https?:\/\/(?:www\.)?immigration\.govt\.nz\//gi, "../../");
listing = listing.replace(/\s+data-cursor-ref="[^"]*"/g, "");
// pagination ?page= keep as relative links under news-centre
listing = listing.replace(
  /href="\.\.\/\.\.\/about-us\/news-centre\/\?page=/g,
  'href="./?page='
);
listing = listing.replace(
  /href="\.\.\/\.\.\/about-us\/news-centre\/([^"?#]+)/g,
  'href="./$1'
);

let page = fs.readFileSync(pageFile, "utf8");
const replaced = page.replace(
  /<news-announcement-search[\s\S]*?<\/news-announcement-search>/i,
  listing
);
if (replaced === page) {
  console.error("FAIL: news-announcement-search not found");
  process.exit(1);
}
page = replaced
  .replace(/css\/clone\.css(?:\?v=\d+)?/g, "css/clone.css?v=28")
  .replace(/js\/site\.js(?:\?v=\d+)?/g, "js/site.js?v=8");

fs.writeFileSync(pageFile, page);
console.log("OK injected news listing,", listing.length, "chars");
