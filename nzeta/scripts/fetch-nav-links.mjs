const res = await fetch("https://www.immigration.govt.nz/visas/", {
  headers: { "User-Agent": "Mozilla/5.0" },
});
const html = await res.text();
const sections = ["visit", "study", "work", "live", "about-us"];
const out = {};
for (const sec of sections) {
  const re = new RegExp(`href="/(${sec}[^"]*)"`, "g");
  const paths = new Set();
  let m;
  while ((m = re.exec(html))) paths.add(m[1].replace(/\/$/, ""));
  out[sec] = [...paths].sort();
}
console.log(JSON.stringify(out, null, 2));
