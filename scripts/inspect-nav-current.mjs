import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
let i = 0, c = 0;
while ((i = css.indexOf("nav__item--current", i)) !== -1 && c < 8) {
  const start = Math.max(0, css.lastIndexOf("}", i - 1));
  const end = css.indexOf("}", i);
  console.log(css.slice(start + 1, end + 1).trim().slice(0, 400));
  console.log("---");
  i = end + 1;
  c++;
}
