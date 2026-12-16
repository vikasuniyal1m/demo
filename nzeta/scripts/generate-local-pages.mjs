import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  inzHeaderHeadLinks,
  inzHeaderBodyStart,
  inzHeaderScripts,
  siteRootFromLocalDepth,
} from "./inz-header-html.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const localRoot = path.join(root, "local");

const NAV = {
  visit: {
    primary: "Visit",
    alt: "Toro",
    intro:
      "Learn what you need to do to visit New Zealand. Find out whether you need a visa or a New Zealand Electronic Travel Authority (NZeTA), and what you must do before travelling here, and on arrival.",
    links: [
      {
        slug: "visit/what-you-need-to-visit-new-zealand",
        title: "What you need to visit New Zealand",
        desc: "Check if you need a visa or a New Zealand Electronic Travel Authority (NZeTA) to visit New Zealand. Find out what the rules are for Australian citizens and permanent residents.",
      },
      {
        slug: "visit/checking-or-changing-the-conditions-of-your-visitor-visa-or-nzeta",
        title: "Checking or changing the conditions of your visitor visa or NZeTA",
        desc: "Find out how to check the conditions of your visitor visa and if you can work remotely on a visitor visa.",
      },
      {
        slug: "visit/visiting-on-business",
        title: "Visiting on business",
        desc: "Learn about coming to New Zealand on business or applying for an Asia-Pacific Economic Cooperation (APEC) Business Travel Card.",
      },
      {
        slug: "visit/transiting-through-new-zealand",
        title: "Transiting through New Zealand",
        desc: "Find out if you need a transit visa or a New Zealand Electronic Travel Authority (NZeTA) if you are transiting through Auckland International Airport.",
      },
      {
        slug: "visit/crew-travelling-to-new-zealand",
        title: "Crew travelling to New Zealand",
        desc: "Learn about visa requirements for crew of passenger airlines, cruise ships, cargo ships, fishing vessels, and private yachts and planes.",
      },
    ],
  },
  study: {
    primary: "Study",
    alt: "Ako",
    intro: "Information about studying in New Zealand, student visas, and support for education providers.",
    links: [
      { slug: "study/study-visas", title: "Study visas", desc: "How to apply for a visa to study in New Zealand." },
      { slug: "study/once-you-have-a-student-visa", title: "Once you have a student visa", desc: "What to do after your student visa is approved." },
      { slug: "study/after-you-finish-your-study", title: "After you finish your study", desc: "Options when your course ends." },
      { slug: "study/for-education-providers", title: "For education providers", desc: "Resources for schools and tertiary providers." },
    ],
  },
  work: {
    primary: "Work",
    alt: "Mahi",
    intro: "Work visas, employer information, and worker rights in New Zealand.",
    links: [
      { slug: "work/requirements-for-work-visas", title: "Requirements for work visas", desc: "What you need before applying for a work visa." },
      { slug: "work/visas-for-working-in-new-zealand", title: "Visas for working in New Zealand", desc: "Types of visas if you want to work here." },
      { slug: "work/working-holiday-visas", title: "Working holiday visas", desc: "Working holiday schemes for eligible countries." },
      { slug: "work/for-employers", title: "For employers", desc: "Hiring migrants and employer accreditation." },
      { slug: "work/finding-work-in-new-zealand", title: "Finding work in New Zealand", desc: "Tips and resources for job seekers." },
    ],
  },
  live: {
    primary: "Live",
    alt: "Ora",
    intro: "Residence, settling in New Zealand, citizenship, and refugee information.",
    links: [
      { slug: "live/resident-visas-to-live-in-new-zealand", title: "Resident visas to live in New Zealand", desc: "Pathways to residence." },
      { slug: "live/moving-to-new-zealand", title: "Moving to New Zealand", desc: "Planning your move." },
      { slug: "live/setting-up-your-life-in-new-zealand", title: "Setting up your life in New Zealand", desc: "Housing, healthcare, and everyday life." },
      { slug: "live/where-to-apply-for-new-zealand-citizenship-and-a-passport", title: "Where to apply for New Zealand citizenship and a passport", desc: "Where to apply for New Zealand citizenship and a passport." },
    ],
  },
  "about-us": {
    primary: "About us",
    alt: "",
    intro: "Who we are, our policies, news, and how to use this website.",
    links: [
      { slug: "about-us/how-we-work", title: "How we work", desc: "Our role and organisation." },
      { slug: "about-us/news-centre", title: "News centre", desc: "Media releases and updates." },
      { slug: "about-us/about-this-site/accessibility", title: "Accessibility", desc: "Accessibility statement for this website." },
      { slug: "about-us/about-this-site/privacy-statement", title: "Privacy statement", desc: "How we handle personal information." },
    ],
  },
};

const EXTRA = [
  { slug: "process-to-apply", title: "Process to apply", heading: "Process to apply" },
  { slug: "login", title: "Login", heading: "Login (local preview)" },
  { slug: "search", title: "Search", heading: "Search (local preview)" },
  { slug: "contact", title: "Contact us", heading: "Contact us" },
  { slug: "contact-us", title: "Contact us", heading: "Contact us" },
  { slug: "cookie-preferences", title: "Cookie preferences", heading: "Cookie preferences" },
  { slug: "formshelp/site-information/privacy", title: "Privacy", heading: "INZ privacy statement" },
  { slug: "formshelp/site-information/accessibility", title: "Accessibility", heading: "Accessibility" },
  { slug: "formshelp/site-information/copyright", title: "Copyright", heading: "Copyright" },
  { slug: "about-us/about-this-site/using-our-website-and-online-tools/immigration-online-terms-of-use", title: "Terms of use", heading: "Terms of use" },
  { slug: "about-us/about-this-site/copyright", title: "Copyright", heading: "Copyright" },
];

function depthFromLocal(slug) {
  if (!slug) return 1;
  return slug.split("/").filter(Boolean).length + 1;
}

function pageHtml(slug, title, heading, depth) {
  const up = depth === 0 ? "./" : "../".repeat(depth);
  const siteUp = siteRootFromLocalDepth(depth);
  return `<!DOCTYPE html>
<html lang="en-NZ" data-local-root="${up}" data-site-root="${siteUp}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Immigration New Zealand</title>
  ${inzHeaderHeadLinks(up, siteUp)}
  <link rel="stylesheet" href="${up}shared/local-dummy.css">
</head>
<body class="local-dummy-page">
  ${inzHeaderBodyStart()}
  <main id="main" class="local-dummy-main">
    <div class="local-dummy-main__inner">
      <p class="local-dummy-badge">Local preview — not the live Immigration NZ website</p>
      <h1>${heading}</h1>
      <p class="paragraph">This is a placeholder page for offline navigation. Content mirrors the site structure only.</p>
      <p><a class="link__internal" href="${siteUp}nzeta/"><span class="link__title">Back to NZeTA tools</span></a></p>
    </div>
  </main>
  ${inzHeaderScripts(up)}
</body>
</html>`;
}

function writePage(slug, title, heading) {
  const dir = path.join(localRoot, slug);
  fs.mkdirSync(dir, { recursive: true });
  const depth = depthFromLocal(slug);
  fs.writeFileSync(path.join(dir, "index.html"), pageHtml(slug, title, heading, depth), "utf8");
}

fs.mkdirSync(localRoot, { recursive: true });
writePage("", "Visas", "Immigration New Zealand");

for (const [key, sec] of Object.entries(NAV)) {
  writePage(key, sec.primary, `${sec.primary} ${sec.alt}`.trim());
  for (const link of sec.links) {
    writePage(link.slug, link.title, link.title);
  }
}
for (const ex of EXTRA) {
  writePage(ex.slug, ex.title, ex.heading);
}

fs.writeFileSync(
  path.join(root, "shared", "nav-data.js"),
  `window.INZ_NAV_DATA = ${JSON.stringify(NAV, null, 2)};\n`,
  "utf8"
);

console.log("Generated local pages under", localRoot);
