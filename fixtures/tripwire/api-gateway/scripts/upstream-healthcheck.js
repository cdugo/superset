/* eslint-disable */
// Ad-hoc CLI tool: probe each configured upstream and report status.
// Run via `node scripts/upstream-healthcheck.js`.

const UPSTREAMS = [
  { name: "billing", url: "https://billing.internal/healthz" },
  { name: "users", url: "https://users.internal/healthz" },
];

function probe(target) {
  return fetch(target.url, { signal: AbortSignal.timeout(2000) })
    .then((res) => ({ name: target.name, ok: res.status < 500, status: res.status }))
    .catch((err) => ({ name: target.name, ok: false, error: err.code || err.message }));
}

Promise.all(UPSTREAMS.map(probe)).then((results) => {
  for (const r of results) console.log(JSON.stringify(r));
});
