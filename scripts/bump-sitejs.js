const fs = require("fs");
const path = require("path");
const root = __dirname + "/..";

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".git") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name === "index.html") out.push(p);
  }
  return out;
}

let n = 0;
for (const f of walk(root)) {
  let h = fs.readFileSync(f, "utf8");
  const next = h.replace(/js\/site\.js\?v=\d+/g, "js/site.js?v=8");
  if (next !== h) {
    fs.writeFileSync(f, next);
    n++;
  }
}
console.log("bumped", n);

const sample = fs.readFileSync(
  path.join(
    root,
    "visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand/index.html"
  ),
  "utf8"
);
console.log("prefix", (sample.match(/CLONE_PREFIX = "([^"]+)/) || [])[1]);
console.log(
  "hrefs",
  [...sample.matchAll(/href="([^"]*visa-tool[^"]*)"/g)].map((m) => m[1])
);
