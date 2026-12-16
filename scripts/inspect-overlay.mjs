import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
const clone = fs.readFileSync("E:/Downloads/imi/css/clone.css", "utf8");
for (const [name, src] of [["app", css], ["clone", clone]]) {
  console.log("\n====", name);
  let i = 0, c = 0;
  while ((i = src.indexOf(".overlay", i)) !== -1 && c < 15) {
    const start = Math.max(0, src.lastIndexOf("}", i - 1));
    let end = src.indexOf("}", i);
    // skip if not a selector start-ish
    const chunk = src.slice(start + 1, end + 1).trim();
    if (chunk.includes("overlay")) {
      console.log(chunk.slice(0, 350));
      console.log("---");
      c++;
    }
    i = end + 1;
  }
}
