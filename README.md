# Certification Diagnostic

A static, frontend-only practice exam for certifications. Pick a test, answer the questions, and see your score broken down by domain. There is no backend and no build step.

Certifications, each with a bank of scenario-based questions written from the official exam guide:

- **Claude Certified Architect - Foundations** (CCAR-F): 264 questions
- **Claude Certified Associate - Foundations** (CCAO-F): 290 questions

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then go to http://localhost:8765.

## How it works

- **Full exam** follows the real exam's format: its question count split by domain weight, its timer and its pass mark (for CCAR-F, also 4 of its 6 scenarios picked at random). Answer options are shuffled on every attempt, so no two exams are the same.
- **Single-domain practice** gives 20 random questions from one domain. Results are broken down by the guide's task statements.
- **Results** show your overall score, your score per domain (or per task statement) and a review of every question with an explanation.
- **My stats** is its own tab on the landing page (`#stats`). It lists past tests and your accuracy by domain across all of them. An unfinished exam can be resumed after a reload. All of this is saved in your browser's `localStorage` only.

Multiple-response questions are scored all-or-nothing.

## Knowledge base

Questions are plain JS files in `kb/`, loaded by `<script>` tags so the app also works from `file://`.

```
kb/
  index.js                          registry: KB.cert(...) and KB.add(...)
  claude-architect-foundations/     one folder per certification
    certification.js                metadata: domains, weights, task statements, scenarios
    d1.js ... d5.js                 questions, one file per domain
```

Each question:

```js
{
  id: "d2-014",
  domain: "d2",          // domain id from the certification file
  task: "2.2",           // task statement
  scenario: "s1",        // scenario id; its context is shown above the question
  question: "...",
  options: ["...", "...", "...", "..."],
  answer: [1],           // option indexes; more than one means "select N"
  explanation: "..."     // why the answer is right and the distractors are wrong
}
```

Options are shuffled at runtime, so option and explanation text must never refer to letters ("both A and B").

### Adding a certification

With [Claude Code](https://claude.com/claude-code), run the project command and point it at the exam guide:

```
/add-certification path/to/exam-guide.pdf
```

It extracts the exam format and asks you to confirm it, then writes the certification file and a question bank for each domain, wires up `index.html`, and runs the check. The steps are in [`.claude/commands/add-certification.md`](.claude/commands/add-certification.md).

To do it by hand:

1. Create `kb/<cert-id>/certification.js` with `KB.cert({ id, name, domains, tasks, scenarios, examItems, examScenarios, timeMinutes, passPct, ... })`.
2. Add one or more question files in the same folder that call `KB.add("<cert-id>", [...])`.
3. Add their `<script>` tags to `index.html`, after `kb/index.js` and before `app.js`.
4. Run the check below.

## Check

```bash
node check.js
```

This validates every question loaded by `index.html`: ids, domains, scenarios, task statements, answer indexes, duplicate questions, letter references, em dashes and whether option length gives the answer away (e.g. the correct option is usually the longest). It also generates 200 exams to check their size, domain quotas, repeats, the variety between attempts and scoring.
