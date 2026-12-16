const res = await fetch(
  "https://www.immigration.govt.nz/formshelp/nzeta-change-request"
);
const html = await res.text();
const m = html.match(/id="f_RN927N3"[\s\S]*?<\/select>/);
if (!m) {
  console.error("select not found");
  process.exit(1);
}
const options = [...m[0].matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g)]
  .filter(([, v]) => v && v.trim() && v !== " ")
  .map(([, v, label]) => ({ value: v, label: label.trim() }));
const out =
  "window.INZ_CHANGE_NATIONALITY_OPTIONS = " + JSON.stringify(options, null, 2) + ";\n";
await import("fs").then((fs) =>
  fs.promises.writeFile(new URL("./inz-change-nationalities.js", import.meta.url), out)
);
console.log("wrote", options.length, "options");
