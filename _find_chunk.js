const fs = require("fs");
const js = fs.readFileSync("nzeta_main.js", "utf8");
for (const re of [/865:"([a-f0-9]+)"/g, /"865":"([a-f0-9]+)"/g, /865:\s*"([a-f0-9]+)"/g]) {
  let m;
  while ((m = re.exec(js))) console.log("match", m[1]);
}
// webpack 5 often: {865: "hash"
const idx = js.indexOf("865:");
console.log("around 865:", js.substring(idx, idx + 80));
const mapIdx = js.lastIndexOf("},[");
// find chunk map near end
const end = js.slice(-2500);
console.log("END:\n", end);
