import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));
const html = await (await fetch("https://www.immigration.govt.nz/")).text();
const start = html.indexOf('class="header__logo"');
const aStart = html.lastIndexOf("<a", start);
const aEnd = html.indexOf("</a>", start) + 4;
const snippet = html.slice(aStart, aEnd);
fs.writeFileSync(path.join(root, "..", "shared", "inz-header-logo.html"), snippet, "utf8");
console.log("Wrote", snippet.length, "chars");
