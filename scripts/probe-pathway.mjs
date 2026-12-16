import fs from "fs";
const c = fs.readFileSync("E:/Downloads/imi/live_app.js", "utf8");
const start = c.indexOf("loginDecisionTreeStore");
console.log("--- store ---");
console.log(c.slice(start, start + 3000));

// find decisionpathway case insensitive
const lower = c.toLowerCase();
let idx = 0;
let n = 0;
while ((idx = lower.indexOf("decisionpathway", idx)) !== -1 && n < 8) {
  console.log("\n--- hit", n, "at", idx, "---");
  console.log(c.slice(Math.max(0, idx - 120), idx + 350));
  idx++;
  n++;
}

// also search replaceState / history with pathway
for (const t of ["fullDecisionPathway.push", "currentDecisionPathway.push", "replaceState", "pushState"]) {
  const i = c.indexOf(t);
  console.log("\n###", t, i);
  if (i >= 0) console.log(c.slice(i, i + 500));
}
