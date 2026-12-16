import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
// find .bg{ or .bg, carefully
const re = /\.bg(?:--[\w-]+)?(?:\.[\w-]+)*(?:,\.[\w.-]+)*\{[^}]*background[^}]*\}/g;
const matches = css.match(re) || [];
console.log("bg rules count", matches.length);
for (const m of matches.slice(0, 30)) console.log(m.slice(0, 250), "\n---");

// specifically .bg{
let i = css.indexOf(".bg{");
console.log("\n.bg{", i, css.slice(i, i+200));
i = css.indexOf(".bg,");
console.log("\n.bg,", i, css.slice(i, i+200));
