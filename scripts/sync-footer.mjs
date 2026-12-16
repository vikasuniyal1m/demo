/**
 * Apply homepage footer to every page. Depth-aware path prefixes only —
 * markup/structure stays identical.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const m = home.match(/<footer class="footer bg--dark-blue">[\s\S]*?<\/footer>/i);
if (!m) {
  console.error("canonical footer not found in index.html");
  process.exit(1);
}
const CANONICAL = m[0];

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    if (name.name.startsWith(".")) continue;
    if (name.name === "node_modules" || name.name === "scripts") continue;
    const full = path.join(dir, name.name);
    if (name.isDirectory()) walk(full, out);
    else if (name.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function prefixFor(file) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  const dir = path.posix.dirname(rel);
  if (!dir || dir === ".") return "";
  const depth = dir.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}

function retarget(footer, prefix) {
  if (!prefix) return footer;
  let html = footer;
  // data-href="path" (not absolute, not #)
  html = html.replace(
    /\b(data-href)=(")(?!https?:\/\/|#|\/|\.\.\/)([^"]+)/gi,
    `$1=$2${prefix}$3`
  );
  // href="path" same
  html = html.replace(
    /\b(href)=(")(?!https?:\/\/|#|mailto:|tel:|\/|\.\.\/)([^"]+)/gi,
    `$1=$2${prefix}$3`
  );
  // src="assets/..."
  html = html.replace(
    /\b(src)=(")(?!https?:\/\/|data:|\/|\.\.\/)([^"]+)/gi,
    `$1=$2${prefix}$3`
  );
  return html;
}

const files = walk(root);
let updated = 0;
let skipped = 0;

for (const file of files) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  // skip realme microsite + NZeTA tool pages (own chrome/footer)
  if (rel.startsWith("realme/") || rel.startsWith("nzeta/")) {
    skipped++;
    continue;
  }
  let html = fs.readFileSync(file, "utf8");
  if (!/<footer\b/i.test(html)) {
    skipped++;
    continue;
  }
  const prefix = prefixFor(file);
  const footer = retarget(CANONICAL, prefix);
  const next = html.replace(
    /<footer\b[^>]*>[\s\S]*?<\/footer>/i,
    footer
  );
  if (next === html) {
    // already identical after retarget? compare normalized
    skipped++;
    continue;
  }
  fs.writeFileSync(file, next);
  updated++;
  console.log("OK", rel, prefix || "(root)");
}

console.log(`\nUpdated ${updated} pages, skipped ${skipped}.`);
