# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static, frontend-only practice exam tester. No backend, no build step, no dependencies, no package.json.

## Commands

```bash
node check.js                                   # validate the KB + exam generation/scoring (the only test)
python3 -m http.server 8765 --bind 127.0.0.1    # serve locally (opening index.html via file:// also works)
```

After editing a KB file, hard-reload the browser: cached script files cause stale-KB errors (e.g. `c.tasks` undefined).

## Architecture

- **Loading model**: everything is plain `<script>` tags in `index.html`, in order: `kb/index.js` (defines the global `KB` registry), then each certification's files, then `app.js`. No `fetch`/JSON, so `file://` works. A new KB file is invisible until its `<script>` tag is added to `index.html`.
- **KB registry** (`kb/index.js`): `KB.cert({...})` registers a certification's metadata; `KB.add(certId, [...])` appends questions. One folder per certification under `kb/<cert-id>/`: `certification.js` (domains + weights summing to 100, `tasks` map, `scenarios`, `examItems`, `examScenarios`, `timeMinutes`, `passPct`) plus question files (one per domain by convention: `d1.js`...). The landing page renders every registered cert automatically.
- **`app.js`** has two halves:
  - Pure logic at the top (`shuffle`, `quotas`, `buildExam`, `isCorrect`, `score`, `DOMAIN_ITEMS`), exported via `module.exports` so `check.js` can run it in node.
  - The DOM UI below (landing/stats, exam, results), browser-only.
- **Exam generation**: full exam picks `examScenarios` random scenarios, then fills `examItems` per domain using largest-remainder quotas on domain weights. Single-domain mode takes up to `DOMAIN_ITEMS` (20) from one domain, time scaled at `timeMinutes/examItems` per item. An exam item is `{id, order}`; `order` is the shuffled option permutation, and answers are stored as shuffled indexes, mapped back via `order` when scoring.
- **Scoring**: multiple-response (`answer.length > 1`) is all-or-nothing. `score` skips ids missing from the KB, so saved history survives question removals. Never reuse or renumber question ids.
- **Persistence** (localStorage only): `cert-tester-state` = in-progress exam (resumable), `cert-tester-history` = finished attempts (newest first, capped at 100, each storing its exam + answers so results can be re-rendered).

## KB authoring rules (enforced by `check.js`)

- Question shape: `{id, domain, task, scenario, question, options, answer: [indexes], explanation}`; ids like `d2-014`, prefixed with the domain id.
- Options are shuffled at runtime: never reference letters ("both A and B", "option C") in options or explanations.
- No em dashes anywhere; use `-`.
- Option length must not give the answer away: no length rank (longest, second longest, ...) may hold more than 40% of a domain's correct single-answer options. Subagents tend to write the right answer longest, and "fixing" it by padding one distractor just makes it second longest.
- No duplicate question stems; every `task` must exist in the cert's `tasks`; each domain's bank must be at least one exam's quota (aim much larger so attempts vary).

Use `/add-certification` to add a new certification end to end.
