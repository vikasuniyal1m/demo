/**
 * Crawl Immigration NZ login decision tree and save as JSON
 */
const https = require("https");
const fs = require("fs");
const path = require("path");

function post(id) {
  return new Promise((resolve, reject) => {
    const data = "stepanswerid=" + id;
    const req = https.request(
      {
        hostname: "www.immigration.govt.nz",
        path: "/home/getNextStepDataForAnswer/",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": Buffer.byteLength(data),
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json",
        },
      },
      (r) => {
        let b = "";
        r.on("data", (c) => (b += c));
        r.on("end", () => {
          try {
            resolve(JSON.parse(b));
          } catch (e) {
            reject(new Error("Bad JSON for " + id + ": " + b.slice(0, 200)));
          }
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(30000, () => {
      req.destroy(new Error("timeout " + id));
    });
    req.write(data);
    req.end();
  });
}

function parseStep(payload) {
  if (!payload || !payload.data) return null;
  const step = typeof payload.data === "string" ? JSON.parse(payload.data) : payload.data;
  return step;
}

(async () => {
  const first = {
    ID: 388,
    Type: "Question",
    Title: "What would you like to do?",
    HideTitle: 0,
    FirstStepID: 388,
    NextStepAction: "/home/getNextStepDataForAnswer/",
    Answers: [
      {
        ID: 378,
        Title: "Start, edit or check the status of an application",
        ResultingStepID: 389,
      },
      {
        ID: 381,
        Title: "Verify the details of current New Zealand visa holders",
        ResultingStepID: 391,
      },
    ],
    RestartButtonAction: "/#log-into-our-online-systems",
    RestartButtonText: "Start again?",
  };

  const steps = { 388: first };
  const queue = [378, 381];
  const seenAnswers = new Set();

  while (queue.length) {
    const answerId = queue.shift();
    if (seenAnswers.has(answerId)) continue;
    seenAnswers.add(answerId);
    console.log("fetch answer", answerId);
    try {
      const payload = await post(answerId);
      const step = parseStep(payload);
      if (!step) {
        console.log("no step for", answerId, payload);
        continue;
      }
      steps[step.ID] = step;
      console.log("  -> step", step.ID, step.Type, step.Title || step.CTAResultLinkTitle || "");
      if (step.Answers && step.Answers.length) {
        for (const a of step.Answers) {
          if (!seenAnswers.has(a.ID)) queue.push(a.ID);
        }
      }
    } catch (e) {
      console.error("fail", answerId, e.message);
    }
  }

  const out = path.join(__dirname, "js", "login-tree.json");
  fs.writeFileSync(out, JSON.stringify({ firstStepId: 388, steps }, null, 2));
  console.log("Wrote", out, "steps:", Object.keys(steps).length);
})();
