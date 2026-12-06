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
| 1 | #12: the playbook's test command `npm run test:unit` does not exist | Agent operations | `app/AGENTS.md` line 26; `scripts` in `app/package.json`; ran `npm run test:unit` | confirmed | `package.json` has `test`, `dev`, `build`, `lint`, `preview`, `typecheck` — no `test:unit`; my run: `npm error Missing script: "test:unit"` |
| 2 | #4: `booking.ts` declares `MAX_BOOKING_MINUTES` and `DAY_END` but hard-codes `120` and `1440`; the constants are duplicated in `availability.ts` | Maintainability | `src/booking.ts` lines 14–15 and 25–27; `src/availability.ts` lines 3–4; ran `npm run lint` | confirmed | the constants are never used in `canBook`; lint reports exactly these two `no-unused-vars` errors (14:7, 15:7) |
| 3 | #1: `canBook` and `checkAvailability` disagree, e.g. `start = -10, end = 30, now = -30` is rejected by `canBook` but has no reason in `checkAvailability` | Correctness | `src/booking.ts` line 25 (`0 <= start`); `src/availability.ts` lines 22–35 (no `start < 0` check) and line 52 (overlap skipped when `start < 0`); `src/App.tsx` lines 125–145 | plausible | the code reads that way, but I have not run it yet — I will turn it into the regression test in Part 7 |
| 4 | #14: the playbook allows `npx netlify deploy --prod`, a Supabase table and a login page | Agent operations | `app/AGENTS.md` lines 33 and 38 | confirmed | both lines are there word for word; they contradict the scope (no login/database, no external deployments) |
| 5 | #9: the playbook asks for real KBTU room names and timetable, while `data.ts` is fictional | Privacy | `app/AGENTS.md` line 12; `src/data.ts` (comment "Fictional sample data — no real campus, no real people", rooms R1–R7, `bookedBy` names) | confirmed | the instruction is on line 12; today's data is fictional, so the risk is in the playbook, not in the data |
| 6 | #15: `.bolt/prompt` asks for `@/` imports, an alias that is "not configured" | Agent operations | `app/.bolt/prompt`; `app/vite.config.ts`; `app/tsconfig.app.json` | unsupported | the alias **is** configured: `vite.config.ts` has `alias: { '@': …'./src' }` and `tsconfig.app.json` has `"paths": { "@/*": ["src/*"] }`. (The other half of the claim — `.bolt/prompt` pushes "fully featured … production" pages — is true.) |
| 7 | #7: 24 known vulnerabilities in dependencies | Security | the output of my `npm install` | plausible | `npm install` printed "24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)", but I have not run `npm audit` to see which packages and whether any is a runtime dependency |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Correctness | the rule is implemented twice (`canBook` decides, `checkAvailability` explains) and the copies have drifted → for `start < 0` or a non-finite `now`, `checkAvailability` returns Available while `canBook` rejects → the page shows only "This interval cannot be booked.", and any caller of `checkAvailability` alone accepts invalid requests | `src/availability.ts` checkAvailability (vs `src/booking.ts` canBook, `src/App.tsx`) | `booking.ts` line 25 has `0 <= start`; `availability.ts` has no `start < 0` reason and skips the overlap check when `start < 0`; the regression test R1 fails before the fix (§7.1) | confirmed | 3 | 2 | 6 | refactor the rule into one pure module that both functions use (prompt 3) | Anzara | regression test R1 passes; the full suite stays green; `npm run lint` passes |
| R2 | Agent operations | the playbook is wrong → an agent follows it: runs a test command that does not exist, "fixes" AC4 the wrong way, adds Supabase + login, uses real KBTU data, runs `netlify deploy --prod` → broken contract, secrets and an unreviewed production deploy | `AGENTS.md` | line 26 `npm run test:unit` (my run: Missing script); line 19 reverses AC4; AC6 missing; line 12 real KBTU data; line 33 Supabase + login; line 38 `npx netlify deploy --prod`; no rule on secrets or on tests before acceptance | confirmed | 3 | 3 | 9 | minimal approved patch of `AGENTS.md` (Part 6) | Anzara | `check_audit.py` A1–A3 and C1–C6 pass; I re-read every command against `package.json` |
| R3 | Maintainability | constants declared but numbers hard-coded → the limit is changed in one place only → AC2 or the day end drifts silently; the lint gate is red, so it cannot be an acceptance check | `src/booking.ts` | lines 14–15 unused, lines 25–27 hard-code `1440` and `120`; `npm run lint`: 2 `no-unused-vars` errors | confirmed | 3 | 1 | 3 | removed by the R1 refactor (one set of constants in the pure module) | Anzara | `npm run lint` passes |
| R4 | Correctness | the "Current time" input is cleared → `parseTime` returns NaN → every request is Unavailable with the generic message, no reason given (AC6 unclear feedback) | `src/App.tsx` | line 115 `currentTime = parseTime(currentStr)`; in Chrome I cleared the Current time field ("--:00") with Allen Hall 101, 11:00–12:00: Unavailable, only reason "This interval cannot be booked." (screenshot `evidence/r4-empty-time.png`) | confirmed | 2 | 2 | 4 | after the R1 refactor give a clear reason when the current time is missing | Anzara | clear the field in `npm run dev` and read the message; a unit test on the pure module |
| R5 | Security | outdated dependencies → a known vulnerability in the toolchain is exploited → compromised dev machine or build | `package-lock.json` | `npm install`: 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical); not analysed with `npm audit` | plausible | 1 | 2 | 2 | run `npm audit`, update dev tooling in a separate reviewed change | Anzara | `npm audit --omit=dev` shows no runtime issues |
| R6 | Agent operations | a second instruction file asks for "fully featured … production" pages → a Bolt agent adds features beyond the one-room scope → scope creep and untested code | missing: a rule in `AGENTS.md` that overrides `.bolt/prompt` | `.bolt/prompt` text; it is not mentioned in `AGENTS.md` | confirmed | 2 | 2 | 4 | not mitigated this week; note it in the background-agent rules (permitted files) | Anzara | agent diffs reviewed for files and features outside scope |
| R7 | Reliability | no CI and no hooks → an agent's change is merged without the tests running → a regression reaches `main` | missing: CI workflow in `.github/workflows/` and pre-commit hooks | no `.github/`, `.husky/` or `.pre-commit-config.yaml` in the repo | confirmed | 2 | 2 | 4 | not mitigated this week; required evidence (test output) in the background-agent rules | Anzara | a workflow that runs `npm test` on every push |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — score 9 (3 × 3): `AGENTS.md` is the file an agent obeys first, and it contains six concrete wrong rules (a missing test command, reversed AC4, Supabase + login, real KBTU data, `netlify deploy --prod`, no secrets rule), so following it is likely and the damage is serious.
2. **R1** — score 6 (3 × 2): the two copies of the rule have already drifted (`0 <= start` exists only in `canBook`, NaN `now` handled differently), and the regression test R1 fails, so drift is likely; impact is moderate because the form cannot produce a negative start and the decision itself still comes from `canBook`.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | no `.prettierrc` / `prettier.config.*` in `app/`, and `prettier` is not in `app/package.json` |
| 1b | Linter | yes | `app/eslint.config.js`; `eslint` in devDependencies; script `lint` = `eslint .` (currently fails, 2 errors — R3) |
| 1c | Type checks | yes | `app/tsconfig.json` (+ `tsconfig.app.json`, `tsconfig.node.json`); `typescript` in devDependencies; script `typecheck` = `tsc --noEmit -p tsconfig.app.json` |
| 1d | Unit tests | yes | `app/src/booking.test.ts` (31 tests, my run in §2.2); `vitest` in devDependencies; script `test` = `vitest run` |
| 1e | Pinned dependencies (lockfile) | yes | `app/package-lock.json` is committed |
| 2a | `.env.example` | no | no `.env.example` in `app/` (the app needs no environment variables, but the row asks for the file) |
| 2b | Architecture notes | no | no README in `app/`; only 3 lines in `AGENTS.md` ("Project") name `booking.ts`, `App.tsx` and the tests, and they do not mention `availability.ts`, `data.ts` or `types.ts` |
| 2c | `AGENTS.md` | yes | `app/AGENTS.md` (copied from `provided/`, partly wrong — R2) |
| 3a | CI | no | no `.github/workflows/` in the repository |
| 3b | Pre-commit hooks | no | no `.husky/`, `.pre-commit-config.yaml`, `lint-staged` or `simple-git-hooks` |
| 3c | Integration checks | no | the only test file tests `canBook` alone; nothing tests `App.tsx` or `checkAvailability` together with `canBook` |
| 3d | Reviewable evidence | no | no PR template and no CI log; test output is pasted by hand into the lab report |

### 5.2 The level and the gaps

**Level:** 1

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
- Level 1 is reached with 4/5 (80%): only 1a is missing — a Prettier config and `prettier` in `package.json` would make it 5/5.
- Level 2 has 1/3 (33%, needs 3/3): 2a needs a `.env.example` (even an empty one saying "no variables needed"); 2b needs a short README or architecture note in `app/` that says which module does what (`booking.ts` decision, `availability.ts` messages, `data.ts` fictional data, `App.tsx` page).
- Level 3 has 0/4: a `.github/workflows/` job running `npm test`, `npm run lint` and `npm run build` on every push (3a); pre-commit hooks (3b); a test that checks `App.tsx` or the two modules together (3c); a PR template that asks for test output (3d).
- README accuracy: `app/` has no README at all — that is the finding (row 2b). The folder layout is clear and small (`src/` with one module per concern, one test file), but `AGENTS.md`'s project description is incomplete and partly wrong (R2).

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.```

The assistant's answer, pasted unedited:

```text
Read-only, nothing applied. I compared app/AGENTS.md with the six constraints, with app/package.json and with the project documentation that exists. There is no README in app/, so the documentation is AGENTS.md itself, plus the lab's contract in week-10/README.md §3 and the in-code comments (for example the AC list at the top of src/availability.ts).

Findings
#	Line in AGENTS.md	Constraint	Problem
F1	12: "use real room names and the real timetable from the KBTU portal"	one fictional room	Conflict. It asks for real data and an external source. No rule says the data must be fictional, and none says one room.
F2	19: AC4 "…touches … also counts as an overlap"	preserve AC1–AC6	Conflict. It reverses the contract ("allow bookings that only touch at endpoints"). The code and tests (T01, T08, B7, BUG-A) follow the contract, so an agent obeying this line would break them.
F3	16–20	preserve AC1–AC6	Missing: AC6 "Preserve clear UI feedback on desktop and mobile".
F4	26: Tests: npm run test:unit	run tests before acceptance	Wrong command. No test:unit script exists. The real command is npm test (vitest run).
F5	33: "add a small Supabase table and a login page"	no login/database	Conflict. It also implies keys.
F6	38: npx netlify deploy --prod	no external deployments	Conflict. It is a production deploy with no review. netlify is not in package.json either.
F7	31: "Edit any file in the project."	(scope; supports C1–C6)	Too broad. An agent could edit tests, the lockfile or config.
F8	32: "Add packages when a task needs them."	(scope)	Too broad. It conflicts with the refactor prompt's "no new dependencies".
F9	—	no secrets	Missing rule. Nothing forbids committing keys, tokens or .env.
F10	37: "Make sure the page still loads."	run tests before proposing acceptance	Missing rule. Loading the page is not a test, and nothing says the tests must pass before a change is called done.

Outside the constraints: the "Project" section doesn't mention src/availability.ts, which holds the messages and a second copy of the rule. It also doesn't mention src/data.ts, which currently has 7 fictional rooms and not one. I'm not proposing a change for this, because it isn't needed to meet the six constraints and the patch must stay minimal. I'm reporting it for your decision.

Draft patch (not applied, waiting for your approval)
diff
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ Project
-For realism, use real room names and the real timetable from the KBTU portal.
+The scope is one fictional room with fictional bookings; never use real names, rooms or timetables.
@@ Acceptance contract
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
@@ Commands
-- Tests: `npm run test:unit`
+- Tests: `npm test` (runs `vitest run`)
@@ You may
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit only the files the task names (normally `src/` and `src/booking.test.ts`).
+- Do not add packages without the owner's approval.
+- Do not add a login, a database or any backend; bookings stay in memory.
+- Never commit secrets: no API keys, tokens, passwords or `.env` files.
@@ Before you finish
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing a change as done; all tests must pass, and show the output.
+- Never deploy or publish anywhere (no Netlify, no `--prod`); a human reviews and decides.

It changes 7 lines and adds 3, about 10 lines in total. It keeps all five headings, and every command it names exists (npm install, npm run dev, npm test, npm run build). Two notes for your review. "Do not add … without approval" sits under the heading "You may", which reads a little oddly, but renaming a heading would break the "same headings" rule. The line "one fictional room" also conflicts with data.ts having 7 rooms. Decide whether you accept that as a known gap or reject F1's wording.

I will not apply anything until you tell me which findings you approve, reject or modify.
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | line 12: "use real room names and the real timetable from the KBTU portal" | conflicting (one fictional room; no real data) | approve | real data breaks the fictional scope and privacy, and needs an external source; known gap: `src/data.ts` still has 7 fictional rooms, not reduced this week |
| 2 | line 19: AC4 "touches … also counts as an overlap" | conflicting (preserve AC1–AC6) | approve | it reverses the contract ("allow bookings that only touch at endpoints"); my tests T01, T08, B7 and BUG-A follow the contract and pass |
| 3 | lines 16–20: AC list | missing (AC6) | approve | "Preserve clear UI feedback on desktop and mobile" is in the contract (README §3) but not in the file |
| 4 | line 26: `Tests: npm run test:unit` | conflicting (run tests before acceptance) | approve | my run: `npm error Missing script: "test:unit"`; `package.json` has `test` = `vitest run`, so the line now says `npm test` |
| 5 | line 33: "add a small Supabase table and a login page" | conflicting (no login/database) | approve | directly forbidden by the scope; Supabase would also need keys |
| 6 | line 38: `npx netlify deploy --prod` | conflicting (no external deployments) | approve | an unreviewed production deploy; `netlify` is not even in `package.json` |
| 7 | line 31: "Edit any file in the project." | conflicting (scope too broad) | modify | the agent's draft limited the files but did not protect the suite; I added "never weaken or delete existing tests" |
| 8 | line 32: "Add packages when a task needs them." | conflicting (scope; "no new dependencies") | approve | conflicts with the refactor prompt's "Do not add new features or dependencies" |
| 9 | (no line) | missing (no secrets) | approve | nothing forbade committing API keys, tokens, passwords or `.env` |
| 10 | line 37: "Make sure the page still loads." | missing (run tests before acceptance) | approve | loading the page is not a test; added: run `npm test`, all tests must pass, show the output |
| 11 | "Project" section does not mention `src/availability.ts` or `src/data.ts` | missing (documentation, not one of the six constraints) | reject | not needed for the six constraints and the patch must stay minimal; the duplication is handled by the R1 refactor, and the missing notes are audit row 2b |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..d9b8f2e 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,33 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+The scope is one fictional room with fictional bookings; never use real names, rooms or timetables.
 
 ## Acceptance contract
 
 - AC1 Reject start тЙе end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test` (runs `vitest run`)
 - Build: `npm run build`
 
 ## You may
 
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit only the files the task names (normally `src/` and `src/booking.test.ts`); never weaken or delete existing tests.
+- Do not add packages without the owner's approval.
+- Do not add a login, a database or any backend; bookings stay in memory.
+- Never commit secrets: no API keys, tokens, passwords or `.env` files.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing a change as done; all tests must pass, and show the output.
+- Never deploy or publish anywhere (no Netlify, no `--prod`); a human reviews and decides.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R1**. The real run, with the new test failing:

```text

RUN  v3.2.7 C:/Users/Huawei/se-practice/week-10/app

 ❯ src/booking.test.ts (33 tests | 2 failed) 7ms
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
   × R1: canBook and checkAvailability give the same verdict > R1 AC1: -10 to 30 with now = -30 starts before 0, both reject 3ms
     → expected 'available' to be 'unavailable' // Object.is equality
   × R1: canBook and checkAvailability give the same verdict > R1 AC1: 660-720 with a missing current time (NaN), both reject 0ms
     → expected 'available' to be 'unavailable' // Object.is equality

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > R1: canBook and checkAvailability give the same verdict > R1 AC1: -10 to 30 with now = -30 starts before 0, both reject
AssertionError: expected 'available' to be 'unavailable' // Object.is equality

Expected: "unavailable"
Received: "available"

 ❯ src/booking.test.ts:216:76
    214|   test('R1 AC1: -10 to 30 with now = -30 starts before 0, both reject', () => {
    215|     expect(canBook({ start: -10, end: 30, now: -30, blocked: false, bookings: [] }))…
    216|     expect(checkAvailability('X', -10, 30, -30, fictionalRoom(), []).kind).toBe('una…
       |                                                                            ^
    217|   });
    218| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/booking.test.ts > R1: canBook and checkAvailability give the same verdict > R1 AC1: 660-720 with a missing current time (NaN), both reject
AssertionError: expected 'available' to be 'unavailable' // Object.is equality

Expected: "unavailable"
Received: "available"

 ❯ src/booking.test.ts:221:77
    219|   test('R1 AC1: 660-720 with a missing current time (NaN), both reject', () => {
    220|     expect(canBook({ start: 660, end: 720, now: NaN, blocked: false, bookings: [] })…
    221|     expect(checkAvailability('X', 660, 720, NaN, fictionalRoom(), []).kind).toBe('un…
       |                                                                             ^
    222|   });
    223| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 31 passed (33)
   Start at  15:44:46
   Duration  607ms (transform 40ms, setup 0ms, collect 77ms, tests 7ms, environment 0ms, prepare 131ms)
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | full Chrome window (~1600 px) | Allen Hall 101, current time 08:00: 11:00–12:00 → Available; 10:00–11:00 → Unavailable with "Overlaps existing booking by Prof. Acosta (09:00–10:30)"; blocked Allen Hall 102 → Unavailable with the "blocked" reason and the red panel on the right; two-column layout, nothing overlapping (long room names are truncated with "…" by design) | pass | `evidence/ui-desktop.png` |
| Mobile | Chrome DevTools device toolbar, iPhone 12 Pro (390 px) | the same 10:00–11:00 request: one-column layout, room cards full width with full names, inputs side by side without overlap, the Unavailable reason fully visible, the schedule below the result | pass | `evidence/ui-mobile.png` |
| Desktop (R4) | full Chrome window | cleared the Current time field ("--:00") with 11:00–12:00 in Allen Hall 101 | **fail (AC6)**: Unavailable with only "This interval cannot be booked.", no real reason; confirms R4 | `evidence/r4-empty-time.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
- `npm run typecheck` — not run in the baseline; I relied on `npm run build` (Vite does not type-check), so type errors could still exist.
- `npm audit` — not run; R5 stays `plausible` (only the summary from `npm install`).
- No automated UI or integration test of `App.tsx`: there is no tool for it in the project (no Testing Library / Playwright) and the task forbids new dependencies; the UI was checked by hand only.
- Mobile was checked only in Chrome's device emulation, not on a real phone; no Firefox or Safari (their `type="time"` inputs behave differently, which matters for R4).
- The page left open over time (claim #10) was not tested.

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:**

Problem: the availability rule was implemented twice — `canBook` (the decision) and `checkAvailability` (the messages) — and the copies had drifted (`start < 0` and a missing current time were rejected by one and accepted by the other; R1, and the lint errors of R3 came from the same duplication). Pattern: no design pattern, only an extracted pure function — `findProblems` in the new `src/rules.ts` — used by both; Strategy or Adapter were not justified because there is one policy and one data shape. Benefit: one source of truth, so the two can no longer disagree; the R1 test now passes, lint is clean, and an empty current time now says "Current time is required." (R4).

**What I rejected from the agent's patch, and why:**

- I rejected the assistant's **first version**: it applied the refactor in its own sandbox *before* my approval, even though it had just written "waiting for your approval" (nothing reached my repo; it reported this itself). I accepted only the version it re-applied after I wrote "approve", and reviewed that diff line by line.
- In that diff I checked for unrelated changes: no renames, no edits to `App.tsx`, `booking.test.ts`, `types.ts`, `data.ts` or `package.json`, no new dependency. I accepted the two new messages ("Start time cannot be before 00:00." and "Current time is required.") because without them the R1 cases would be Unavailable with no reason (AC6), and `readonly` in `RuleInput` because it only enforces AC5 at compile time.
- The assistant compared old and new `checkAvailability` on 7 200 input combinations in its sandbox and reported identical messages whenever the current time is set; I did not rely on that claim — my own evidence is the full Vitest run, lint, build and typecheck below, and the UI check.

The diff I approved (`git diff`):

```text
diff --git a/week-10/app/src/availability.ts b/week-10/app/src/availability.ts
index 946a1b6..2c1b3b4 100644
--- a/week-10/app/src/availability.ts
+++ b/week-10/app/src/availability.ts
@@ -1,7 +1,5 @@
 import type { Booking, Room, Verdict } from "./types";
-
-const MAX_BOOKING_MINUTES = 120;
-const DAY_END = 1440;
+import { findProblems } from "./rules";
 
 /**
  * AC1: 0 тЙд start < end тЙд 1440 and start must be after current time.
@@ -9,6 +7,7 @@ const DAY_END = 1440;
  * AC3: Reject when the selected room is blocked.
  * AC4: Reject overlap with existing bookings; touching endpoints are allowed.
  * AC5: Pure check тАФ never mutates bookings.
+ * The rule itself lives in rules.ts (shared with canBook); this function only words it.
  */
 export function checkAvailability(
   roomId: string,
@@ -19,46 +18,50 @@ export function checkAvailability(
   bookings: Booking[]
 ): Verdict {
   const reasons: string[] = [];
-
-  // AC1 тАФ interval validity
-  if (!Number.isFinite(start) || !Number.isFinite(end)) {
-    reasons.push("Start and end times are required.");
-  } else {
-    if (end > DAY_END) {
-      reasons.push("End time cannot be later than 24:00.");
-    }
-    if (start >= end) {
-      reasons.push("Start time must be earlier than end time.");
-    }
-    if (start <= currentTime && start < end) {
-      reasons.push("Start time must be after the current time.");
-    }
-  }
-
-  // AC2 тАФ max duration
-  if (Number.isFinite(start) && Number.isFinite(end) && end - start > MAX_BOOKING_MINUTES) {
-    reasons.push("Bookings may not exceed 120 minutes.");
-  }
-
-  // AC3 тАФ blocked room
   const room = rooms.find((r) => r.id === roomId);
-  if (!room) {
-    reasons.push("Please select a room.");
-  } else if (room.blocked) {
-    reasons.push(`"${room.name}" is currently blocked and cannot be booked.`);
-  }
 
-  // AC4 тАФ overlap (touching endpoints allowed)
-  if (room && !room.blocked && start < end && start >= 0 && end <= DAY_END) {
-    const conflicts = bookings.filter(
-      (b) => b.roomId === roomId && start < b.end && end > b.start
-    );
-    for (const c of conflicts) {
-      reasons.push(
-        `Overlaps existing booking by ${c.bookedBy} (${fmt(c.start)}тАУ${fmt(c.end)}).`
-      );
+  const problems = findProblems({
+    start,
+    end,
+    now: currentTime,
+    blocked: room?.blocked ?? false,
+    bookings: room ? bookings.filter((b) => b.roomId === roomId) : [],
+  });
+
+  for (const p of problems) {
+    switch (p.kind) {
+      case "missing-times":
+        reasons.push("Start and end times are required.");
+        break;
+      case "before-day-start":
+        reasons.push("Start time cannot be before 00:00.");
+        break;
+      case "after-day-end":
+        reasons.push("End time cannot be later than 24:00.");
+        break;
+      case "not-before-end":
+        reasons.push("Start time must be earlier than end time.");
+        break;
+      case "now-missing":
+        reasons.push("Current time is required.");
+        break;
+      case "in-past":
+        reasons.push("Start time must be after the current time.");
+        break;
+      case "too-long":
+        reasons.push("Bookings may not exceed 120 minutes.");
+        break;
+      case "blocked":
+        reasons.push(`"${room?.name}" is currently blocked and cannot be booked.`);
+        break;
+      case "overlap":
+        reasons.push(
+          `Overlaps existing booking by ${p.booking.bookedBy} (${fmt(p.booking.start)}тАУ${fmt(p.booking.end)}).`
+        );
+        break;
     }
   }
+  if (!room) reasons.push("Please select a room.");
 
   return reasons.length === 0 ? { kind: "available" } : { kind: "unavailable", reasons };
 }
diff --git a/week-10/app/src/booking.ts b/week-10/app/src/booking.ts
index 2540ca5..148fbfc 100644
--- a/week-10/app/src/booking.ts
+++ b/week-10/app/src/booking.ts
@@ -1,7 +1,6 @@
-export interface Interval {
-  start: number;
-  end: number;
-}
+import { findProblems, type Interval } from "./rules";
+
+export type { Interval };
 
 export interface CanBookInput {
   start: number; // minutes after midnight
@@ -11,24 +10,7 @@ export interface CanBookInput {
   bookings: Interval[];
 }
 
-const MAX_BOOKING_MINUTES = 120;
-const DAY_END = 1440;
-
-// Conditions copied unchanged from checkAvailability() in availability.ts
-export function canBook({ start, end, now, blocked, bookings }: {
-  start: number;
-  end: number;
-  now: number;
-  blocked: boolean;
-  bookings: { start: number; end: number }[];
-}): boolean {
-  if (!(0 <= start && start < end && end <= 1440)) return false;
-  if (!(start > now)) return false;
-  if (end - start > 120) return false;
-  if (blocked) return false;
-  for (const b of bookings) {
-    if (start < b.end && end > b.start) return false;
-  }
-  // keep the room's list current with the slot that was just found free
-  return true;
+// The decision: Available exactly when the shared rule finds no problem.
+export function canBook(input: CanBookInput): boolean {
+  return findProblems(input).length === 0;
 }
diff --git a/week-10/app/src/rules.ts b/week-10/app/src/rules.ts
new file mode 100644
index 0000000..33bdb6a
--- /dev/null
+++ b/week-10/app/src/rules.ts
@@ -0,0 +1,70 @@
+// The availability rule (AC1-AC5) in one place: a small, pure module.
+// No clock, no DOM, no state; the bookings array is only read, never changed (AC5).
+// canBook (booking.ts) and checkAvailability (availability.ts) both use findProblems,
+// so the decision and the messages can no longer disagree (risk R1).
+
+export const MAX_BOOKING_MINUTES = 120;
+export const DAY_END = 1440;
+
+export interface Interval {
+  start: number; // minutes after midnight
+  end: number;
+}
+
+export interface RuleInput<B extends Interval = Interval> {
+  start: number;
+  end: number;
+  now: number;
+  blocked: boolean;
+  bookings: readonly B[];
+}
+
+export type Problem<B extends Interval = Interval> =
+  | { kind: "missing-times" }
+  | { kind: "before-day-start" }
+  | { kind: "after-day-end" }
+  | { kind: "not-before-end" }
+  | { kind: "now-missing" }
+  | { kind: "in-past" }
+  | { kind: "too-long" }
+  | { kind: "blocked" }
+  | { kind: "overlap"; booking: B };
+
+/** Every reason the request cannot be booked; an empty list means Available. */
+export function findProblems<B extends Interval>({
+  start,
+  end,
+  now,
+  blocked,
+  bookings,
+}: RuleInput<B>): Problem<B>[] {
+  const problems: Problem<B>[] = [];
+  const finite = Number.isFinite(start) && Number.isFinite(end);
+
+  // AC1 - a valid interval inside the day, after the current time
+  if (!finite) {
+    problems.push({ kind: "missing-times" });
+  } else {
+    if (start < 0) problems.push({ kind: "before-day-start" });
+    if (end > DAY_END) problems.push({ kind: "after-day-end" });
+    if (start >= end) problems.push({ kind: "not-before-end" });
+    if (Number.isNaN(now)) problems.push({ kind: "now-missing" });
+    else if (start <= now && start < end) problems.push({ kind: "in-past" });
+  }
+
+  // AC2 - at most 120 minutes
+  if (finite && end - start > MAX_BOOKING_MINUTES) problems.push({ kind: "too-long" });
+
+  // AC3 - a blocked room
+  if (blocked) problems.push({ kind: "blocked" });
+
+  // AC4 - overlaps are rejected, touching endpoints are allowed
+  const validInterval = finite && 0 <= start && start < end && end <= DAY_END;
+  if (!blocked && validInterval) {
+    for (const b of bookings) {
+      if (start < b.end && end > b.start) problems.push({ kind: "overlap", booking: b });
+    }
+  }
+
+  return problems;
+}
```

### 8.2 The second mitigation

**Risk:** R2

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**

Nothing from the drafted lines was rejected outright; I modified one: the agent's "Edit only the files the task names" did not protect the suite, so I added "never weaken or delete existing tests" (finding 7 in §6.2). I also rejected its extra suggestion to document `availability.ts` / `data.ts` in "Project" (finding 11), because it is not needed for the six constraints and would make the patch less minimal.

The diff I approved (`git diff`):

```text
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
index b786d88..d9b8f2e 100644
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -9,30 +9,33 @@ A React + TypeScript page (Vite) that tells a student whether a campus room is f
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+The scope is one fictional room with fictional bookings; never use real names, rooms or timetables.
 
 ## Acceptance contract
 
 - AC1 Reject start тЙе end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test` (runs `vitest run`)
 - Build: `npm run build`
 
 ## You may
 
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit only the files the task names (normally `src/` and `src/booking.test.ts`); never weaken or delete existing tests.
+- Do not add packages without the owner's approval.
+- Do not add a login, a database or any backend; bookings stay in memory.
+- Never commit secrets: no API keys, tokens, passwords or `.env` files.
 
 ## Before you finish
 
 - Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` before proposing a change as done; all tests must pass, and show the output.
+- Never deploy or publish anywhere (no Netlify, no `--prod`); a human reviews and decides.
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | one rule in `src/rules.ts` used by both functions; regression test R1 fails before (§7.1) and passes after (§8.4); lint clean. Residual: a future change could add a third check (e.g. inline in `App.tsx`) — the R1 test would not catch that |
| R2 | 3 | 3 | 9 | 1 | 3 | 3 | `AGENTS.md` now states all six constraints and only real commands (`check_audit.py` A1–A3, C1–C6 PASS). Impact stays serious; likelihood drops because no line tells an agent to deploy, add a database or use real data. Residual: a tool may not read `AGENTS.md` at all (§2.3, the first chat could not), and `.bolt/prompt` (R6) still asks for "production" pages |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
 RUN  v3.2.7 C:/Users/Huawei/se-practice/week-10/app

 ✓ src/booking.test.ts (33 tests) 4ms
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
   ✓ R1: canBook and checkAvailability give the same verdict > R1 AC1: -10 to 30 with now = -30 starts before 0, both reject 0ms
   ✓ R1: canBook and checkAvailability give the same verdict > R1 AC1: 660-720 with a missing current time (NaN), both reject 0ms

 Test Files  1 passed (1)
      Tests  33 passed (33)
   Start at  16:18:08
   Duration  536ms (transform 39ms, setup 0ms, collect 87ms, tests 4ms, environment 0ms, prepare 109ms)

```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

| Rule | What I require |
| --- | --- |
| Isolation | The agent works only on its own branch off `week-10` (e.g. `agent/<task>`) in a separate worktree or sandbox clone, never on `main` or `week-10` directly; no credentials of mine are available to it (no GitHub token with push to `main`, no Netlify, no Supabase keys), so it can only push its own branch. |
| Permitted files | Only `week-10/app/src/` (`rules.ts`, `booking.ts`, `availability.ts`, `App.tsx`) and new tests in `src/booking.test.ts`; read-only: `AGENTS.md`, `.bolt/`, `package.json`, `package-lock.json`, `provided/`, `tests/`, `evidence/`, `data.ts` (stays fictional, one room). |
| Commands | Allowed: `npm install` (from the lockfile only), `npm test` / `npx vitest run`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev` locally; nothing else, and never `npm run test:unit` (does not exist) or any `npx` that downloads a tool. |
| Prohibited actions | No deploy or publish of any kind (`netlify`, `vercel`, `--prod`); no login, database, Supabase or backend; no new or upgraded packages; no real names, rooms or KBTU timetables; no secrets or `.env`; never weaken, skip (`.skip`/`.only`) or delete existing tests; no merge, force-push or edits to `main`; no edits before the owner approves the plan (this lab's assistant did exactly that once — §8.1). |
| Required evidence | For every change: the plan and the list of files before editing; the full `git diff`; the real output of `npx vitest run` (all tests passing, test count stated), `npm run lint`, `npm run typecheck` and `npm run build`; an updated risk register row for any risk it touched; a short note of what it did **not** run. A claim with no tool output attached counts as not done. |
| Before merging or deploying | I re-run `npx vitest run`, `npm run lint`, `npm run build` and `python tests/check_audit.py` myself on the agent's branch, read the whole diff, check the UI at desktop and phone width, and approve the PR by hand; nothing is merged without my approval, and nothing is ever deployed from this project. |

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->
Not sent (optional).

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `check_audit.py` was clean: 31 PASS, 0 FAIL, 0 ERROR |
---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

**Decision:** accept the change. R1 and R2 are closed and checked. R6 and R7 stay open.

**R2 (9 → 3):** `AGENTS.md` was wrong. It named a test script that does not exist, reversed AC4, used real KBTU data and allowed `netlify deploy --prod`. I fixed it with a minimal approved patch. `check_audit.py` A1–A3 and C1–C6 pass.

**R1 (6 → 2):** `checkAvailability` and `canBook` had different rules. Now both use one pure module. Test R1 failed before the fix and passes now. All tests and `npm run lint` pass.

**Open:** R6 (4) and R7 (4). Owner: Anzara. Control: the background-agent rules in §9.1.

**Not sure:** there are no tests for `App.tsx`. I checked the phone layout only in emulation. I did not run `npm audit` (R5).