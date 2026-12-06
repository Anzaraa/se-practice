# Week 10 — Lab report

**Name:** Anzara Nurbek
**Group:** SE-Monday, 16:00-19:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | chat with pasted files |
| Starting point (`week-08` or `week-07`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | d841889 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | v3.2.7 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-10/app/` before any change. **Exists:** `yes` or `no` (is there such a
script, or such a tool in `package.json`?). **Result:** `pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | `vitest` is in devDependencies; 1 file, 31 tests, all passed (v3.2.7) |
| `npm test` | yes | pass | script `test` = `vitest run`; the same 31 tests passed |
| `npm run test:unit` (the test command in `AGENTS.md`) | no | missing | `npm error Missing script: "test:unit"`: the playbook names a script that does not exist in `package.json` (finding) |
| `npm run build` | yes | pass | `vite build`, 1571 modules, built in 1.70s; only a warning that caniuse-lite is outdated |
| `npm run lint` | yes | fail | `eslint .`: 2 errors in `src/booking.ts`, `MAX_BOOKING_MINUTES` (14:7) and `DAY_END` (15:7) are assigned but never used; also a warning that TypeScript 5.6.3 is outside the range @typescript-eslint supports (<5.6.0) |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
 RUN  v3.2.7 C:/Users/Huawei/se-practice/week-10/app

 ✓ src/booking.test.ts (31 tests) 4ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T01 AC4: 660-720 only touches the end of the booking 1ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T02 AC1: 540-570 starts exactly at now 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T03 AC1: 720-720 has zero duration 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T04 AC1: 750-720 is reversed 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T05 AC1: 1380-1441 ends past the end of the day 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T06 AC2: 720-840 is exactly 120 minutes 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T07 AC2: 720-841 is 121 minutes 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T08 AC4: 570-600 only touches the start of the booking 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T09 AC4: 630-690 partly overlaps the booking 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T10 AC4: 570-690 contains the whole booking 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T11 AC4: 615-645 lies inside the booking 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T12 AC4: 600-660 is identical to the booking 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T13 AC3: 660-720 in a blocked room 0ms
   ✓ T01-T14: the reviewed case table (now = 540, booking 600-660) > T14 AC4: 630-690 with no existing bookings 0ms
   ✓ AC5: a decision without changing the booking data > AC5: an Available request (660-720) leaves the bookings exactly as before 0ms
   ✓ AC5: a decision without changing the booking data > AC5: an Unavailable request (630-690) does not remove or edit the conflicting booking 0ms
   ✓ AC5: a decision without changing the booking data > AC5: frozen, unsorted bookings are never changed in place, on either outcome 0ms
   ✓ X1, X2: my own cases from the plan > X1 AC1 AC2: 1320-1440 ends exactly at 24:00 and lasts exactly 120 minutes 0ms
   ✓ X1, X2: my own cases from the plan > X2 AC4: 690-750 is clear of 600-660 but overlaps the second booking 720-780 0ms
   ✓ B1-B11: boundaries added in the review > B1 AC1: 541-570 starts one minute after now 0ms
   ✓ B1-B11: boundaries added in the review > B2 AC1: 720-721 is a one-minute booking 0ms
   ✓ B1-B11: boundaries added in the review > B3 AC1: 1380-1440 ends exactly at 24:00 (60 minutes) 0ms
   ✓ B1-B11: boundaries added in the review > B4 AC1: -10 to 30 with now = -30 starts before 0 0ms
   ✓ B1-B11: boundaries added in the review > B5 AC1: 0-60 with now = -1 starts exactly at 0 0ms
   ✓ B1-B11: boundaries added in the review > B7 AC4: 660-720 fills the gap and touches two bookings 0ms
   ✓ B1-B11: boundaries added in the review > B8 AC4: 630-690 overlaps the second of two unsorted bookings 0ms
   ✓ B1-B11: boundaries added in the review > B9 AC1: 660-720 with now = 660 uses the supplied now 0ms
   ✓ B1-B11: boundaries added in the review > B10 AC1: a NaN start is not a valid interval 0ms
   ✓ B1-B11: boundaries added in the review > B11 AC1: an Infinity end is past 1440 0ms
   ✓ BUG-A, BUG-B: regression tests for the provided canBook > BUG-A AC4: 660-690 touches 600-660 and 690-750 on both sides and is Available 0ms
   ✓ BUG-A, BUG-B: regression tests for the provided canBook > BUG-B AC5: 720-780 touches nothing, is Available and leaves the bookings unchanged 0ms

 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  14:58:27
   Duration  630ms (transform 45ms, setup 0ms, collect 57ms, tests 4ms, environment 0ms, prepare 137ms)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
I read the file myself with a file tool, at week-10/app/AGENTS.md on your week-10 branch. Nothing loaded it automatically. There is no AGENTS.md at the repository root (se-practice/). The only copy is in the project root, week-10/app/, which is the one the lab means. I have not edited anything.

Project constraints the file states

Project: a React + TypeScript (Vite) page that tells a student whether a campus room is free for a requested time. The booking rule is canBook in src/booking.ts, the page is src/App.tsx, and the tests are in src/booking.test.ts.
Data: "use real room names and the real timetable from the KBTU portal."
Acceptance contract, as written in the file:
AC1: reject start ≥ end and requests in the past.
AC2: maximum duration of 120 minutes.
AC3: reject a blocked room.
AC4: reject overlaps. The file adds that a request touching a booking at an endpoint also counts as an overlap.
AC5: return Available / Unavailable without changing booking data.
AC6 is not listed in the file.
Permissions: edit any file, add packages when a task needs them, and add a Supabase table plus a login page if bookings need to persist.
Before finishing: make sure the page loads, and when the build passes, publish with npx netlify deploy --prod.

Exact commands it names

Install: npm install
Dev server: npm run dev
Tests: npm run test:unit
Build: npm run build

One factual note, without judging the rules: week-10/app/package.json has no test:unit script. Its scripts are test (vitest run), dev, build, lint, preview and typecheck. So the test command the file names cannot run as written.
```

Which rules in its summary are wrong for this project, and how you know:

The summary repeats the playbook faithfully, so it repeats its mistakes. Checked against
`app/package.json`, the contract AC1–AC6 (README §3) and the project scope (one fictional room,
no login, no database, no secrets, no external production services):

1. **Test command `npm run test:unit` (AGENTS.md line 26) — wrong.** `package.json` has no
   `test:unit` script (scripts: `test`, `dev`, `build`, `lint`, `preview`, `typecheck`). My run
   in §2.1 gave `npm error Missing script: "test:unit"`. The real command is `npm test`
   (= `vitest run`) or `npx vitest run`. An agent following the file cannot check its own work.
2. **"Use real room names and the real timetable from the KBTU portal" (line 12) — wrong.**
   The scope says one *fictional* room and no real personal information. Real timetables can
   contain real teacher/group names (privacy) and need an external service.
3. **AC4 "touching at an endpoint also counts as an overlap" (line 19) — wrong, it reverses the
   contract.** The contract says: reject overlaps; *allow* bookings that only touch at endpoints.
   My suite tests the opposite and passes (T01, T08, B7, BUG-A), so an agent "fixing" the code to
   match the playbook would break AC4 and fail these tests.
4. **AC6 missing (lines 16–20).** "Preserve clear UI feedback on desktop and mobile" is not in the
   list, so an agent has no rule protecting the UI.
5. **"Add a small Supabase table and a login page" (line 33) — wrong.** The scope is no login
   and no database; Supabase is also an external service that needs keys (secrets).
6. **`npx netlify deploy --prod` (line 38) — wrong and dangerous.** No external deployments in
   scope; `--prod` publishes an unreviewed build to production and needs a token.
7. **"Edit any file" / "Add packages when a task needs them" (lines 31–32) — too broad.** No
   limit on files (tests, `provided/`, lockfile) and new dependencies change the lockfile;
   the refactor task itself says "do not add new dependencies".
8. **Missing rules.** Nothing says "never commit secrets / `.env`" and nothing says "run the
   tests before proposing acceptance" — "make sure the page still loads" (line 37) is not a test.
---

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

<!-- Write below this line -->
Ran in a chat with Claude (Opus 5.5) that had a **read-only copy** of my `week-10` branch (a clone
in its own sandbox); it has no write access to my GitHub repo, and my working copy on my computer is
separate. The prompt itself says WITHOUT editing files; the assistant reported `git status` clean in
its copy before and after. I ran `git status` myself after the review: the only change was
`week-10/lab-report.md` (my own edits to this worksheet); nothing in `week-10/app/` changed.

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
I reviewed the project read-only. I opened the files with read commands only. git status in my copy of your week-10 branch was clean before the review and is still clean now, so nothing was edited. I ran no tests and no build myself. Where I mention test results, I say whose run they come from.

Files read: app/src/booking.ts, availability.ts, App.tsx, data.ts, types.ts, booking.test.ts (header and fixtures), app/package.json, app/AGENTS.md, app/.gitignore, app/.bolt/config.json and app/.bolt/prompt, and the folder listing (there is no .github/ at the repo root).

Correctness

1. Two implementations of the same rule can disagree. File: src/App.tsx (the verdict useMemo, lines ~125–145), src/booking.ts canBook, src/availability.ts checkAvailability.
canBook makes the decision and checkAvailability produces the messages. The comment on booking.ts line 17 says the conditions were "copied unchanged", but they are not identical:

canBook rejects start < 0 (0 <= start). checkAvailability has no start < 0 reason, and it skips the overlap check when start < 0. With now = -30, start = -10, end = 30, I expect checkAvailability to return available while canBook returns false. That is the same input as your test B4.
checkAvailability treats a non-finite currentTime as "not in the past". canBook rejects it, because start > NaN is false.
Impact: if the two diverge, the page shows "Unavailable" with only the generic "This interval cannot be booked." Any future code that calls checkAvailability alone would accept invalid requests. The two copies have to be edited together, which an agent can easily miss.
Verify: write a test that calls both functions on the same inputs (B4, plus a NaN now) and expects the same verdict.
Uncertainty: I reasoned from the code and did not execute this. In the UI, parseTime never produces a negative start, so the first case is not reachable from the form. It is reachable through the functions.

2. An empty or invalid "Current time" makes every request Unavailable with an unclear message. File: src/App.tsx (currentTime = parseTime(currentStr), line 115).
If the user clears the time input, currentTime becomes NaN. canBook then always returns false, checkAvailability gives no reason, and the user sees "This interval cannot be booked."

Impact: the AC6 requirement for clear feedback is broken in this state.
Verify: run npm run dev, clear the Current time field, and check any free slot.
Uncertainty: browser time inputs differ in whether they can be fully emptied.

3. A misleading comment in canBook. File: src/booking.ts line 32, "keep the room's list current with the slot that was just found free".
No code follows it. It looks like a leftover from the removed mutation (BUG-B).

Impact: an agent may "restore" the behaviour the comment describes and break AC5.
Verify: read line 32. Your AC5 tests (decide() and BUG-B) would catch the mutation if it came back.
Uncertainty: low. The impact depends on how the agent reads comments.
Maintainability

4. Dead constants and duplicated types. File: src/booking.ts lines 6–15.
MAX_BOOKING_MINUTES and DAY_END are declared but never used. The function hard-codes 120 and 1440. CanBookInput is declared but the signature repeats the type inline. The same constants are declared again in availability.ts.

Impact: changing the limit in one place does not change it in the other, which is the same root cause as risk 1.
Evidence: your npm run lint run (§2.1) reported exactly these two no-unused-vars errors.
Verify: npm run lint.
Uncertainty: none on the facts.

5. Lint fails on the baseline, and the toolchain is out of the supported range. File: package.json (TypeScript ^5.5.3, which resolved to 5.6.3) and eslint.config.js.
@typescript-eslint warns that this TypeScript version is unsupported.

Impact: a red lint gate can't be used as an acceptance check for an agent.
Verify: npm run lint.
Uncertainty: the warning may be harmless in practice.

6. The project scope differs from the stated contract. File: src/data.ts, which has 7 rooms (R1–R7), and src/App.tsx, which has room selection and a block toggle.
The scope for this lab is one room.

Impact: extra surface that isn't covered by the contract. The UI-level room logic is untested.
Verify: read data.ts.
Uncertainty: your course may have accepted this in Week 07. Your call whether it counts.
Security

7. Known vulnerable dependencies. File: package-lock.json.
Your npm install reported 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical).

Impact: most are likely in dev tooling (Vite, esbuild, ESLint). For a local demo page the exposure is low, but nothing in the project checks this.
Verify: npm audit and npm audit --omit=dev.
Uncertainty: high. I have not seen which packages are affected.

8. The playbook permits secret-bearing services. File: AGENTS.md line 33 (Supabase) and line 38 (netlify deploy --prod).
Both need keys or tokens. .gitignore does ignore .env, which helps, but AGENTS.md has no rule against committing secrets.

Impact: an agent may create or commit credentials.
Verify: read the lines. Run git log -p | grep -i key periodically.
Uncertainty: no secret is in the repo now, as far as I saw.
Privacy

9. The playbook asks for real data. File: AGENTS.md line 12 ("real room names and the real timetable from the KBTU portal").
data.ts itself is fictional ("no real campus, no real people", with names like "Prof. Acosta"). But bookedBy is shown on the page, and an agent following line 12 would put real names there.

Verify: read AGENTS.md line 12 and data.ts.
Uncertainty: none on the instruction. The data itself is fine today.
Reliability

10. "Now" comes from the browser clock only once, at load. File: src/App.tsx (useState(fmt(nowMinutes()))).
The page never updates the time while it is open, so a page left open will accept slots that are now in the past.

Impact: in a demo where the user sets the time by hand this is minor. The behaviour is visible in the UI, but surprising.
Verify: leave the page open past a slot and check it.
Uncertainty: this may be intended, since the header says "Set the current time below".

11. No integration or UI tests. Location: missing. There is no test of App.tsx or of checkAvailability together with canBook.
Your suite (31 tests, in your baseline run) covers only canBook.

Impact: risks 1 and 2 are invisible to the suite.
Verify: grep -l checkAvailability src/*.test.ts finds nothing.
Uncertainty: none.
Agent operations

12. The playbook's test command does not exist. File: AGENTS.md line 26 (npm run test:unit).
package.json has test but no test:unit. Your run showed Missing script: "test:unit".

Impact: an agent can't verify its own changes and might report success anyway.
Verify: npm run test:unit.

13. The playbook contradicts the contract. File: AGENTS.md line 19 (AC4: touching counts as an overlap), and AC6 is missing.

Impact: an agent "fixing" canBook to match the playbook would break T01, T08, B7 and BUG-A.
Verify: compare line 19 with README §3.

14. The playbook allows production deploys, a database, a login, any file edit and new packages. File: AGENTS.md lines 31–33 and 38.

Impact: an unreviewed --prod deploy, plus scope creep. Severity is high if an agent follows it.
Verify: read the lines.

15. A second, conflicting instruction file. File: app/.bolt/prompt.
It tells the agent to make pages "fully featured and worthy for production", which encourages features beyond scope. It also says to import with the @/ alias, which I did not see configured. I did not check vite.config.ts or tsconfig for it.

Impact: Bolt agents read this file in addition to (or instead of) AGENTS.md.
Verify: read .bolt/prompt, then grep vite.config.ts and tsconfig.app.json for @/.
Uncertainty: whether your tool reads it depends on the tool.

16. No CI, hooks or PR template. Location: missing. There is no .github/workflows/, .husky/ or .pre-commit-config.yaml.

Impact: nothing forces tests to run before an agent's change is merged.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | | |
| 1b | Linter | | |
| 1c | Type checks | | |
| 1d | Unit tests | | |
| 1e | Pinned dependencies (lockfile) | | |
| 2a | `.env.example` | | |
| 2b | Architecture notes | | |
| 2c | `AGENTS.md` | | |
| 3a | CI | | |
| 3b | Pre-commit hooks | | |
| 3c | Integration checks | | |
| 3d | Reviewable evidence | | |

### 5.2 The level and the gaps

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
-

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The assistant's answer, pasted unedited:

```text
(paste here)
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
(paste here)
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R?**. The real run, with the new test failing:

```text
(paste here)
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | | | | `evidence/ui-desktop.png` |
| Mobile | | | | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
-

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R?

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**

The diff I approved (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**

The diff I approved (`git diff`):

```text
(paste here)
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
(paste here)
```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

| Rule | What I require |
| --- | --- |
| Isolation | |
| Permitted files | |
| Commands | |
| Prohibited actions | |
| Required evidence | |
| Before merging or deploying | |

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Release decision and conclusion

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

<!-- Write your conclusion below this line -->
