import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
for (const n of ["tile-block__list--full", "tile-block__list--odd", "tile-block__list--11", "grid-template-columns:repeat(3"]) {
  let i = 0, c = 0;
  console.log("\n====", n);
  while ((i = css.indexOf(n, i)) !== -1 && c < 3) {
    const start = Math.max(0, css.lastIndexOf("}", i - 1));
    const end = css.indexOf("}", i);
    console.log(css.slice(start + 1, end + 1).trim().slice(0, 350));
    i = end + 1;
    c++;
  }
}
