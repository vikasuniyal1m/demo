import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
for (const n of ["--font-size-h3:", "--font-size-summary:", "--color-dark-blue:", "--color-light-grey-50:"]) {
  const i = css.indexOf(n);
  console.log(n, css.slice(i, i + 80));
}
// base .tile rule in app
let i = css.indexOf("}.tile{");
if (i < 0) i = css.indexOf(".tile{background");
console.log("\ntile base search");
const idxs = [];
let p = 0;
while ((p = css.indexOf(".tile{", p)) !== -1) {
  idxs.push(p);
  p += 6;
}
console.log("count", idxs.length);
for (const idx of idxs.slice(0, 6)) {
  console.log(css.slice(idx, idx + 280));
  console.log("---");
}
