import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
const needles = [
  ".hero{",
  "--hero-bg-color",
  "hero__summary",
  "hero__content-breadcrumbs",
  "landing-page__elemental",
  "tile-block__tile",
  "childpagetile",
];
for (const n of needles) {
  console.log("\n====", n);
  let i = 0, c = 0;
  while ((i = css.indexOf(n, i)) !== -1 && c < 5) {
    const start = Math.max(0, css.lastIndexOf("}", i - 1));
    const end = css.indexOf("}", i);
    console.log(css.slice(start + 1, end + 1).trim().slice(0, 400));
    console.log("---");
    i = end + 1;
    c++;
  }
}
