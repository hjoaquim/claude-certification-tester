// ---- Exam logic (pure, testable with node: see check.js) ----

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Items per domain by blueprint weight, largest-remainder rounding so the total is exact.
function quotas(domains, total) {
  const raw = domains.map((d) => ({ id: d.id, exact: (d.weight / 100) * total }));
  raw.forEach((r) => (r.n = Math.floor(r.exact)));
  let left = total - raw.reduce((s, r) => s + r.n, 0);
  [...raw].sort((a, b) => (b.exact - b.n) - (a.exact - a.n)).slice(0, left).forEach((r) => r.n++);
  return Object.fromEntries(raw.map((r) => [r.id, r.n]));
}

// Single-domain practice: this many items, same time per item as the full exam.
const DOMAIN_ITEMS = 20;

const toItem = (x) => ({ id: x.id, order: shuffle(x.options.map((_, i) => i)) });

// Full exam (no domain) mirrors the real one: pick N random scenarios, draw domain-weighted items
// preferring those scenarios, fall back to other scenarios when a domain runs short.
// With a domain: random items from that domain across all scenarios. Options are shuffled per item.
function buildExam(cert, domain) {
  if (domain) {
    return shuffle(cert.questions.filter((x) => x.domain === domain))
      .slice(0, DOMAIN_ITEMS)
      .sort((a, b) => a.scenario.localeCompare(b.scenario))
      .map(toItem);
  }
  const scen = shuffle(cert.scenarios).slice(0, cert.examScenarios).map((s) => s.id);
  const q = quotas(cert.domains, cert.examItems);
  const picked = [];
  for (const d of cert.domains) {
    const pool = shuffle(cert.questions.filter((x) => x.domain === d.id));
    const ordered = [...pool.filter((x) => scen.includes(x.scenario)), ...pool.filter((x) => !scen.includes(x.scenario))];
    picked.push(...ordered.slice(0, q[d.id]));
  }
  const rank = (x) => (scen.includes(x.scenario) ? scen.indexOf(x.scenario) : scen.length);
  return shuffle(picked)
    .sort((a, b) => rank(a) - rank(b) || a.scenario.localeCompare(b.scenario))
    .map(toItem);
}

// All-or-nothing per item (multiple-response must match exactly).
function isCorrect(question, chosenOriginal) {
  const a = [...question.answer].sort().join();
  return a === [...(chosenOriginal || [])].sort().join();
}

function score(cert, exam, answers) {
  const byId = Object.fromEntries(cert.questions.map((x) => [x.id, x]));
  const dom = Object.fromEntries(cert.domains.map((d) => [d.id, { total: 0, correct: 0 }]));
  const tasks = {};
  let correct = 0;
  exam.forEach((item, i) => {
    const qq = byId[item.id];
    if (!qq) return; // question removed from the KB since this attempt (saved history)
    const ok = isCorrect(qq, (answers[i] || []).map((k) => item.order[k]));
    const t = (tasks[qq.task] ||= { total: 0, correct: 0 });
    dom[qq.domain].total++;
    t.total++;
    if (ok) { dom[qq.domain].correct++; t.correct++; correct++; }
  });
  return { correct, total: Object.values(dom).reduce((s, d) => s + d.total, 0), domains: dom, tasks };
}

if (typeof module !== "undefined") module.exports = { DOMAIN_ITEMS, quotas, buildExam, isCorrect, score };

// ---- UI ----

if (typeof document !== "undefined") {
  const app = document.getElementById("app");
  const STORE = "cert-tester-state";
  const HISTORY = "cert-tester-history"; // finished attempts, newest first; browser-only
  const loadHistory = () => { try { return JSON.parse(localStorage.getItem(HISTORY)) || []; } catch { return []; } };
  const saveHistory = (h) => { try { localStorage.setItem(HISTORY, JSON.stringify(h)); } catch {} };
  const L = "ABCDEFGH";
  let S = null; // { certId, exam, answers, cur, endsAt, done }
  let tick = null;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const cert = () => KB.certs[S.certId];
  const qById = (id) => cert().questions.find((x) => x.id === id);
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch {} };
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)); } catch { return null; } };
  const clear = () => { try { localStorage.removeItem(STORE); } catch {} };
  const pct = (c, t) => (t ? Math.round((100 * c) / t) : 0);
  const label = (st) => { const c = KB.certs[st.certId]; return st.domain ? `${c.name} · ${c.domains.find((d) => d.id === st.domain).name}` : c.name; };
  const start = (c, domain) => {
    const items = buildExam(c, domain);
    S = { certId: c.id, domain, exam: items, answers: {}, cur: 0, startedAt: Date.now(), endsAt: Date.now() + Math.round((c.timeMinutes * items.length) / c.examItems) * 60000, done: false };
    save();
    exam();
  };
  // Progress bars against the pass mark; rows: [{ name, correct, total }].
  const bars = (c, rows) => rows.map((x) => {
    const v = pct(x.correct, x.total);
    const color = v >= c.passPct ? "var(--ok)" : v >= c.passPct - 15 ? "var(--accent)" : "var(--bad)";
    return `<div class="dom"><div class="row"><span>${esc(x.name)}</span><span class="spacer"></span><span class="muted">${x.correct}/${x.total}</span><b style="min-width:3em;text-align:right">${v}%</b></div>
      <div class="bar"><i style="width:${v}%;background:${color}"></i><s style="left:${c.passPct}%"></s></div></div>`;
  }).join("");
  const fmt = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  function landing() {
    clearInterval(tick);
    const saved = load();
    const resumable = saved && !saved.done && KB.certs[saved.certId] && saved.endsAt > Date.now();
    const hist = loadHistory().filter((h) => KB.certs[h.certId]);
    const onStats = location.hash === "#stats";
    app.innerHTML = `
      <div class="stack">
        <div><h1>Certification Diagnostic</h1><p class="muted">Pick a test. Questions start immediately.</p></div>
        <nav class="tabs"><a href="#tests" class="${onStats ? "" : "on"}">Tests</a><a href="#stats" class="${onStats ? "on" : ""}">My stats${hist.length ? ` <span class="count">${hist.length}</span>` : ""}</a></nav>
        ${onStats ? stats(hist) : `
        ${resumable ? `<div class="card row"><div><b>Exam in progress</b><div class="muted small">${esc(label(saved))} · ${Object.keys(saved.answers).length}/${saved.exam.length} answered</div></div><span class="spacer"></span><button data-act="discard">Discard</button><button class="primary" data-act="resume">Resume</button></div>` : ""}
        ${Object.values(KB.certs).map((c) => `
          <div class="card cert">
            <b>${esc(c.name)}</b>
            <span class="muted">${esc(c.description)}</span>
            <span class="meta"><span>${c.examItems} questions</span><span>${c.timeMinutes} min</span><span>Pass ${c.passPct}%</span><span>${c.questions.length} in bank</span></span>
            <button class="primary full" data-start="${esc(c.id)}">Start full exam</button>
            <div class="small muted" style="margin-top:16px">Or practice one domain · up to ${DOMAIN_ITEMS} questions</div>
            <div class="domains">
              ${c.domains.map((d) => `<button data-start="${esc(c.id)}" data-domain="${esc(d.id)}"><span>${esc(d.name)}</span><span class="muted small">${d.weight}%</span></button>`).join("")}
            </div>
          </div>`).join("")}`}
      </div>`;
    app.onclick = (e) => {
      const t = e.target.closest("[data-start],[data-act],[data-hist]");
      if (!t) return;
      if (t.dataset.hist) { S = hist[+t.dataset.hist]; return results(); }
      if (t.dataset.act === "resume") { S = saved; return exam(); }
      if (t.dataset.act === "discard") { clear(); return landing(); }
      if (t.dataset.act === "clear-history") { if (confirm("Delete all past test results from this browser?")) { saveHistory([]); landing(); } return; }
      if (resumable && !confirm("Starting a new test discards the one in progress. Continue?")) return;
      start(KB.certs[t.dataset.start], t.dataset.domain);
    };
  }

  // "My stats": per certification, totals, accuracy by domain across all attempts, and the attempt list.
  function stats(hist) {
    if (!hist.length) return `<div class="card muted">No tests yet. Finished tests and your accuracy by domain show up here.</div>`;
    return `<div class="stack">
      <div class="row"><span class="muted small">Saved in this browser only</span><span class="spacer"></span><button data-act="clear-history">Clear history</button></div>
      ${Object.values(KB.certs).map((c) => {
        const mine = hist.filter((h) => h.certId === c.id);
        if (!mine.length) return "";
        const agg = Object.fromEntries(c.domains.map((d) => [d.id, { name: d.name, correct: 0, total: 0 }]));
        mine.forEach((h) => { const r = score(c, h.exam, h.answers); for (const d of c.domains) { agg[d.id].correct += r.domains[d.id].correct; agg[d.id].total += r.domains[d.id].total; } });
        const full = mine.filter((h) => !h.domain).map((h) => pct(h.correct, h.total));
        const answered = mine.reduce((s, h) => s + h.total, 0);
        return `<div class="card stack">
          <b>${esc(c.name)}</b>
          <div class="tiles">
            <div><span class="muted small">Tests taken</span><b>${mine.length}</b></div>
            <div><span class="muted small">Questions answered</span><b>${answered}</b></div>
            <div><span class="muted small">Full exam best</span><b>${full.length ? Math.max(...full) + "%" : "-"}</b></div>
            <div><span class="muted small">Full exam average</span><b>${full.length ? Math.round(full.reduce((s, x) => s + x, 0) / full.length) + "%" : "-"}</b></div>
          </div>
          <div><div class="small muted" style="margin-bottom:8px">Accuracy by domain, all tests</div>${bars(c, Object.values(agg).filter((x) => x.total))}</div>
          <div>
            <div class="small muted" style="margin-bottom:4px">History</div>
            ${mine.map((h) => {
              const p = pct(h.correct, h.total);
              const mins = h.startedAt ? Math.max(1, Math.round((h.finishedAt - h.startedAt) / 60000)) + " min" : "";
              return `<button class="hist" data-hist="${hist.indexOf(h)}">
                <span><span>${esc(h.domain ? c.domains.find((d) => d.id === h.domain).name : "Full exam")}</span><span class="muted small">${new Date(h.finishedAt).toLocaleString()}${mins ? " · " + mins : ""}</span></span>
                <span class="spacer"></span><span class="muted small">${h.correct}/${h.total}</span><span class="badge ${p >= c.passPct ? "pass" : "fail"}">${p}%</span>
              </button>`;
            }).join("")}
          </div>
        </div>`;
      }).join("")}
    </div>`;
  }

  function exam() {
    const c = cert();
    const item = S.exam[S.cur];
    const q = qById(item.id);
    const scen = c.scenarios.find((s) => s.id === q.scenario);
    const multi = q.answer.length > 1;
    const chosen = S.answers[S.cur] || [];
    const answered = Object.keys(S.answers).length;
    const last = S.cur === S.exam.length - 1;
    app.innerHTML = `
      <div class="topbar">
        <div class="row small"><b>${esc(label(S))}</b><span class="spacer"></span><span class="muted">${answered}/${S.exam.length} answered</span><span class="timer" id="timer"></span></div>
        <div class="progress"><i style="width:${pct(answered, S.exam.length)}%"></i></div>
      </div>
      <div class="stack">
        ${scen.context ? `<div class="scenario"><b>Scenario · ${esc(scen.name)}</b>${esc(scen.context)}</div>` : ""}
        <div>
          <div class="row small muted"><span>Question ${S.cur + 1} of ${S.exam.length}</span><span class="spacer"></span><span class="pick">${multi ? `Select ${q.answer.length}` : "Select 1"}</span></div>
          <p class="qtext">${esc(q.question)}</p>
          <div role="${multi ? "group" : "radiogroup"}">
            ${item.order.map((orig, k) => `
              <label class="opt ${chosen.includes(k) ? "sel" : ""}">
                <input type="${multi ? "checkbox" : "radio"}" name="opt" value="${k}" ${chosen.includes(k) ? "checked" : ""}>
                <span class="letter">${L[k]}.</span><span>${esc(q.options[orig])}</span>
              </label>`).join("")}
          </div>
        </div>
        <div class="row">
          <button data-act="prev" ${S.cur === 0 ? "disabled" : ""}>Previous</button>
          <span class="spacer"></span>
          ${last ? `<button class="primary" data-act="submit">Submit exam</button>` : `<button class="primary" data-act="next">Next</button>`}
        </div>
        <div class="card">
          <div class="row small"><b>Questions</b><span class="spacer"></span>${last ? "" : `<button data-act="submit">Submit exam</button>`}</div>
          <div class="nav" style="margin-top:12px">
            ${S.exam.map((_, i) => `<button data-go="${i}" class="${S.answers[i] ? "done" : ""} ${i === S.cur ? "cur" : ""}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("")}
          </div>
        </div>
      </div>`;

    app.onchange = (e) => {
      if (e.target.name !== "opt") return;
      const picked = [...app.querySelectorAll('input[name="opt"]:checked')].map((x) => +x.value);
      if (picked.length) S.answers[S.cur] = picked; else delete S.answers[S.cur];
      save();
      exam();
    };
    app.onclick = (e) => {
      const t = e.target.closest("[data-act],[data-go]");
      if (!t) return;
      if (t.dataset.go) { S.cur = +t.dataset.go; save(); return exam(); }
      if (t.dataset.act === "prev") S.cur--;
      if (t.dataset.act === "next") S.cur++;
      if (t.dataset.act === "submit") {
        const left = S.exam.length - Object.keys(S.answers).length;
        if (left && !confirm(`${left} question${left > 1 ? "s" : ""} unanswered. Submit anyway?`)) return;
        return finish();
      }
      save();
      exam();
      window.scrollTo(0, 0);
    };

    clearInterval(tick);
    const timer = document.getElementById("timer");
    const update = () => {
      const left = S.endsAt - Date.now();
      if (left <= 0) return finish();
      timer.textContent = fmt(left);
      timer.classList.toggle("low", left < 5 * 60000);
    };
    update();
    tick = setInterval(update, 1000);
  }

  function finish() {
    clearInterval(tick);
    const r = score(cert(), S.exam, S.answers);
    // Keep exam + answers so past attempts can be reviewed again.
    S = { certId: S.certId, domain: S.domain, exam: S.exam, answers: S.answers, startedAt: S.startedAt, finishedAt: Date.now(), correct: r.correct, total: r.total };
    saveHistory([S, ...loadHistory()].slice(0, 100)); // ponytail: cap keeps localStorage well under quota
    clear();
    results();
  }

  function results() {
    const c = cert();
    const r = score(c, S.exam, S.answers);
    const p = pct(r.correct, r.total);
    const pass = p >= c.passPct;
    // Full exam: break down by domain. Single domain: by task statement within it.
    const breakdown = S.domain
      ? Object.keys(r.tasks).sort().map((t) => ({ name: `${t} ${c.tasks[t] || ""}`, ...r.tasks[t] }))
      : c.domains.map((d) => ({ name: d.name, ...r.domains[d.id] }));
    app.innerHTML = `
      <div class="stack">
        <div><h1>Results</h1><p class="muted">${esc(label(S))} · ${new Date(S.finishedAt).toLocaleString()}</p></div>
        <div class="card row">
          <div><div class="score">${p}%</div><div class="muted small" style="margin-top:6px">${r.correct} of ${r.total} correct · pass mark ${c.passPct}%</div></div>
          <span class="spacer"></span>
          <span class="badge ${pass ? "pass" : "fail"}">${pass ? "Likely pass" : "Not yet"}</span>
        </div>
        <div class="card">
          <h2>${S.domain ? "Score by task statement" : "Score by domain"}</h2>
          ${bars(c, breakdown)}
        </div>
        <div class="card">
          <h2>Review answers</h2>
          ${S.exam.map((item, i) => {
            const q = qById(item.id);
            if (!q) return "";
            const mine = (S.answers[i] || []).map((k) => item.order[k]);
            const ok = isCorrect(q, mine);
            return `<details class="rev"><summary><span class="mark ${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"}</span><span><span class="muted small">${i + 1}. ${esc(S.domain ? `${q.task} ${c.tasks[q.task] || ""}` : c.domains.find((d) => d.id === q.domain).name)}</span><br>${esc(q.question)}</span></summary>
              <div style="margin-left:2.2em;margin-top:8px">
                ${item.order.map((orig, k) => `<div class="revopt ${q.answer.includes(orig) ? "right" : mine.includes(orig) ? "wrong" : ""}">${L[k]}. ${esc(q.options[orig])}${mine.includes(orig) ? " <b>(your answer)</b>" : ""}</div>`).join("")}
                <div class="expl">${esc(q.explanation)}</div>
              </div></details>`;
          }).join("")}
        </div>
        <div class="row"><button data-act="home">${location.hash === "#stats" ? "My stats" : "All tests"}</button><span class="spacer"></span><button class="primary" data-act="retake">New exam</button></div>
      </div>`;
    app.onchange = null;
    app.onclick = (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      if (t.dataset.act === "home") return landing();
      if (load() && !confirm("Starting a new test discards the one in progress. Continue?")) return;
      start(c, S.domain);
    };
    window.scrollTo(0, 0);
  }

  // Tabs are URL hashes (#tests, #stats) so back/forward and reloads keep the tab.
  window.addEventListener("hashchange", () => { if (app.querySelector(".tabs")) { landing(); window.scrollTo(0, 0); } });
  landing();
}
