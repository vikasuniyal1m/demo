const fs = require("fs");
const js = fs.readFileSync("nzeta/assets/live/main.js", "utf8");

// Find app component template pieces
const needles = [
  "mat-toolbar",
  "mat-tab-nav-bar",
  "mat-tab-link",
  "logo_mobile",
  "logo.svg",
  "footer",
  "externalLinks",
  "cookie",
  "app-root",
  "router-outlet",
  "Check your NZeTA status",
  "Request an NZeTA",
];
for (const n of needles) {
  let idx = 0,
    c = 0;
  while ((idx = js.indexOf(n, idx)) !== -1 && c < 2) {
    console.log("\n===", n, "@", idx);
    console.log(
      js
        .slice(Math.max(0, idx - 100), idx + 400)
        .replace(/\\n/g, "\n")
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"')
    );
    idx += n.length;
    c++;
  }
}

// Find large templates in main
const re = /template:\s*`([\s\S]{200,8000})`/g;
let m,
  i = 0;
while ((m = re.exec(js)) && i < 10) {
  fs.writeFileSync("nzeta/assets/live/main_tpl_" + i + ".html", m[1]);
  console.log("main tpl", i, m[1].slice(0, 100).replace(/\n/g, " "));
  i++;
}
const re2 = /template:\s*'((?:\\'|[^']){200,8000})'/g;
i = 0;
while ((m = re2.exec(js)) && i < 15) {
  const t = m[1].replace(/\\n/g, "\n").replace(/\\'/g, "'");
  if (/toolbar|footer|tab|logo|router/i.test(t)) {
    fs.writeFileSync("nzeta/assets/live/main_tpl_s_" + i + ".html", t);
    console.log("main str tpl", i, t.slice(0, 120).replace(/\n/g, " "));
  }
  i++;
}
