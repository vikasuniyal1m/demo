import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import vm from "vm";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const localRoot = path.join(root, "local");

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "shared", "nav-data.js"), "utf8"), ctx);
const nav = ctx.window.INZ_NAV_DATA;

const slugs = new Set([""]);
for (const key of Object.keys(nav)) {
  slugs.add(key);
  for (const link of nav[key].links) slugs.add(link.slug);
}
for (const extra of [
  "process-to-apply",
  "login",
  "search",
  "work/for-employers",
  "contact",
  "contact-us",
  "cookie-preferences",
]) {
  slugs.add(extra);
}

const missing = [];
for (const slug of slugs) {
  const file = path.join(localRoot, slug, "index.html");
  if (!fs.existsSync(file)) missing.push(slug || "(local home)");
}

if (missing.length) {
  console.error("Missing local pages:\n" + missing.map((s) => "  - " + s).join("\n"));
  process.exit(1);
}

console.log("All " + slugs.size + " menu/local pages exist.");
