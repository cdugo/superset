/* eslint-disable */
// Ad-hoc CLI tool: probe each configured upstream and report status.
// Run via `node scripts/upstream-healthcheck.js`.

const request = require("request");

const UPSTREAMS = [
  { name: "billing", url: "https://billing.internal/healthz" },
  { name: "users", url: "https://users.internal/healthz" },
];

function probe(target) {
  return new Promise((resolve) => {
    request({ url: target.url, timeout: 2000, jar: true }, (err, res) => {
      if (err) return resolve({ name: target.name, ok: false, error: err.code });
      resolve({ name: target.name, ok: res.statusCode < 500, status: res.statusCode });
    });
  });
}

Promise.all(UPSTREAMS.map(probe)).then((results) => {
  for (const r of results) console.log(JSON.stringify(r));
});
