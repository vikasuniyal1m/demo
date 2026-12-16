const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name === "index.html") out.push(p);
  }
  return out;
}

function slugOf(file) {
  const rel = path.relative(root, path.dirname(file)).replace(/\\/g, "/");
  return rel === "" ? "" : rel;
}

function depthOf(slug) {
  return slug.split("/").filter(Boolean).length;
}

const pages = walk(root).filter((f) => {
  const s = slugOf(f);
  return (
    s.startsWith("visit/") ||
    s.startsWith("visas/") ||
    s.startsWith("process-to-apply/") ||
    s === "visit" ||
    s === "visas" ||
    s === "process-to-apply" ||
    s === "contact-us"
  );
});

const problems = [];
for (const file of pages) {
  const slug = slugOf(file);
  const d = depthOf(slug);
  const html = fs.readFileSync(file, "utf8");
  const hrefs = [...html.matchAll(/\b(?:href|src|action)=["']([^"']+)["']/gi)].map(
    (m) => m[1]
  );
  for (const href of hrefs) {
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:"))
      continue;
    if (/^https?:\/\//i.test(href)) continue;
    if (href.startsWith("/")) {
      // root absolute ok
      continue;
    }
    // relative that mentions section twice when resolved
    try {
      const abs = new URL(href, "http://x/" + (slug ? slug + "/" : "")).pathname;
      if (/^\/(visit|study|work|live)\/\1\//.test(abs)) {
        problems.push({ slug, href, abs });
      }
    } catch {}
  }
}

console.log("pages checked", pages.length);
console.log("doubled problems", problems.length);
const uniq = new Map();
for (const p of problems) {
  const k = p.slug + " :: " + p.href;
  if (!uniq.has(k)) uniq.set(k, p);
}
[...uniq.values()].slice(0, 60).forEach((p) =>
  console.log(`${p.slug}\n  ${p.href}\n  => ${p.abs}`)
);
