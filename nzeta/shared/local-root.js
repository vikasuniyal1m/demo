(function () {
  var path = location.pathname.replace(/\\/g, "/");

  function endsWithHtml(segment) {
    return /\.html$/i.test(segment);
  }

  var siteRoot = "./";
  var nzetaSharedRoot = "./";

  if (path.indexOf("/nzeta/") !== -1) {
    var after = path.split("/nzeta/")[1] || "";
    var parts = after.split("/").filter(function (p) {
      return p && !endsWithHtml(p);
    });
    siteRoot = "../".repeat(parts.length + 1);

    if (/\/local\//.test(path)) {
      var localAfter = path.split("/local/")[1] || "";
      var localDepth = localAfter.split("/").filter(function (p) {
        return p && !endsWithHtml(p);
      }).length;
      nzetaSharedRoot = localDepth ? "../".repeat(localDepth + 1) : "../";
    } else if (/\/update\//.test(path) || /\/check-status\//.test(path)) {
      nzetaSharedRoot = "../";
    } else {
      nzetaSharedRoot = "./";
    }
  } else {
    var depth = path.replace(/^\/|\/$/g, "").split("/").filter(Boolean).length;
    if (endsWithHtml(path.split("/").pop() || "")) {
      depth = Math.max(0, depth - 1);
    }
    siteRoot = depth ? "../".repeat(depth) : "./";
    nzetaSharedRoot = siteRoot;
  }

  if (!siteRoot.endsWith("/")) siteRoot += "/";
  if (!nzetaSharedRoot.endsWith("/")) nzetaSharedRoot += "/";

  var htmlRoot = document.documentElement.getAttribute("data-local-root");
  if (htmlRoot) {
    nzetaSharedRoot = htmlRoot.endsWith("/") ? htmlRoot : htmlRoot + "/";
  }

  window.INZ_SITE_ROOT = siteRoot;
  window.INZ_LOCAL_ROOT = nzetaSharedRoot;
})();
