// Validates every KB file loaded by index.html and sanity-checks exam generation.
// Run: node check.js
const fs = require("fs");
const assert = require("assert");
global.window = global;
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
for (const [, src] of html.matchAll(/<script src="(kb\/[^"]+)"/g)) require(__dirname + "/" + src);
const { DOMAIN_ITEMS, buildExam, quotas, score } = require("./app.js");

let problems = 0;
const fail = (msg) => { problems++; console.error("  ✗ " + msg); };

for (const c of Object.values(KB.certs)) {
  console.log(`${c.name}: ${c.questions.length} questions`);
  const domains = new Set(c.domains.map((d) => d.id));
  const scenarios = new Set(c.scenarios.map((s) => s.id));
  const ids = new Set();
  const stems = new Map();
  assert.strictEqual(c.domains.reduce((s, d) => s + d.weight, 0), 100, "domain weights must sum to 100");

  for (const q of c.questions) {
    const where = q.id || JSON.stringify(q).slice(0, 60);
    if (ids.has(q.id)) fail(`${where}: duplicate id`);
    ids.add(q.id);
    const stem = String(q.question).toLowerCase().replace(/\W+/g, " ").trim().slice(0, 120);
    if (stems.has(stem)) fail(`${where}: same question as ${stems.get(stem)}`);
    stems.set(stem, q.id);
    if (!domains.has(q.domain)) fail(`${where}: unknown domain ${q.domain}`);
    if (!scenarios.has(q.scenario)) fail(`${where}: unknown scenario ${q.scenario}`);
    for (const f of ["question", "explanation"]) if (!q[f] || typeof q[f] !== "string") fail(`${where}: missing ${f}`);
    if (!Array.isArray(q.options) || q.options.length < 3) fail(`${where}: needs >= 3 options`);
    if (new Set(q.options).size !== q.options.length) fail(`${where}: duplicate options`);
    if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some((a) => !Number.isInteger(a) || a < 0 || a >= q.options.length) || new Set(q.answer).size !== q.answer.length)
      fail(`${where}: invalid answer ${JSON.stringify(q.answer)}`);
    // Options are shuffled at runtime, so letter references would be wrong.
    if (q.options.some((o) => /\b(options?|answers?|both) [A-E]\b|\b[A-E] and [A-E]\b/.test(o))) fail(`${where}: option references a letter`);
    if (/[—]/.test(q.question + q.options.join("") + q.explanation)) fail(`${where}: contains em dash`);
  }

  // Per-domain coverage vs what one exam needs.
  const need = quotas(c.domains, c.examItems);
  for (const d of c.domains) {
    const have = c.questions.filter((q) => q.domain === d.id).length;
    console.log(`  ${d.id} ${d.name}: ${have} in bank, ${need[d.id]} per exam`);
    if (have < need[d.id]) fail(`${d.id}: bank smaller than one exam's quota`);
    // Option length must not give the answer away: "pick the longest" (or second longest, or
    // shortest...) must not be a winning strategy. Chance is ~25% per length rank.
    const single = c.questions.filter((q) => q.domain === d.id && q.answer.length === 1);
    const ranks = [0, 0, 0, 0, 0];
    for (const q of single) {
      const len = q.options.map((o) => o.length);
      ranks[[...len].sort((a, b) => b - a).indexOf(len[q.answer[0]])]++;
    }
    ranks.forEach((n, r) => {
      if (n > 0.4 * single.length) fail(`${d.id}: correct option has length rank ${r + 1} (1 = longest) in ${n}/${single.length} single-answer items (max 40%)`);
    });
  }

  // Generate many exams: exact size, quotas honored, no repeats, variety between attempts.
  const exams = Array.from({ length: 200 }, () => buildExam(c));
  for (const e of exams) {
    assert.strictEqual(e.length, Math.min(c.examItems, c.questions.length));
    assert.strictEqual(new Set(e.map((x) => x.id)).size, e.length, "repeat within exam");
  }
  const overlap = [];
  for (let i = 1; i < exams.length; i++) {
    const a = new Set(exams[i - 1].map((x) => x.id));
    overlap.push(exams[i].filter((x) => a.has(x.id)).length / exams[i].length);
  }
  console.log(`  avg overlap between consecutive exams: ${Math.round((100 * overlap.reduce((s, x) => s + x, 0)) / overlap.length)}%`);

  // Single-domain exams: only that domain, no repeats, capped at DOMAIN_ITEMS.
  for (const d of c.domains) {
    const e = buildExam(c, d.id);
    assert.strictEqual(e.length, Math.min(DOMAIN_ITEMS, c.questions.filter((q) => q.domain === d.id).length));
    assert.ok(e.every((x) => x.id.startsWith(d.id + "-") && c.questions.find((q) => q.id === x.id).domain === d.id));
    assert.strictEqual(new Set(e.map((x) => x.id)).size, e.length);
  }

  // Scoring: answering with the correct shuffled indexes gives 100%.
  const e = exams[0];
  const byId = Object.fromEntries(c.questions.map((q) => [q.id, q]));
  const perfect = Object.fromEntries(e.map((it, i) => [i, byId[it.id].answer.map((a) => it.order.indexOf(a))]));
  assert.strictEqual(score(c, e, perfect).correct, e.length);
  assert.strictEqual(score(c, e, {}).correct, 0);
  // Saved history may reference questions later removed from the KB: they are skipped, not fatal.
  assert.strictEqual(score(c, [{ id: "gone", order: [0] }, ...e], perfect).total, e.length);
  // Every task referenced by a question has a name (used for the single-domain breakdown).
  for (const q of c.questions) if (c.tasks && !c.tasks[q.task]) fail(`${q.id}: unknown task ${q.task}`);
}

if (problems) { console.error(`${problems} problem(s)`); process.exit(1); }
console.log("OK");
