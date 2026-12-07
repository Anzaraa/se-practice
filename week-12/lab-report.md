# Week 12 — Lab report

**Name:** Anzara Nurbek
**Group:** SE-Monday, 16:00-19:00
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 49f1409 |
| Code-based stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Low-code builder | Google Sheets |
| Assistant (tool) | Claude |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | dea6366 |
| The availability function (file and name) | src/availability.ts, checkAvailability() (the rules are in src/rules.ts, findProblems()) |
| The booking data the page holds now | 7 fictional rooms (R1–R7, R2 and R6 blocked) and 8 bookings B1–B8 in src/data.ts; for room R1 "Allen Hall 101": B1 09:00–10:30 and B2 14:00–15:00 |
| The behaviour I expect, in one sentence | For a selected room, a start time, an end time and a current time, the page shows Available, or Unavailable with the reasons (past time, longer than 120 min, blocked room, overlap), and never changes the bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npx vitest run

 RUN  v3.2.7 C:/Users/Huawei/se-practice/week-12/app

 ✓ src/booking.test.ts (33 tests) 4ms
 ✓ src/explain.test.ts (14 tests) 66ms

 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  16:40:21
   Duration  972ms (transform 92ms, setup 0ms, collect 225ms, tests 70ms, environment 0ms, prepare 295ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The running Week 11 page at desktop width: the room selector, start, end and current-time fields, and the availability result, before any change.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to enter a start time and a duration for Room A-101 and see whether the room is free, with a clear reason if it is not, so that I can choose a time without disturbing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | start compared with the now field; start ≤ now gives past_time and "Choose a start time later than now." | formula compares the start cell with the now cell; result cell shows past_time and the message |
| SC2 | Duration must be greater than zero and at most 120 minutes. | duration field; not whole, ≤ 0 or end after 24:00 gives invalid_time; > 120 gives too_long | same checks in the formula, the same two codes |
| SC3 | Overlapping bookings are unavailable. | start < b.end and end > b.start against B1 and B2 gives overlap and names the booking | the same condition with COUNTIFS over the Bookings sheet gives overlap |
| SC4 | Blocked room is unavailable. | "Room blocked" checkbox; yes gives room_blocked | yes/no dropdown cell; yes gives room_blocked |
| SC5 | Display a clear decision without changing existing bookings. | result panel shows Available/Unavailable, the code and the message; the bookings list is a constant and never written | result cells show the decision; the Bookings sheet is only read, never written |
| SC6 | Invalid input receives understandable feedback. | each code has its own plain-English message under the form | a message cell next to the code |
 
### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, the same day | `<input type="time">` | cell `B2` on sheet "Checker", time format |
| `durationMinutes` | whole number of minutes | `<input type="number">` | cell `B3`, number |
| `roomBlocked` | yes / no | checkbox "Room blocked" | cell `B4`, dropdown yes / no |
| `now` | time HH:MM (09:00 in the tests) | `<input type="time">`, default 09:00 | cell `B5`, time format, 09:00 |
| `bookings` | fixed list: B1 10:00-11:00, B2 14:00-15:00 (Room A-101), never changed | constant array in `src/data.ts`, shown as a list on the page | sheet "Bookings", two rows B1 and B2 (read only) |
| `isAvailable` | true / false | text in the result panel | cell `B7`, TRUE / FALSE (formula) |
| `reasonCode` | one of: invalid_time, past_time, too_long, room_blocked, overlap, available | text in the result panel | cell `B8` (formula) |
| `message` | a clear sentence for the student | text in the result panel | cell `B9` (formula) |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
