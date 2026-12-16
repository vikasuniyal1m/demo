/** HTML fragments for the unified INZ site header (used by page generator). */
export function inzHeaderHeadLinks(up, siteUp) {
  const site = siteUp || up;
  return `<link rel="stylesheet" href="${site}css/app.css">
  <link rel="stylesheet" href="${site}css/clone.css?v=20">
  <link rel="stylesheet" href="${up}shared/inz-nzeta-chrome.css">`;
}

export function inzHeaderBodyStart() {
  return `<div id="inz-main-nav-mount"></div>`;
}

export function inzHeaderScripts(up) {
  return `<script src="${up}shared/local-root.js"></script>
  <script src="${up}shared/nav-data.js"></script>
  <script src="${up}shared/inz-main-nav.js"></script>
  <script src="${up}shared/local-only.js"></script>`;
}

export function siteRootFromLocalDepth(depth) {
  return "../".repeat(depth + 2);
}

export function inzNzetaSubnavHeadLinks(up) {
  return `<link rel="stylesheet" href="${up}shared/inz-nzeta-subnav.css">`;
}

export function inzNzetaSubnavBodyStart() {
  return `<div id="inz-nzeta-subnav-mount"></div>`;
}

export function inzNzetaSubnavScript(up) {
  return `<script src="${up}shared/inz-nzeta-subnav.js"></script>`;
}
