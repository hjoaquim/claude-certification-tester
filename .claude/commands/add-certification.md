---
description: Add a new certification to the knowledge base from an exam guide
argument-hint: <path or URL to the exam guide, or certification name>
---

Add a new certification to this tester. Source: $ARGUMENTS

If no source was given, ask for the exam guide (PDF, URL or pasted text) before doing anything else. Do not invent exam facts.

## 1. Extract the exam structure

Read the guide (for a PDF, extract text with `pdftotext -layout` into the scratchpad). Pull out:

- name, short code, one-line description
- number of scored questions (`examItems`), duration (`timeMinutes`), pass mark as a percentage (`passPct`)
- domains with their weights (must sum to 100)
- task statements per domain (e.g. "1.1": "...")
- scenarios, if the exam uses them, and how many appear per exam (`examScenarios`). If it has no scenarios, define one generic scenario `s1` and set `examScenarios: 1`.

Show this summary to the user and confirm it before writing questions.

## 2. Create the certification

Pick a kebab-case `<cert-id>` and create `kb/<cert-id>/certification.js`, mirroring `kb/claude-architect-foundations/certification.js`:

```js
KB.cert({ id, name, code, description, examItems, examScenarios, timeMinutes, passPct, domains: [{ id: "d1", name, weight }], tasks: { "1.1": "..." }, scenarios: [{ id: "s1", name, context }] });
```

## 3. Write the question bank

One file per domain, `kb/<cert-id>/d1.js` ..., each `KB.add("<cert-id>", [ ... ])`. Domains are independent, so write them in parallel with one subagent per domain. Give each subagent the guide text, the certification file, this file's rules, and an existing domain file as a style example.

Bank size: at least 3x each domain's per-exam quota, so attempts differ (check.js reports the overlap). Rules for every question:

- `{ id: "d<N>-<NNN>", domain, task, scenario, question, options, answer: [indexes], explanation }`
- the scenario-based stem tests a judgment or tradeoff from the guide, not trivia
- 4 plausible options of similar length; option length must not give the answer away: across a domain's single-answer items, spread the correct option evenly across length ranks (longest, second longest, ...), at most ~30% per rank (check.js fails above 40%). Lengthening one distractor per item just moves the tell to "second longest"; vary it, and sometimes make the correct option the shortest
- the explanation says why the answer is right and why each distractor is wrong
- multiple-response only when the stem says "Select N", with `answer.length === N`
- options are shuffled at runtime: never refer to letters ("both A and B")
- no em dashes; use "-"
- spread questions across all task statements and scenarios
- include the guide's sample questions, adapted to this format

## 4. Wire it up

Add the new `<script>` tags to `index.html`, after `kb/index.js` and before `app.js`, grouped with this certification's folder.

## 5. Verify

- Run `node check.js` and fix every failure in the questions themselves. Never loosen the checks.
- Serve the app with `python3 -m http.server 8765 --bind 127.0.0.1`. In the browser, confirm that the new cert card renders, a full exam starts with the right count and timer, a single-domain exam works, and results show the per-domain breakdown.
- Update the README's intro and its question count if they mention the certifications.

Report the bank size per domain and the check output. Do not commit unless asked.
