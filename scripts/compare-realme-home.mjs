import fs from "fs";

function section(html, name) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "";
  const clean = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
  const nav = [...html.matchAll(/main-nav-desktop__list--primary[\s\S]*?<\/ul>/)].slice(0, 1);
  const links = nav.length
    ? [...nav[0][0].matchAll(/href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((x) => ({
        href: x[1],
        text: clean(x[2]),
      }))
    : [];
  const cards = [...html.matchAll(/class="[^"]*tile[^"]*"|class="[^"]*card[^"]*"/gi)].length;
  const imgs = [...html.matchAll(/<img[^>]+src="([^"]+)"/gi)].map((m) => m[1]).slice(0, 15);
  console.log("---", name);
  console.log("title:", clean(title));
  console.log("h1:", clean(h1));
  console.log("nav:", JSON.stringify(links, null, 2));
  console.log("tile/card classes:", cards);
  console.log("first imgs:", imgs);
  console.log("len:", html.length);
}

const live = fs.readFileSync("E:/Downloads/imi/realme/_live-home.html", "utf8");
const local = fs.readFileSync("E:/Downloads/imi/realme/index.html", "utf8");
section(live, "LIVE");
section(local, "LOCAL");
