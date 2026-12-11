# Week 13 — Lab report

**Name:** Anzara Nurbek
**Group:** SE-Monday, 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 7995e97 |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | npm test |
| My GitHub username | Anzaraa |
| My reviewer's GitHub username (reviews my PR) | elizat-nurdymbek |
| The classmate whose PR I review (GitHub username) | elizat-nurdymbek |
| AI chat for Parts 7–8 (tool) | Claude (claude.ai) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | npm install (in week-13/app, Node.js 18+) |
| Test command in `app/README.md` | npm test |
| What `app/.gitignore` excludes | .env, node_modules, dist, dist-ssr, *.local, log files, editor folders (.vscode, .idea) |

The output of `git check-ignore -v week-13/app/.env week-13/app/node_modules`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:23:.env  week-13/app/.env
week-13/app/.gitignore:9:node_modules   week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/Users/Huawei/se-practice/week-13/app


 ✓ src/contract/contract.test.ts (18 tests) 3ms
 ✓ src/booking.test.ts (33 tests) 4ms
 ✓ src/explain.test.ts (14 tests) 59ms

 Test Files  3 passed (3)
      Tests  65 passed (65)
   Start at  18:18:04
   Duration  1.01s (transform 210ms, setup 0ms, collect 392ms, tests 66ms, environment 0ms, prepare 392ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #19 | #20 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 + 121 min the page shows `too_long` and "A booking can last at most 120 minutes." It does not say what was entered or what to do. | No test pins the 121-minute message; the old test only checks the code `too_long`. |
| Expected behaviour | Reason code stays `too_long`; the message says the 120-minute limit, the entered duration (121) and what to do. Nothing else changes. | A test in src/contract/contract.test.ts that fails if the reason code or the message for 11:30 + 121 min changes. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 still `too_long`, 120 still `available`); AC6 invalid inputs show understandable feedback (names 121, the limit and what to do); AC5 result is clear; bookings remain unchanged. | C3: 11:30 + 121 min -> `too_long` and the message names 121 and 120; C2: 11:30 + 120 min -> still `available`; the whole suite passes. |
| Owner (assignee) | Anzaraa | Anzaraa |
| Labels | enhancement | enhancement |
| Status (board column or open / closed) | closed (fixed by PR #21) | closed (fixed by PR #21) |
| Linked to | #20, PR #21 | #19 (Related to #19), PR #21 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
evidence/issues.png shows the issue list of Anzaraa/se-practice with #19 and #20 open, both
assigned to Anzaraa and labelled enhancement.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 (baseline commit 7995e97) |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 94c6cf7 | Explain the 120-minute limit for long requests (#19) | #19 |
| ed5b43f | Add C3 regression test for the 121-minute message (#20) | #20 |
| eacdf03 | Remove redundant toContain checks from the C3 test (#20) | #20 |
| c185dc3 | Test that the too_long message uses the entered duration (#20) | #20 |
| a9f1a2b | Drop the split-the-booking advice from the too_long message (#19) | #19 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| app/src/contract/decide.ts | only the `too_long` message string (line 53); the rules, their order and B1/B2 unchanged | #19 |
| app/src/contract/contract.test.ts | new tests "C3: 121 minutes is too_long and says the limit", "C2: 120 minutes is still available" and, after review, "C3b: 150 minutes is too_long and names 150, not a fixed 121" | #20 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | too_long · A booking can last at most 120 minutes. |
| After (branch) | too_long · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time · Enter a whole duration of at least 1 minute that ends by 24:00, and valid start and current times. | invalid_time · Enter a whole duration of at least 1 minute that ends by 24:00, and valid start and current times. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | available | available · Room A-101 is available 11:30-13:30. | available · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | too_long, with the new message | too_long · A booking can last at most 120 minutes. | too_long · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap · Overlaps the booking 10:00-11:00. | overlap · Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked · Room A-101 is blocked. | room_blocked · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | available | available · Room A-101 is available 13:00-14:00. | available · Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1–C6, then look at the bookings | unchanged | unchanged · B1 10:00–11:00 and B2 14:00–15:00 still listed | unchanged · B1 10:00–11:00 and B2 14:00–15:00 still listed | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
app/src/contract/contract.test.ts, "C3: 121 minutes is too_long and says the limit" (plus "C2: 120 minutes is still available" and "C3b: 150 minutes is too_long and names 150, not a fixed 121")

The test command and its **real** output on the branch:

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v3.2.7 C:/Users/Huawei/se-practice/week-13/app


 ✓ src/contract/contract.test.ts (21 tests) 3ms
 ✓ src/booking.test.ts (33 tests) 4ms
 ✓ src/explain.test.ts (14 tests) 63ms

 Test Files  3 passed (3)
      Tests  68 passed (68)
   Start at  20:33:35
   Duration  685ms (transform 149ms, setup 0ms, collect 327ms, tests 70ms, environment 0ms, prepare 353ms)
```

(Run at a9f1a2b, the last commit of the branch, after the three review fixes. The first run on the
branch, at ed5b43f, gave 67 passed.)

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
before.png: the baseline page (commit 7995e97) with now 09:00, start 11:30, 121 min: Unavailable,
`too_long`, "A booking can last at most 120 minutes.", bookings B1 and B2 listed.
after.png: the same request on fix/duration-feedback after the review (a9f1a2b): still Unavailable and
`too_long`, with "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less."; B1 and B2 unchanged.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Anzaraa/se-practice/pull/21 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for a 121-minute request |
| Issues linked | #19, #20 |

The description as it stands on GitHub, pasted:

```text
## Problem
Closes the work of #19 and #20.
For 11:30 + 121 min the page showed `too_long` with "A booking can last at most 120 minutes." — it did not say what was entered or what to do (#19). No test pinned this message (#20).

## Changed files
- `week-13/app/src/contract/decide.ts` — only the `too_long` message changed (now names the entered duration, the 120-minute limit and what to do). Rules, their order and bookings B1/B2 are unchanged.
- `week-13/app/src/contract/contract.test.ts` — new tests "C3: 121 minutes is too_long and says the limit" and "C2: 120 minutes is still available".

## Test evidence
- `npm test`: 3 files, 67 passed (baseline 65 passed; +2 new tests).
- C1–C7 run on the baseline (7995e97) and on this branch: every reason code is the same before and after (invalid_time, available, too_long, overlap, room_blocked, available, bookings unchanged). Only C3's message changed.
- Before / after screenshots below.

## Risks
- Low: one message string changed; no rule or data changed.
- The message uses the parsed duration, so it is always a whole number of minutes (non-numbers become `invalid_time` before this rule).
- Other tests or UI text that compared the old sentence exactly would break — none found (suite passes).
(before.png and after.png attached as images)
```

Note: the description was written before the review. After the review the message no longer says
"or split the booking" and the suite has 68 tests (a9f1a2b).

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | elizat-nurdymbek |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | (decide.ts) The message says "or split the booking". Can a student really book 121 minutes as two bookings? Maybe the second part overlaps another booking. Is this advice always correct? | You're right: splitting is not always possible, the second part can overlap another booking (e.g. B2 14:00-15:00), so the advice could mislead. I removed it. The message is now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less." C3 and C3b were updated; npm test: 68 passed. | yes - a9f1a2b removed "or split the booking" from decide.ts and both tests |
| 2 | (contract.test.ts, line 86) The test checks only 121. Did you try another value like 150, to be sure the message shows the entered number and not a fixed 121? | Good point: with only 121 a hard-coded "121 minutes" would also pass. I added test C3b: 11:30 + 150 min -> too_long, and the message starts with "150 minutes is too long". npm test: 68 passed. | yes - c185dc3 added test C3b (11:30 + 150 min) |
| 3 | (contract.test.ts) toBe already checks the full message, so are the two toContain lines needed? | You're right: toBe already pins the whole sentence, so the two toContain lines could never fail on their own. I removed them in the latest commit. The test still checks too_long and the exact message, which names 121 and the 120 limit. npm test: 67 passed. | yes - eacdf03 removed the two toContain lines |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->
Approve: my three comments are fixed, only the too_long message changed, and all 68 tests pass.

(Her first review, at ed5b43f, was "Comment": "I read the diff and left some questions about the message and
the tests. Please answer them before I approve." She approved at a9f1a2b.)

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/elizat-nurdymbek/se-practice/pull/20 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | (availability.ts, line 89) Instead of creating the result and then mutating it with failed.message = ..., could result() accept an optional message argument? Mutating the returned object is risky if result() ever returns a shared or frozen object, and it makes the code harder to follow. | Good idea. Now result() creates a new object every time, so changing the message is safe. I did not change it, because I want to keep this PR small. | no - the author kept the PR small |
| 2 | (availability.ts, line 92) The limit 120 is hardcoded in the message text. If the max duration changes (e.g. to 90), the validation and the message can get out of sync. Could we build the message from the same constant the validation uses, like MAX_DURATION_MINUTES? | I agree, this is a risk. I wrote it in the PR description. A constant like MAX_DURATION_MINUTES needs changes in the validation too, so I will leave it for a next task. | no - recorded as a risk in the PR description, left for a next task |
| 3 | (duration-message.test.ts, line 17) This test checks reasonCode only. Should it also assert that result.message is undefined (or absent) for a valid 120-minute booking, so we know the too_long message doesn't leak into successful results? | The message is not undefined for a valid booking, it is the "available" message. I added a check for this exact text in commit 943b5fd. | yes - 943b5fd checks the available message for 120 minutes |
| 4 | (duration-message.test.ts, line 17) The tests cover 120 and 121, which is a good boundary check. Would it make sense to add a case for an invalid input that should fail earlier (e.g. SC1/SC2 from the comment in the source), to confirm that validation order is preserved and the too_long message only appears for too_long? | Good point. I added a test: a past time with 121 minutes still returns past_time. Commit 943b5fd. | yes - 943b5fd adds past time + 121 min -> past_time |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->
Approve: the change is small and correct, and my comments are non-blocking suggestions about the hardcoded limit and an extra test case.

(The author merged the PR into week-13 as 5757898 after commit 943b5fd.)

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Diff: week-13/evidence/fix.diff in Anzaraa/se-practice (branch week-13), the PR https://github.com/Anzaraa/se-practice/pull/21
```

The answer, unedited:

```text
Simulated AI review of PR #21 (read-only, no files changed)
Diff reviewed: week-13/evidence/fix.diff (2 files). The line numbers are from branch fix/duration-feedback.

Reviewer 1 — Security (permissions, secrets, input risks)

S1 | src/contract/decide.ts:53 | low | The message now interpolates user-influenced input (v.durationMinutes). Evidence that the risk is contained: (a) validate.ts turns any value that is not a positive whole number into invalid_time before this rule runs, so only an integer can reach line 53; (b) ContractChecker.tsx:78 renders {result.message} as React text, not HTML, so no markup is interpreted. To confirm, enter <img src=x onerror=alert(1)> as the duration: it should give invalid_time and nothing should run.
S2 | whole diff | low (info) | No permissions, secrets, keys, .env, network calls or dependency changes. The diff touches only two files in app/src/contract/.

Reviewer 2 — Performance (unnecessary work, regressions)

P1 | src/contract/decide.ts:51-58 | low | The messages object builds all five template strings on every call, now including a longer too_long string, although only one of them is used. The cost is negligible for one request. This was not introduced by the PR, which only lengthens one string.
P2 | src/contract/decide.ts:31-36 | low (info) | No behavioural regression is visible: decide() (the rules and their order) is outside the diff, and line 32 still uses durationMinutes > MAX_DURATION, so 120 stays available and 121 stays too_long.

Reviewer 3 — Tests (missing cases, weak assertions)

T1 | src/contract/contract.test.ts:84-85 | low | These assertions are redundant: toBe(...) on line 81 already fixes the exact string, so the two toContain checks can never fail on their own. An exact-string test is also brittle, because any rewording breaks it even when the meaning stays correct.
T2 | src/contract/contract.test.ts:76-86 | medium | A case is missing. Only 121 is tested, so a hard-coded "121 minutes…" in decide.ts would also pass. A second too-long value, such as 11:30 + 200 (ends 14:50, still inside the day), would show that the message uses the entered duration.
T3 | src/contract/contract.test.ts:76 | low | The suite does not show where the new message stops applying. A duration that ends after 24:00 (e.g. 11:30 + 800) is invalid_time, not too_long, so the new message appears only for 121 up to the end of the day. No test documents this.
T4 | src/contract/contract.test.ts:75-76 | low (style) | There is no blank line between the closing }); of the previous describe and the new describe. This only affects readability.

Summary: no high-severity findings. The most useful change would be T2, adding a test with a second too-long duration.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S1: the message now contains user input (the duration); the risk is contained by validation and text rendering | app/src/contract/decide.ts:53 | low | confirmed | I read validate.ts: a duration that is not a whole number above 0 returns invalid_time before line 53; ContractChecker.tsx:78 shows {result.message} as React text. The existing test "hostile or bad duration <img src=x onerror=alert(1)> -> invalid_time" passes in npm test (68 passed). |
| performance | P2: no behavioural regression; decide() and the rule order are outside the diff | app/src/contract/decide.ts:32 | low | confirmed | fix.diff changes only line 53 of decide.ts; line 32 still says durationMinutes > MAX_DURATION. C2 (120 min) is available and C3 (121) too_long both before and after (5.1), and test "C2: 120 minutes is still available" passes. |
| tests | T1: toBe already fixes the exact string, so the two toContain checks are redundant | app/src/contract/contract.test.ts:84-85 | low | confirmed | toBe on line 81 compares the whole sentence, so toContain("121") and toContain("120") could never fail alone. My reviewer asked the same (comment 3); I removed them in eacdf03 and the suite still passes (67, then 68). |
| tests | T2: only 121 was tested, so a hard-coded "121 minutes" would also pass | app/src/contract/contract.test.ts:76-86 | medium | confirmed | At ed5b43f the only too_long test used 121. My reviewer asked the same (comment 2). I added C3b (11:30 + 150 min) in c185dc3; it checks the message starts with "150 minutes", and it passes. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files: week-13/app/src/contract/decide.ts, week-13/app/src/contract/validate.ts, week-13/app/src/contract/data.ts, week-13/app/src/contract/contract.test.ts, week-13/app/src/ContractChecker.tsx, week-13/app/package.json
Test command: cd week-13/app && npm test
```

The answer, unedited:

```text
Background-agent task: 121-minute validation test (Issue #20)

Goal
Add a regression test that pins the behaviour for a 121-minute request: 11:30 + 121 min with now 09:00 must give too_long with a message that names the 120-minute limit. 11:30 + 120 min must stay available. The booking rules and the message text are not to be changed.

Branch and isolation
- Create a new branch from week-13, e.g. agent/c3-regression-test. Never commit to week-13 or main.
- Work in a disposable sandbox (a fresh clone or container) with no access to your machine, accounts or other repositories.

Test data
Use only the fictional contract data already in data.ts: Room A-101, B1 10:00–11:00, B2 14:00–15:00, now 09:00. Do not add real names, e-mails or any personal data.

Allowed actions
- Inspect: read any file under week-13/app/.
- Edit: only week-13/app/src/contract/contract.test.ts. Add test cases there; do not delete or weaken existing ones.
- Run: cd week-13/app && npm test (with npm ci first if node_modules is missing), plus read-only git commands (git status, git diff, git log).

Not allowed
- Editing decide.ts, validate.ts, data.ts, ContractChecker.tsx or package.json. If a test fails because of production code, stop and report the failure instead of fixing it.
- Adding or upgrading dependencies.
- Network access beyond the package registry for npm ci.
- Reading or writing secrets or .env files.
- Pushing to week-13 or main, merging, deploying, or changing repository settings.

Limits
- At most 20 minutes of runtime and 5 test runs.
- At most 1 file changed and about 40 added lines.
- Stop early and report if the limits are reached.

Must return
1. The branch name.
2. git diff week-13...HEAD, the whole diff.
3. The full, unedited output of npm test on the branch.
4. A PR description (base week-13) with the headings ## Problem (referencing #20), ## Changed files, ## Test evidence and ## Risks.

Approval and merge
The agent opens the PR but never merges it. A human reviewer (a classmate) reads the diff and the test output and approves. Only then does the author merge into week-13. No deployment.

Rollback
Before merge, close the PR and delete the agent branch. After merge, git revert <merge commit> on week-13 via a new PR.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #20 - add a regression test for 11:30 + 121 min (now 09:00): reason code `too_long` and the exact new message naming 121 and the 120 limit; 11:30 + 120 min stays `available`; a second too-long value (150) proves the message uses the entered duration. No production code changes. |
| Allowed files | read: everything under week-13/app/; edit: only week-13/app/src/contract/contract.test.ts (add tests, never delete or weaken existing ones) |
| Allowed commands | `cd week-13/app && npm test`; `git status`, `git diff`, `git log`; `git add`/`git commit` on its own branch; `git push` of that branch only |
| Runtime limit | 20 minutes and at most 5 test runs; at most 1 file and about 40 added lines; stop and report when a limit is reached |
| Sandbox | a disposable container with a fresh clone of se-practice on a new branch agent/c3-regression-test made from week-13, node_modules already installed, no network access, no access to my computer or other repositories, fictional data from data.ts only |
| Forbidden | secrets, .env files or tokens; production access; deployment; network access (changed from the AI's answer, which allowed npm ci from the registry); new or upgraded dependencies; editing decide.ts, validate.ts, data.ts, ContractChecker.tsx or package.json; a direct push or merge into main or week-13; changing repository settings; real names or personal data |
| Must return | the branch name, the whole diff (`git diff week-13...HEAD`), the full unedited `npm test` output, and a pull request into week-13 with ## Problem (#20), ## Changed files, ## Test evidence, ## Risks |
| Human approval | a classmate reviewer (elizat-nurdymbek) reads the diff and the test log and approves on GitHub; only then I (Anzaraa, the author) merge into week-13; the agent never merges |
| Rollback | before merge: close the PR and delete agent/c3-regression-test; after merge: `git revert -m 1 <merge commit>` on a new branch and merge the revert through a reviewed PR into week-13 |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #19 and #20 have current/expected behaviour and acceptance criteria; #20 says "Related to #19"; PR #21's Problem section names #19 and #20; every commit message references #19 or #20 |
| Diff is focused; no secrets or unrelated changes | yes | evidence/fix.diff: 2 files in app/src/contract/ (decide.ts: 1 line, the too_long message; contract.test.ts: new tests only); no .env, keys or dependency changes; rules and B1/B2 untouched |
| Required tests pass and evidence is visible | yes | npm test at a9f1a2b: 3 files, 68 passed (§5.2); C1–C7 before and after with the same reason codes (§5.1); before.png and after.png in the PR and in evidence/ |
| Reviewer questions are answered | yes | all 3 comments of elizat-nurdymbek answered on the PR and fixed in eacdf03, c185dc3 and a9f1a2b (§7.1); evidence/pr-review.png |
| Human reviewer approves before merge | yes | elizat-nurdymbek approved at a9f1a2b ("Approve: my three comments are fixed, only the too_long message changed, and all 68 tests pass."), then I merged; evidence/pr-approval.png, pr-merged.png |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | b55b710 (Merge pull request #21 from Anzaraa/fix/duration-feedback) |
| Blocker and next step (if NO MERGE) | none - every gate is yes |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 209f95a (HEAD -> week-13, origin/week-13) week-13: evidence after review - after.png, PR screenshots, fix.diff
*   b55b710 Merge pull request #21 from Anzaraa/fix/duration-feedback
|\
| * a9f1a2b (origin/fix/duration-feedback, fix/duration-feedback) Drop the split-the-booking advice from the too_long message (#19)
| * c185dc3 Test that the too_long message uses the entered duration (#20)
| * eacdf03 Remove redundant toContain checks from the C3 test (#20)
| * ed5b43f Add C3 regression test for the 121-minute message (#20)
| * 94c6cf7 Explain the 120-minute limit for long requests (#19)
* | dcb9190 week-13: evidence - issues, before/after, fix.diff
|/
* 7995e97 week-13: baseline with README and .gitignore
* dea6366 (origin/main, origin/HEAD, main) Update README.md
* d247054 Update README.md
* 092502b Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #19, #20 |
| Branch | fix/duration-feedback (from week-13 at 7995e97) |
| Commit IDs | 94c6cf7, ed5b43f, eacdf03, c185dc3, a9f1a2b; merge b55b710 |
| Pull request | #21 https://github.com/Anzaraa/se-practice/pull/21 (fix/duration-feedback -> week-13) |
| Reviewer | elizat-nurdymbek (3 comments, approved at a9f1a2b) |
| Test result | npm test: 68 passed (3 files); C1–C7: 7 PASS, reason codes unchanged |
| Final merge status | merged into week-13 as b55b710; issues #19 and #20 closed by hand with a comment naming PR #21 |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
The most useful comment on my PR #21 was Elizat's question about "or split the booking." I added that advice to be helpful, but it could confuse a student. The second half of a split booking can overlap an existing one, such as B2 14:00–15:00, so the app would suggest something it would then reject. I removed it. Her second point showed a weakness in C3: it only checked 121, so a hard-coded "121 minutes" would also pass. Adding C3b with 150 proves that the message uses the duration the student entered. When I reviewed Elizat's PR #20, I noticed that the limit 120 was hardcoded in her message, so I made sure mine uses MAX_DURATION instead. An AI reviewing code it helped write tends to share the same assumptions, so it rarely questions them. A human reviewer asks what the user will actually see.

