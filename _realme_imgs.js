const fs = require("fs");
const h = fs.readFileSync("realme_live.html", "utf8");
const imgs = [...h.matchAll(/https?:\/\/[^"'>\s]+\.(?:jpg|jpeg|png|webp|svg)/gi)].map((m) => m[0]);
console.log([...new Set(imgs)].slice(0, 40).join("\n"));
