// Coverage + sourcing audit. Run: node scripts/audit.mjs
// Reads the SHIPPED index.html, not a side file - so it audits exactly what is hosted.
// Exits non-zero if the page is not safe to ship.

import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const m = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
if (!m) { console.error("no data block found in index.html"); process.exit(1); }
const DATA = JSON.parse(m[1]);
const { mechanisms: MECHANISMS, brief: BRIEF_COVERAGE, workloads: WORKLOADS } = DATA;

const NARRATIVE = ["before", "problem", "mechanism", "fixed", "tradeoff"];
const ANALYSIS = ["buys", "gives_up", "choose_when"];
const errors = [], warnings = [];
const byId = new Map(MECHANISMS.map(x => [x.id, x]));

for (const row of BRIEF_COVERAGE) {
  const miss = row.ids.filter(id => !byId.has(id));
  if (miss.length) errors.push(`BRIEF GAP: "${row.brief}" -> missing: ${miss.join(", ")}`);
}

const seen = new Set();
for (const x of MECHANISMS) {
  if (seen.has(x.id)) errors.push(`DUPLICATE id: ${x.id}`);
  seen.add(x.id);
}

for (const x of MECHANISMS) {
  const w = x.id;
  if (!/^\d{4}-\d{2}$/.test(x.date || "")) errors.push(`${w}: date must be YYYY-MM, got "${x.date}"`);
  if (x.date_status !== "verified") errors.push(`${w}: date_status="${x.date_status}" - must not ship`);
  if (!x.source_url) errors.push(`${w}: no source_url`);
  else if (!/^https?:\/\//.test(x.source_url)) errors.push(`${w}: source_url is not a URL`);
  if (!x.source_type || x.source_type === "unknown") errors.push(`${w}: source_type unknown`);
  if (x.source_type === "arxiv" && !/arxiv\.org\/abs\/\d{4}\.\d{4,5}/.test(x.source_url || ""))
    errors.push(`${w}: source_type=arxiv but url is not an /abs/NNNN.NNNNN link`);

  for (const f of NARRATIVE) if (!x[f]) errors.push(`${w}: narrative field "${f}" empty`);
  for (const f of ANALYSIS) if (!x[f]) errors.push(`${w}: analysis field "${f}" empty`);

  // the brief's own test: a technique written with only pros is not understood
  if (x.gives_up && x.gives_up.trim().length < 60)
    warnings.push(`${w}: "gives_up" is thin (${x.gives_up.trim().length} chars) - the brief calls this out`);

  if (!x.verdicts) errors.push(`${w}: no workload verdicts`);
  else for (const wl of WORKLOADS)
    if (!x.verdicts[wl.id]) errors.push(`${w}: no verdict for workload "${wl.id}"`);
}

for (let i = 1; i < MECHANISMS.length; i++)
  if (MECHANISMS[i].date_exact < MECHANISMS[i - 1].date_exact)
    errors.push(`ORDER: ${MECHANISMS[i].id} (${MECHANISMS[i].date_exact}) placed after ${MECHANISMS[i - 1].id} (${MECHANISMS[i - 1].date_exact})`);

console.log("\n--- Session 8 coverage audit (index.html) ---");
console.log(`entries ${MECHANISMS.length}  (required ${MECHANISMS.filter(x => x.required).length}, bonus ${MECHANISMS.filter(x => x.bonus).length})`);
console.log(`dates   ${MECHANISMS.filter(x => x.date_status === "verified").length}/${MECHANISMS.length} verified`);
console.log(`brief   ${BRIEF_COVERAGE.length - errors.filter(e => e.startsWith("BRIEF GAP")).length}/${BRIEF_COVERAGE.length} named items mapped`);
console.log(`sources ${[...new Set(MECHANISMS.map(x => x.source_type))].join(", ")}`);

if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  for (const x of warnings) console.log("  ~ " + x);
}
if (errors.length) {
  console.log(`\nBLOCKING (${errors.length}):`);
  for (const x of errors.slice(0, 40)) console.log("  x " + x);
  console.log("\nNOT SHIPPABLE\n");
  process.exit(1);
}
console.log("\nAll checks passed - shippable.\n");
