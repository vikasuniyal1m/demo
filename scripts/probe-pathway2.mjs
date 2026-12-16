import fs from "fs";
const c = fs.readFileSync("E:/Downloads/imi/live_app.js", "utf8");

for (const t of [
  "decisionpathway=",
  "decisionPathway=",
  "DecisionPathway",
  "nexturl",
  "getNextStepDataForAnswer",
  "history.pushState",
  "history.replaceState",
]) {
  let idx = 0,
    n = 0;
  while ((idx = c.indexOf(t, idx)) !== -1 && n < 5) {
    console.log("\n===", t, n, "at", idx, "===");
    console.log(c.slice(Math.max(0, idx - 150), idx + 450));
    idx++;
    n++;
  }
}
