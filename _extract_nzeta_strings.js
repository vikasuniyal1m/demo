const fs = require("fs");
const files = ["865.js", "338.js", "common.js"];
for (const f of files) {
  const js = fs.readFileSync("nzeta/assets/live/" + f, "utf8");
  console.log("\n====", f, js.length, "====");
  // Extract quoted English strings longer than 15 chars
  const strs = [...js.matchAll(/"((?:[^"\\]|\\.){15,220})"/g)]
    .map((m) => m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"'))
    .filter((s) => /[A-Za-z]/.test(s) && !s.includes("function") && !/^[\w./-]+$/.test(s));
  const uniq = [...new Set(strs)];
  // Prefer human-readable
  const human = uniq.filter(
    (s) =>
      /\s/.test(s) ||
      /NZeTA|passport|status|Required|English|Chinese|Search|Yes|No|reference|birth|expiry|citizen/i.test(
        s
      )
  );
  console.log(human.slice(0, 80).join("\n---\n"));
}
