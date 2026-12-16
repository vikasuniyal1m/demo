/**
 * Fix remaining RealMe broken attrs:
 *   href='/path/'  class=''>
 * → href="/path/" class="">
 */
import fs from "fs";
import path from "path";

const root = "E:/Downloads/imi/realme";

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith(".") || ent.name.startsWith("_")) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else if (/\.html?$/i.test(ent.name)) out.push(full);
  }
  return out;
}

let filesChanged = 0;
let totalFixes = 0;

for (const file of walk(root)) {
  let html = fs.readFileSync(file, "utf8");
  const before = html;
  let fixes = 0;

  // Single-quoted href/src with trailing mismatched quote + empty class
  html = html.replace(/\b(href|src)='([^']*?)'\s+class=''/g, (_m, attr, url) => {
    fixes++;
    return `${attr}="${url}" class=""`;
  });

  // Double-quoted leftover
  html = html.replace(/\b(href|src)="([^"]*?)'\s+class=''/g, (_m, attr, url) => {
    fixes++;
    return `${attr}="${url}" class=""`;
  });

  // Mangled footer class on single quotes
  html = html.replace(
    /\b(href|src)='([^']+)'\s+class='\s*([^']*?)\s*class'\s*>/g,
    (_m, attr, url, cls) => {
      fixes++;
      return `${attr}="${url}" class="${String(cls).trim()}">`;
    }
  );

  if (html !== before) {
    fs.writeFileSync(file, html);
    filesChanged++;
    totalFixes += fixes;
    console.log("fixed", path.relative(root, file), `(${fixes})`);
  }
}

console.log(`\nDone. ${filesChanged} files, ${totalFixes} replacements.`);
