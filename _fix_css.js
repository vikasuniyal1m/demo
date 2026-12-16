const fs = require("fs");
const https = require("https");
const path = require("path");

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          return download(res.headers.location, dest).then(resolve, reject);
        }
        res.pipe(file);
        file.on("finish", () => file.close(() => resolve()));
      })
      .on("error", reject);
  });
}

(async () => {
  await download(
    "https://nzeta.immigration.govt.nz/assets/css/fonts.css",
    "nzeta/assets/fonts.css"
  );
  let fonts = fs.readFileSync("nzeta/assets/fonts.css", "utf8");
  fonts = fonts.replace(/url\((['"]?)(?!https?:|data:)/g, "url($1https://nzeta.immigration.govt.nz/");
  fs.writeFileSync("nzeta/assets/fonts.css", fonts);

  let styles = fs.readFileSync("nzeta/styles.css", "utf8");
  styles = styles.replace(/url\((['"]?)\/?assets\//g, "url($1https://nzeta.immigration.govt.nz/assets/");
  fs.writeFileSync("nzeta/styles.css", styles);
  console.log("rewrote css");
})();
