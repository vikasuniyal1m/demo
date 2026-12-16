import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
let i = 0, c = 0;
while ((i = css.indexOf("hero-bg-color", i)) !== -1 && c < 20) {
  const start = Math.max(0, css.lastIndexOf("{", i) - 80);
  const end = css.indexOf("}", i);
  console.log(css.slice(start, end + 1).trim().slice(0, 300));
  console.log("---");
  i = end + 1;
  c++;
}
// also search background-color.*hero
const m = css.match(/\.hero[^{]*\{[^}]*background[^}]*\}/g);
console.log("\nhero bg rules", m && m.slice(0, 10));
