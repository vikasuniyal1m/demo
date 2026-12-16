/**
 * Fix window.CLONE_PREFIX on every index.html to match folder depth.
 * Also normalize content hrefs like ../../visit/x -> /visit/x (root-absolute).
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const SECTIONS =
  "visit|study|work|live|visas|process-to-apply|about-us|contact-us|nzeta|search|realme";

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      ent.name === "node_modules" ||
      ent.name === ".git" ||
      ent.name.startsWith("live_")
    )
      continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name === "index.html") out.push(p);
  }
  return out;
}

function slugOf(file) {
  const rel = path.relative(root, path.dirname(file)).replace(/\\/g, "/");
  return rel === "." ? "" : rel;
}

function prefixOf(slug) {
  const d = slug.split("/").filter(Boolean).length;
  return d ? "../".repeat(d) : "";
}

let fixedPrefix = 0;
let fixedHref = 0;
let filesTouched = 0;

for (const file of walk(root)) {
  const slug = slugOf(file);
  const prefix = prefixOf(slug);
  let html = fs.readFileSync(file, "utf8");
  const before = html;

  html = html.replace(
    /window\.CLONE_PREFIX\s*=\s*["'][^"']*["']/g,
    `window.CLONE_PREFIX = "${prefix}"`
  );

  // ../../visit/foo or ../visit/foo -> /visit/foo (same for other sections)
  // Do not touch css/js/assets relative paths.
  html = html.replace(
    new RegExp(
      `\\b(href|action)=(["'])(?:(?:\\.\\./)+)(${SECTIONS})/`,
      "gi"
    ),
    `$1=$2/$3/`
  );

  if (html !== before) {
    fs.writeFileSync(file, html);
    filesTouched++;
    if (before.includes("CLONE_PREFIX") && html.includes(`CLONE_PREFIX = "${prefix}"`))
      fixedPrefix++;
  }
}

console.log("files updated:", filesTouched);
console.log("done. sample check...");

// verify a known bad case
const sample =
  "visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand/index.html";
const s = fs.readFileSync(path.join(root, sample), "utf8");
const m = s.match(/CLONE_PREFIX = "([^"]*)"/);
console.log(sample, "=>", m && m[1], "(expect ../../../)");
const tile = s.match(/href="([^"]*visa-tool-test[^"]*)"/);
console.log("sample visa-tool href:", tile && tile[1]);
