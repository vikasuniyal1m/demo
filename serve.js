const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.argv[2] || process.env.PORT || 5500);
const dataDir = path.join(root, "nzeta", "data");
const recordsFile = path.join(dataDir, "records.json");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(recordsFile)) {
    fs.writeFileSync(recordsFile, "[]", "utf8");
  }
}

function readRecords() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(recordsFile, "utf8");
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function writeRecords(list) {
  ensureDataFile();
  fs.writeFileSync(recordsFile, JSON.stringify(list, null, 2), "utf8");
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : null);
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

ensureDataFile();

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const method = (req.method || "GET").toUpperCase();

  // Persistent NZeTA demo records API (saved on disk)
  if (urlPath === "/api/nzeta-records") {
    try {
      if (method === "GET") {
        return sendJson(res, 200, { records: readRecords() });
      }
      if (method === "PUT" || method === "POST") {
        const body = await readBody(req);
        const list = body && Array.isArray(body.records) ? body.records : null;
        if (!list) return sendJson(res, 400, { error: "Expected { records: [] }" });
        writeRecords(list);
        return sendJson(res, 200, { ok: true, count: list.length, records: list });
      }
      res.writeHead(405);
      return res.end("Method not allowed");
    } catch (e) {
      return sendJson(res, 500, { error: String(e.message || e) });
    }
  }

  const legacyRedirects = {
    "/news-centre/special-direction": "/about-us/immigration-policy-and-law/special-directions/",
    "/news-centre/overstaying-a-visa-expiry": "/about-us/research-and-statistics/immigration-statistics/overstaying-a-visa-expiry/",
    "/work/for-employers/helping-employees-to-settle-in-new-zealand/prepare-for-when-your-workers-from-overseas-arrive": "/work/for-employers/helping-overseas-workers-to-settle-in-new-zealand/preparing-for-when-workers-from-overseas-arrive/",
    "/how-we-define-a-specific-purpose-or-event": "/visas/specific-purpose-or-event-work-visa/",
    "/nzetatoolkit": "/about-us/information-for-industry-embassies-and-consulates/information-for-the-tourism-industry/nzeta-toolkit/",
    "/formshelp/site-information/privacy": "/about-us/about-this-site/privacy-statement/",
    "/formshelp/site-information/privacy/slider": "/about-us/about-this-site/privacy-statement/",
    "/page-not-found": "/",
    "/mi": "/realme/mi/",
    "/realme/rapua": "/realme/search/",
    "/realme/privacy/identity-verification-service-privacy-statement-old": "/realme/privacy/identity-verification-service-privacy-statement/",
  };
  const legacyTarget = legacyRedirects[urlPath.replace(/\/$/, "")];
  if (legacyTarget) {
    const queryIndex = (req.url || "").indexOf("?");
    const query = queryIndex >= 0 ? req.url.slice(queryIndex) : "";
    res.writeHead(302, { Location: legacyTarget + query });
    return res.end();
  }

  // Fix doubled section paths from bad relative/CLONE_PREFIX links
  // e.g. /visit/visit/foo/ -> /visit/foo/
  const deduped = urlPath.replace(
    /^\/(visit|study|work|live|visas|process-to-apply|about-us)\/\1\//i,
    "/$1/"
  );
  if (deduped !== urlPath) {
    res.writeHead(302, { Location: deduped });
    return res.end();
  }

  let filePath = urlPath;
  // Directory without trailing slash -> redirect to slash (keeps relative links correct)
  const bareDir = path.join(root, filePath.replace(/^\//, ""));
  if (
    !path.extname(filePath) &&
    !filePath.endsWith("/") &&
    fs.existsSync(bareDir) &&
    fs.statSync(bareDir).isDirectory()
  ) {
    res.writeHead(302, { Location: filePath + "/" });
    return res.end();
  }

  if (filePath.endsWith("/")) filePath += "index.html";
  const file = path.join(root, filePath.replace(/^\//, ""));
  if (!file.startsWith(root)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      const isRealMeRoute =
        urlPath === "/@@realme-launch" || urlPath.startsWith("/@@realme-launch/");
      const isOperationalManualRoute =
        urlPath === "/opsmanual" ||
        urlPath.startsWith("/opsmanual/") ||
        urlPath === "/opsmanual-archive" ||
        urlPath.startsWith("/opsmanual-archive/");
      const isUncachedRealMeMaoriPage = urlPath.startsWith("/realme/mi/");
      if (
        urlPath.startsWith("/formshelp/") ||
        isRealMeRoute ||
        isOperationalManualRoute ||
        isUncachedRealMeMaoriPage
      ) {
        const destination = isUncachedRealMeMaoriPage
          ? "https://www.realme.govt.nz" + urlPath.slice("/realme".length)
          : "https://www.immigration.govt.nz" + (req.url || urlPath);
        const queryIndex = (req.url || "").indexOf("?");
        const query = queryIndex >= 0 ? req.url.slice(queryIndex) : "";
        res.writeHead(302, {
          Location: destination + (isUncachedRealMeMaoriPage ? query : ""),
        });
        return res.end();
      }
      res.writeHead(404);
      return res.end("Not found: " + urlPath);
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log("Serving " + root + " at http://127.0.0.1:" + port + "/");
  console.log("NZeTA records file: " + recordsFile);
});
