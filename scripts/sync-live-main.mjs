/**
 * Sync <main> content from live immigration.govt.nz into local clone pages.
 * Keeps local header/footer/chrome; rewrites live absolute URLs to local paths.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import https from "https";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIVE = "https://www.immigration.govt.nz";

/** Local slug -> live path when they differ (e.g. clone /contact-us/ vs live /contact/). */
const LIVE_ALIASES = {
  "contact-us": "contact",
};

const PAGES = [
  "visit",
  "visit/what-you-need-to-visit-new-zealand",
  "visit/what-you-need-to-visit-new-zealand/before-you-travel-to-new-zealand",
  "visit/what-you-need-to-visit-new-zealand/visa-tool-test",
  "visit/what-you-need-to-visit-new-zealand/travellers-who-do-not-need-an-nzeta",
  "visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories",
  "visit/what-you-need-to-visit-new-zealand/chinese-and-pacific-island-visitors-travelling-from-australia",
  "visit/what-you-need-to-visit-new-zealand/nzeta-application-guide-for-citizens-of-china",
  "visit/what-you-need-to-visit-new-zealand/visiting-from-the-pacific",
  "visit/what-you-need-to-visit-new-zealand/australian-citizens-and-permanent-residents-travelling-to-new-zealand",
  "visit/what-you-need-to-visit-new-zealand/arriving-in-new-zealand",
  "visit/what-you-need-to-visit-new-zealand/what-might-stop-you-from-being-allowed-to-enter-new-zealand",
  "visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta",
  "visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta/check-or-change-your-visitor-visa-conditions",
  "visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta/working-remotely-in-new-zealand-on-a-visitor-visa",
  "visit/visiting-on-business",
  "visit/visiting-on-business/visiting-new-zealand-on-business",
  "visit/visiting-on-business/visa-guidance-for-performers-and-support-staff",
  "visit/visiting-on-business/visitor-visas-for-performers-and-staff-of-festivals-and-entertainment-acts",
  "visit/transiting-through-new-zealand",
  "visit/transiting-through-new-zealand/transiting-through-new-zealand-to-another-country",
  "visit/transiting-through-new-zealand/transit-visa-waiver-countries-and-territories",
  "visit/crew-travelling-to-new-zealand",
  "visit/crew-travelling-to-new-zealand/crew-of-planes-cruise-ships-and-cargo-ships",
  "visit/crew-travelling-to-new-zealand/crew-of-fishing-vessels-private-yachts-and-planes",
  "study",
  "study/study-visas",
  "study/once-you-have-a-student-visa",
  "study/after-you-finish-your-study",
  "study/for-education-providers",
  "work",
  "work/requirements-for-work-visas",
  "work/visas-for-working-in-new-zealand",
  "work/working-holiday-visas",
  "work/for-employers",
  "work/finding-work-in-new-zealand",
  "work/worker-rights",
  "work/visas-for-investing-and-doing-business-in-new-zealand",
  "work/protecting-yourself-from-immigration-scams",
  "live",
  "live/resident-visas-to-live-in-new-zealand",
  "live/moving-to-new-zealand",
  "live/setting-up-your-life-in-new-zealand",
  "live/where-to-apply-for-new-zealand-citizenship-and-a-passport",
  "live/refugees-and-asylum-seeker-information",
  "live/staying-safe-and-knowing-your-rights",
  "about-us",
  "about-us/how-we-work",
  "about-us/news-centre",
  "process-to-apply",
  "process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/visitor-visa-application-guide-for-citizens-of-china",
];

function fetchText(url) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (compatible; INZ-clone-sync/1.0)",
            Accept: "text/html",
          },
        },
        (res) => {
          if (
            res.statusCode >= 300 &&
            res.statusCode < 400 &&
            res.headers.location
          ) {
            const next = new URL(res.headers.location, url).href;
            res.resume();
            return resolve(fetchText(next));
          }
          if (res.statusCode !== 200) {
            res.resume();
            return reject(new Error(`${url} -> ${res.statusCode}`));
          }
          const chunks = [];
          res.on("data", (c) => chunks.push(c));
          res.on("end", () =>
            resolve(Buffer.concat(chunks).toString("utf8"))
          );
        }
      )
      .on("error", reject);
  });
}

function extractMain(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!m) return null;
  return m[1];
}

function depthOf(slug) {
  return slug.split("/").filter(Boolean).length;
}

function prefixOf(slug) {
  const d = depthOf(slug);
  return d ? "../".repeat(d) : "";
}

function rewriteUrls(html, slug) {
  // Keep root-absolute paths (/visit/...) so links work from any depth.
  html = html.replace(
    /https?:\/\/(?:www\.)?immigration\.govt\.nz(\/[^"'>\s]*)/gi,
    "$1"
  );
  html = html.replace(
    /https?:\/\/nzeta\.immigration\.govt\.nz\/?/gi,
    "/nzeta/"
  );
  html = html.replace(/\s+data-cursor-ref="[^"]*"/g, "");
  return html;
}

function ensureDir(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
}

function localPath(slug) {
  return path.join(root, ...slug.split("/"), "index.html");
}

function replaceMain(pageHtml, newMainInner) {
  if (!/<main\b/i.test(pageHtml)) {
    throw new Error("no <main> in local page");
  }
  return pageHtml.replace(
    /<main\b[^>]*>[\s\S]*?<\/main>/i,
    `<main id="main" class="main">\n${newMainInner}\n  </main>`
  );
}

function bumpAssets(html) {
  return html
    .replace(/css\/clone\.css(?:\?v=\d+)?/g, "css/clone.css?v=23")
    .replace(/js\/site\.js(?:\?v=\d+)?/g, "js/site.js?v=7");
}

function retargetShell(shellHtml, fromSlug, toSlug) {
  const fromP = prefixOf(fromSlug);
  const toP = prefixOf(toSlug);
  if (fromP === toP) return shellHtml;
  const esc = fromP.replace(/\./g, "\\.");
  return shellHtml
    .replace(new RegExp(`((?:href|src|action)=["'])${esc}`, "g"), `$1${toP}`)
    .replace(new RegExp(`(url\\(["']?)${esc}`, "g"), `$1${toP}`);
}

function pickTemplateSlug(toSlug) {
  const candidates = [
    "visit/what-you-need-to-visit-new-zealand",
    "visit",
    "process-to-apply",
    "visas/visitor-visa",
  ];
  for (const c of candidates) {
    if (fs.existsSync(localPath(c))) return c;
  }
  throw new Error("no template shell found");
}

async function syncOne(slug) {
  const liveSlug = LIVE_ALIASES[slug] || slug;
  const url = `${LIVE}/${liveSlug}/`;
  const liveHtml = await fetchText(url);
  let main = extractMain(liveHtml);
  if (!main) throw new Error("no main on live");
  main = rewriteUrls(main, slug);

  // Prefer local /contact-us/ for contact links inside synced content
  main = main.replace(/(href=["'])\/contact\//gi, "$1/contact-us/");

  const file = localPath(slug);
  if (!fs.existsSync(file)) {
    const templateSlug = pickTemplateSlug(slug);
    const template = fs.readFileSync(localPath(templateSlug), "utf8");
    ensureDir(file);
    const title =
      (liveHtml.match(/<title>([^<]*)<\/title>/i) || [])[1] || slug;
    let shell = template.replace(
      /<title>[^<]*<\/title>/i,
      `<title>${title}</title>`
    );
    shell = retargetShell(shell, templateSlug, slug);
    const prefix = prefixOf(slug);
    shell = shell.replace(
      /window\.CLONE_PREFIX\s*=\s*["'][^"']*["']/g,
      `window.CLONE_PREFIX = "${prefix}"`
    );
    fs.writeFileSync(file, shell);
  }

  let page = fs.readFileSync(file, "utf8");
  page = replaceMain(page, main.trim());
  page = bumpAssets(page);

  fs.writeFileSync(file, page);
  return true;
}

async function main() {
  let only = process.argv.slice(2);
  if (only.length === 1 && only[0].startsWith("@")) {
    const listFile = path.resolve(only[0].slice(1));
    only = fs
      .readFileSync(listFile, "utf8")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#"));
  }
  const list = only.length ? only : PAGES;
  const results = [];
  for (const slug of list) {
    try {
      await syncOne(slug);
      results.push({ slug, ok: true });
      console.log("OK", slug);
    } catch (e) {
      results.push({ slug, ok: false, err: String(e.message || e) });
      console.error("FAIL", slug, e.message || e);
    }
    // gentle pacing for live site
    await new Promise((r) => setTimeout(r, 400));
  }
  const ok = results.filter((r) => r.ok).length;
  console.log(`\nSynced ${ok}/${results.length} pages.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
