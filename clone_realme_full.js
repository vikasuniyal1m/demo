const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const OUT = path.join(ROOT, "realme");
const SITEMAP = "https://www.realme.govt.nz/sitemap.xml";
const EXTRA_PAGES = [
  "https://www.realme.govt.nz/search/",
  "https://www.realme.govt.nz/mi/",
];

function localUrl(source) {
  const url = new URL(source, "https://www.realme.govt.nz/");

  if (url.hostname === "account.home.realme.govt.nz" ||
      url.hostname === "login.realme.govt.nz") {
    return "/realme/login/";
  }

  if (url.hostname === "developers.realme.govt.nz") {
    return "/realme/developers/";
  }

  if (url.hostname !== "www.realme.govt.nz" &&
      url.hostname !== "realme.govt.nz") {
    return source;
  }

  let pathname = url.pathname;
  if (pathname === "/realme" || pathname.startsWith("/realme/")) {
    return pathname + url.search + url.hash;
  } else if (pathname === "/" || pathname === "/en-nz/" || pathname === "/en-nz") {
    pathname = "/realme/";
  } else if (pathname === "/mi/" || pathname === "/mi") {
    pathname = "/realme/mi/";
  } else if (pathname === "/search/" || pathname === "/search") {
    pathname = "/realme/search/";
  } else if (pathname === "/en-nz/about-us-new/" ||
             pathname === "/en-nz/about-us-new") {
    pathname = "/realme/about-us/";
  } else if (pathname.startsWith("/en-nz/")) {
    pathname = "/realme/" + pathname.slice("/en-nz/".length);
  } else {
    // Unknown same-origin route remains inside the local RealMe namespace.
    pathname = "/realme" + (pathname.startsWith("/") ? pathname : "/" + pathname);
  }

  return pathname + url.search + url.hash;
}

function outputPath(source) {
  const pathname = new URL(localUrl(source), "http://clone.local").pathname;
  let relative = pathname.replace(/^\/realme\/?/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  return path.join(OUT, relative);
}

function rewriteDocument(html, source) {
  // Local pages should not inherit security headers or preload hints intended
  // for the live origin.
  html = html
    .replace(/<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]*>/gi, "")
    .replace(/<link[^>]+rel=["']preload["'][^>]*>/gi, "");

  // Keep the exact official stylesheet and behavior, but load our local copies.
  html = html.replace(
    /https:\/\/d2ev5dg63zosux\.cloudfront\.net\/static\/[^"'?\s]+\/assets\/screen\.css/gi,
    "/realme/screen.css",
  );
  html = html.replace(
    /https:\/\/d2ev5dg63zosux\.cloudfront\.net\/static\/[^"'?\s]+\/assets\/icons\/icons-fallback\.css/gi,
    "/realme/icons-fallback.css",
  );
  html = html.replace(
    /https:\/\/d2ev5dg63zosux\.cloudfront\.net\/static\/[^"'?\s]+\/assets\/js\/site\.bundle\.js/gi,
    "/realme/site.bundle.js",
  );

  // Rewrite navigational URLs to local routes. Asset URLs remain on the CDN.
  html = html.replace(
    /\b(href|action)=(["'])([^"']*)\2/gi,
    (match, attribute, quote, value) => {
      if (!value || /^(#|mailto:|tel:|javascript:|data:)/i.test(value)) {
        return match;
      }
      try {
        const absolute = new URL(value, source).href;
        const rewritten = localUrl(absolute);
        return `${attribute}=${quote}${rewritten}${quote}`;
      } catch {
        return match;
      }
    },
  );

  // Relative image/media URLs need to resolve against the original page.
  html = html.replace(
    /\b(src|poster)=(["'])([^"']*)\2/gi,
    (match, attribute, quote, value) => {
      if (!value || /^(data:|blob:|https?:|\/\/)/i.test(value)) return match;
      try {
        return `${attribute}=${quote}${new URL(value, source).href}${quote}`;
      } catch {
        return match;
      }
    },
  );

  // Keep a local safety layer after the official bundle. It prevents any
  // dynamically created RealMe/account links from escaping the clone.
  html = html.replace(
    /<\/body>/i,
    '<script src="/realme/realme-site.js"></script>\n</body>',
  );

  return html;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 RealMe local clone" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

async function mapLimit(items, limit, worker) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      await worker(items[index], index);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const sitemap = await fetchText(SITEMAP);
  const pages = [
    ...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((match) => match[1].replace(/&amp;/g, "&"));

  for (const extra of EXTRA_PAGES) {
    if (!pages.includes(extra)) pages.push(extra);
  }

  console.log(`Cloning ${pages.length} RealMe pages`);
  const failures = [];

  await mapLimit(pages, 5, async (url) => {
    try {
      const html = await fetchText(url);
      const destination = outputPath(url);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, rewriteDocument(html, url));

      // Keep the old local /about-us-new/ route as an alias.
      if (url.includes("/about-us-new/")) {
        const alias = path.join(OUT, "about-us-new", "index.html");
        fs.mkdirSync(path.dirname(alias), { recursive: true });
        fs.writeFileSync(alias, rewriteDocument(html, url));
      }

      console.log("OK", localUrl(url));
    } catch (error) {
      failures.push({ url, error: error.message });
      console.error("FAIL", url, error.message);
    }
  });

  console.log(`Done: ${pages.length - failures.length}/${pages.length}`);
  if (failures.length) {
    fs.writeFileSync(
      path.join(ROOT, "realme-clone-failures.json"),
      JSON.stringify(failures, null, 2),
    );
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
