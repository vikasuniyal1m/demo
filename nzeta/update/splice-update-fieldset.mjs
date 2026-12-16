import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const formPath = path.join(dir, "change-request-form.html");
const fragPath = path.join(dir, "_update_fieldset_fragment.html");
let form = fs.readFileSync(formPath, "utf8");
const frag = fs.readFileSync(fragPath, "utf8");
const start = form.indexOf('<div id="c_bJMnO2w"');
const end = form.indexOf('<div id="c_p5ZVEP4"');
if (start === -1 || end === -1 || end <= start) {
  console.error("markers not found", start, end);
  process.exit(1);
}
form = form.slice(0, start) + frag.trim() + "\n\n          " + form.slice(end);
fs.writeFileSync(formPath, form);
console.log("spliced");
