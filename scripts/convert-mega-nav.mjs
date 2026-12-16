/**
 * Convert legacy .mega-panel markup to live .mega-nav__holder structure
 * so app.css mega-nav styles apply (dark panel, Close, pattern, etc.).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKIP = new Set(["nzeta", "realme", "node_modules", "scripts", ".git"]);

const CLOSE_SVG =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 0C12.4153 0 16 3.58467 16 8C16 12.4153 12.4153 16 8 16C3.58467 16 0 12.4153 0 8C0 3.58467 3.58467 0 8 0ZM8 0.666667C12.0473 0.666667 15.3333 3.95267 15.3333 8C15.3333 12.0473 12.0473 15.3333 8 15.3333C3.95267 15.3333 0.666667 12.0473 0.666667 8C0.666667 3.95267 3.95267 0.666667 8 0.666667ZM8 7.52867L11.5287 4L12 4.47133L8.47133 8L12 11.5287L11.5287 12L8 8.47133L4.47133 12L4 11.5287L7.52867 8L4 4.47133L4.47133 4L8 7.52867Z"></path></svg>';

const ARROW_SVG =
  '<svg aria-hidden="true" focusable="false" viewBox="0 0 23 17" xmlns="http://www.w3.org/2000/svg"><path d="m14.635 16.255 7.944-7.15a.812.812 0 0 0 .278-.605.813.813 0 0 0-.278-.605L14.635.748A.99.99 0 0 0 13.97.5c-.245 0-.49.085-.676.252a.793.793 0 0 0-.005 1.206l6.322 5.685H.952C.427 7.643 0 8.027 0 8.5s.427.857.952.857h18.66l-6.324 5.686a.793.793 0 0 0 .007 1.204c.188.169.434.253.677.253.242 0 .48-.082.663-.245Z"></path></svg>';

function collectHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) collectHtml(full, out);
    else if (ent.name === "index.html") out.push(full);
  }
  return out;
}

function convertMegaPanels(html) {
  let menuId = 0;
  return html.replace(
    /<div class="mega-panel"[^>]*>\s*<div class="mega-panel__inner container">([\s\S]*?)<\/div>\s*<\/div>/g,
    (_, inner) => {
      menuId += 1;
      const id = `menu-${menuId}`;

      const titleMatch = inner.match(
        /<a class="mega-panel__title" href="([^"]*)">([\s\S]*?)<\/a>/
      );
      const summaryMatch = inner.match(
        /<p class="mega-panel__summary">([\s\S]*?)<\/p>/
      );
      const listMatch = inner.match(
        /<ul class="mega-panel__list">([\s\S]*?)<\/ul>/
      );

      const href = titleMatch ? titleMatch[1] : "#";
      const titleInner = titleMatch ? titleMatch[2] : "";
      const primary =
        (titleInner.match(
          /navigation--primary">([^<]*)/
        ) || [])[1] || "";
      const alt =
        (titleInner.match(/navigation--alt">([^<]*)/) || [])[1] || "";
      const summary = summaryMatch ? summaryMatch[1] : "";

      let links = "";
      if (listMatch) {
        const liRe =
          /<li>\s*<a href="([^"]*)">([\s\S]*?)<\/a>(?:\s*<p>[\s\S]*?<\/p>)?\s*<\/li>/g;
        let m;
        while ((m = liRe.exec(listMatch[1]))) {
          links +=
            `<li class="mega-nav__item"><a class="navigation navigation--child-link" href="${m[1]}">${m[2].trim()}</a></li>`;
        }
      }

      const altSpan = alt
        ? `<span class="navigation navigation--alt">${alt}</span>`
        : `<span class="navigation navigation--alt"></span>`;

      return `<div id="${id}" class="mega-nav__holder bg--darkest-blue" hidden>
            <div class="mega-nav container">
              <div class="mega-nav__actions">
                <button type="button" class="mega-nav__close" aria-controls="${id}">
                  <span class="mega-nav__close-icon" aria-hidden="true">${CLOSE_SVG}</span>
                  <span class="mega-nav__close-text">Close</span>
                </button>
              </div>
              <div class="mega-nav__content">
                <div class="mega-nav__page-info">
                  <a href="${href}" class="navigation__page-title">
                    <span class="navigation navigation--primary">${primary}</span>
                    ${altSpan}
                    <span class="navigation__arrow" role="presentation">${ARROW_SVG}</span>
                  </a>
                  <p class="paragraph">${summary}</p>
                </div>
                <nav class="mega-nav__items" aria-label="${primary} links">
                  <ul class="mega-nav__links">${links}</ul>
                </nav>
              </div>
            </div>
            <span class="mega-nav__pattern" aria-hidden="true"></span>
          </div>`;
    }
  );
}

function ensureOverlay(html) {
  if (html.includes("overlay--mega-nav")) return html;
  if (html.includes("</header>")) {
    return html.replace(
      "</header>",
      `</header>\n\n  <div class="overlay overlay--mega-nav" id="mega-nav-overlay" hidden></div>`
    );
  }
  return html;
}

function bumpCloneCss(html) {
  return html.replace(
    /css\/clone\.css(?:\?v=\d+)?/g,
    "css/clone.css?v=21"
  );
}

function bumpSiteJs(html) {
  return html.replace(/js\/site\.js(?:\?v=\d+)?/g, "js/site.js?v=6");
}

let updated = 0;
for (const file of collectHtml(root)) {
  let html = fs.readFileSync(file, "utf8");
  if (!html.includes("mega-panel")) {
    // already converted — still ensure overlay + cache bump
    if (html.includes("mega-nav__holder")) {
      const next = bumpSiteJs(bumpCloneCss(ensureOverlay(html)));
      if (next !== html) {
        fs.writeFileSync(file, next);
        updated++;
      }
    }
    continue;
  }
  html = convertMegaPanels(html);
  html = ensureOverlay(html);
  html = bumpCloneCss(html);
  html = bumpSiteJs(html);
  fs.writeFileSync(file, html);
  updated++;
  console.log("converted", path.relative(root, file));
}
console.log(`Done. Updated ${updated} pages.`);
