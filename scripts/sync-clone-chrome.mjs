/**
 * Replace site chrome (banners, header, mobile drawer, search/login modals)
 * on every clone page with the same markup as index.html — paths adjusted per depth.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKIP_DIRS = new Set(["nzeta", "realme", "node_modules", "scripts", ".git"]);

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

function extractChrome(html) {
  const start = html.indexOf('<div class="site-banners">');
  const mainIdx = html.indexOf('\n  <main id="main"');
  if (start === -1 || mainIdx === -1) {
    throw new Error("Could not find chrome region in index.html");
  }
  return html.slice(start, mainIdx);
}

const chromeTemplate = extractChrome(indexHtml);

function depthOf(relPath) {
  const dir = path.dirname(relPath);
  if (dir === ".") return 0;
  return dir.split("/").filter(Boolean).length;
}

function prefixRelativeUrls(html, prefix) {
  if (!prefix) return html;
  return html.replace(
    /\b(href|src|action)=(")(?!https?:|#|mailto:|javascript:|data:)([^"]*)/gi,
    (match, attr, q, url) => {
      if (url.startsWith("../") || url.startsWith("/")) return match;
      return `${attr}=${q}${prefix}${url}`;
    }
  );
}

function collectIndexHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) collectIndexHtml(full, out);
    else if (ent.name === "index.html") out.push(full);
  }
  return out;
}

function syncPage(file) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  if (rel === "index.html") return { rel, skipped: true };

  let page = fs.readFileSync(file, "utf8");
  if (!page.includes('<main id="main"')) {
    return { rel, skipped: true, reason: "no main" };
  }

  const prefix = depthOf(rel) ? "../".repeat(depthOf(rel)) : "";
  const chrome = prefixRelativeUrls(chromeTemplate, prefix);

  const skipMatch = page.match(/<a class="skip-link"[^>]*>[\s\S]*?<\/a>/);
  if (!skipMatch) return { rel, skipped: true, reason: "no skip-link" };
  const skipEnd = skipMatch.index + skipMatch[0].length;

  const mainStart = page.indexOf('<main id="main"');
  const before = page.slice(0, skipEnd);
  const after = page.slice(mainStart);

  page =
    before +
    "\n\n  " +
    chrome.trim() +
    "\n\n  " +
    after;

  page = page.replace(
    /<link rel="stylesheet" href="(\.\.\/)*css\/app\.css">/,
    `<link rel="stylesheet" href="${prefix}css/app.css">`
  );
  page = page.replace(
    /<link rel="stylesheet" href="(\.\.\/)*css\/clone\.css(?:\?v=\d+)?">/,
    `<link rel="stylesheet" href="${prefix}css/clone.css?v=20">`
  );

  page = page.replace(
    /<script>window\.CLONE_PREFIX = "[^"]*";<\/script>\s*<script src="[^"]*site\.js[^"]*"><\/script>/,
    `<script>window.CLONE_PREFIX = "${prefix}";</script>\n  <script src="${prefix}js/site.js?v=5"></script>`
  );

  fs.writeFileSync(file, page);
  return { rel, updated: true };
}

const files = collectIndexHtml(root);
const results = files.map(syncPage);
const updated = results.filter((r) => r.updated);
console.log(`Synced chrome on ${updated.length} pages (from index.html).`);
updated.slice(0, 5).forEach((r) => console.log("  ", r.rel));
if (updated.length > 5) console.log(`  ... and ${updated.length - 5} more`);
