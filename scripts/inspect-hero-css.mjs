import fs from "fs";
const css = fs.readFileSync("E:/Downloads/imi/css/app.css", "utf8");
const clone = fs.readFileSync("E:/Downloads/imi/css/clone.css", "utf8");

function findRules(src, needle) {
  const idxs = [];
  let i = 0;
  while ((i = src.indexOf(needle, i)) !== -1) {
    idxs.push(i);
    i += needle.length;
  }
  for (const idx of idxs.slice(0, 8)) {
    const start = Math.max(0, src.lastIndexOf("}", idx - 1));
    const end = src.indexOf("}", idx);
    console.log("---");
    console.log(src.slice(start + 1, end + 1).trim().slice(0, 500));
  }
}

console.log("=== app hero--landingpage ===");
findRules(css, "hero--landingpage");
console.log("\n=== app .hero__title ===");
findRules(css, ".hero__title{");
console.log("\n=== clone hero ===");
findRules(clone, "hero");
console.log("\n=== body/main dark? ===");
for (const n of ["body{", ".main{", "bg--darkest", "mega-nav__holder"]) {
  console.log("\n>>", n);
  findRules(css, n);
}
