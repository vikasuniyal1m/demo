import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
const needles = [".tile{", ".tile__title{", ".tile__content{", ".tile__arrow", "childpagetile", ".tile:hover", "tile-block__list-item"];
for (const n of needles) {
  console.log("\n====", n);
  let i = 0, c = 0;
  while ((i = css.indexOf(n, i)) !== -1 && c < 4) {
    const start = Math.max(0, css.lastIndexOf("}", i - 1));
    const end = css.indexOf("}", i);
    console.log(css.slice(start + 1, end + 1).trim().slice(0, 450));
    console.log("---");
    i = end + 1;
    c++;
  }
}
