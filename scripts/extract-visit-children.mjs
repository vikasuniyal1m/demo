import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  "visit",
  "visit/what-you-need-to-visit-new-zealand",
  "visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta",
  "visit/visiting-on-business",
  "visit/transiting-through-new-zealand",
  "visit/crew-travelling-to-new-zealand",
];

const links = new Set();
for (const p of pages) {
  const file = path.join(root, ...p.split("/"), "index.html");
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [""])[0];
  for (const m of main.matchAll(/href="((?:\.\.\/)+)([^"]+)"/g)) {
    let slug = m[2].replace(/\/$/, "").replace(/index\.html$/, "");
    if (!slug || slug.includes("#") || slug.includes("http") || slug.endsWith(".pdf"))
      continue;
    if (slug.startsWith("visit/") || slug.startsWith("process-to-apply/")) {
      links.add(slug);
    }
  }
}

const missing = [...links].filter(
  (s) => !fs.existsSync(path.join(root, ...s.split("/"), "index.html"))
);
console.log("ALL", links.size);
console.log([...links].sort().join("\n"));
console.log("\nMISSING", missing.length);
console.log(missing.sort().join("\n"));
