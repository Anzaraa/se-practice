# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | Claude |
| Assistant model | Claude Opus 5.5 |
| Starting point | week-08 |
| Baseline commit | 5a0a2b7 |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | local, Windows, Git Bash (MINGW64), Node/npm 11.20.0 |

### 1.1 Baseline run

<!-- Before you change anything: run the tests of your starting point inside app/ and paste the
     REAL output. No tests yet (starter, sis-03)? Paste the run anyway: Vitest prints
     "No test files found". That is your honest "original" number, 0/0. -->

```text
 RUN  v3.2.7 C:/Users/Huawei/se-practice/sis-04/app

 ✓ src/booking.test.ts (31 tests) 3ms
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
   Start at  21:25:05
   Duration  559ms (transform 41ms, setup 0ms, collect 61ms, tests 3ms, environment 0ms, prepare 135ms)
```

## 2. Context for the assistant

### 2.1 Repository map

<!-- The concise map you gave the assistant: the files that matter and one line each on what
     they do. A tree is fine:  src/App.tsx — the page, holds the rooms and the form … -->

```text
sis-04/app/
├── src/main.tsx          React entry point, renders <App/>
├── src/App.tsx           the whole page: RoomCard and VerdictPanel components, form state,
│                         current time from the system clock (nowMinutes), "toggle blocked"
│                         button, filters BOOKINGS by roomId, calls checkAvailability()
│                         for messages and canBook() for the decision
├── src/availability.ts   checkAvailability(): AC1-AC4 again, with user-facing reasons;
│                         fmt() and parseTime() time helpers
├── src/booking.ts        canBook({start,end,now,blocked,bookings}): the AC1-AC5 decision
├── src/booking.test.ts   31 Vitest tests for canBook (T01-T14, AC5, X1-X2, B1-B11, BUG-A/B)
├── src/data.ts           ROOMS (7 rooms: id, name, building, capacity, blocked)
│                         and BOOKINGS (8 bookings, each with a roomId)
├── src/types.ts          Room, Booking, IntervalCheck, Verdict types
├── src/index.css         Tailwind styles
├── package.json, vite.config.ts, tsconfig*.json, tailwind/postcss/eslint configs
└── .bolt/                files from the Bolt.new project generator
```

### 2.2 The context message as sent

```text
I am extending a small React + TypeScript app (Vite, Vitest) for a university assignment.
Please analyse it. Do NOT write code and do NOT propose a full rewrite.

REPOSITORY MAP (sis-04/app/)
- src/main.tsx - React entry point, renders <App/>
- src/App.tsx - the whole page: RoomCard and VerdictPanel components, form state, current
  time from the system clock (nowMinutes), "toggle blocked" button, filters BOOKINGS by
  roomId, calls checkAvailability() for messages and canBook() for the decision
- src/availability.ts - checkAvailability(): AC1-AC4 again, with user-facing reasons;
  fmt() and parseTime() time helpers
- src/booking.ts - canBook({start,end,now,blocked,bookings}): the AC1-AC5 decision
- src/booking.test.ts - 31 Vitest tests for canBook, all passing
- src/data.ts - ROOMS (7 rooms: id, name, building, capacity, blocked) and BOOKINGS
  (8 bookings, each with a roomId)
- src/types.ts - Room, Booking, IntervalCheck, Verdict types

EXISTING REQUIREMENTS - must keep their meaning:
AC1 Reject start >= end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

NEW FEATURE - a catalog of at least 4 fictional rooms, each with id, name, capacity,
equipment list, blocked status and its own bookings:
F1 Capacity filter: room capacity >= requested attendees.
F2 Equipment filter: the room must contain ALL selected items.
F3 A blocked room cannot be reported as available.
F4 Show a clear empty state when no rooms match.
F5 Changing the selected room must refresh the result; the check must use THAT room's
   bookings, not another room's data.

FIXED TARGET LAYOUT (names cannot change):
- src/rooms.ts: type Room = { id, name, capacity, equipment, blocked, bookings }; const ROOMS
- src/filter.ts: filterRooms(rooms, { attendees, equipment }): Room[]
- src/booking.ts: canBook stays UNCHANGED; add checkRoom(rooms, roomId, { start, end, now })
  that calls canBook with the chosen room's blocked and bookings
- App.tsx and components only import these; no room data and no rule of their own

CONSTRAINTS: no login, payments, live APIs, database or browser storage. Fictional data only.

WHAT I NEED:
1. At least 3 maintainability risks in the current code, each with the file and function
   where it is, and what in the code shows it.
2. A numbered plan of small, safe steps (one change at a time, tests run after each),
   smallest and safest first.
No code yet.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | AC1–AC4 are decided twice and the two versions already differ | `src/availability.ts` `checkAvailability()` and `src/booking.ts` `canBook()` | Both check end ≤ 1440, start > now, 120 min, blocked and overlap. `checkAvailability` has no `start >= 0` check, `canBook` has; `App.tsx` hides the gap with a fallback reason "This interval cannot be booked.". `MAX_BOOKING_MINUTES` and `DAY_END` are declared in both files, and `canBook` ignores its own and uses the literals 120 and 1440 | High |
| 2 | The UI chooses a room's bookings, in three places | `src/App.tsx` `verdict` useMemo and `roomBookings` useMemo; `src/availability.ts` `checkAvailability()` | `BOOKINGS.filter((b) => b.roomId === roomId)` appears twice in App.tsx and `b.roomId === roomId` once more in checkAvailability; F5 is only correct while all three copies agree | High |
| 3 | The Room model cannot hold the catalog | `src/types.ts` `Room`, `src/data.ts` `ROOMS` / `BOOKINGS` | Room has id, name, building, capacity, blocked: no `equipment` (F2 impossible) and no `bookings`; bookings live in a separate list joined only by the `roomId` string | High |
| 4 | The page holds room data and lets the user change a rule input | `src/App.tsx` `useState(INITIAL_ROOMS)`, `toggleBlock()` | The page copies ROOMS into its own state and a button flips `blocked`; F3 should come from the catalog, and the UI should hold no room data | Medium |
| 5 | The current time comes from the system clock | `src/App.tsx` `nowMinutes()` | `new Date()` sets the default "Current time", so results and screenshots depend on when the page is opened; the scenario asks for a fixed current time | Medium |
| 6 | Time helpers live in the rules module | `src/availability.ts` `fmt()`, `parseTime()` | App.tsx imports them from availability.ts, so that file cannot be slimmed down without touching the UI | Low |

### 3.2 Improvement plan — before editing

1. Baseline recorded: commit 5a0a2b7, 31/31 tests pass. `canBook` is never edited from here on.
2. Add `src/rooms.ts`: the new Room type (id, name, capacity, equipment, blocked, bookings) and ROOMS — the 7 existing rooms with equipment added and their own bookings nested. Nothing imports it yet. Run the suite.
3. Add `src/filter.ts` test-first: F1, B5, B6, F2 (all items, not any), F4 (empty result). Run the suite.
4. Add `checkRoom` to `src/booking.ts` test-first, below `canBook`: F3, F5 (two rooms, same times, different results), unknown id → false, AC5 (rooms unchanged), INT. Run the suite.
5. Switch App.tsx to ROOMS from rooms.ts and `checkRoom` for the decision; remove the two `BOOKINGS.filter` copies (risk 2). Run the suite.
6. Let availability.ts only explain: it receives the chosen Room and uses its bookings, so the third roomId filter goes (risks 1, 2). Run the suite.
7. Move `fmt` / `parseTime` to `src/time.ts` (risk 6). Run the suite.
8. Add attendees + equipment filter controls and the empty state; move RoomCard and VerdictPanel into components; remove the blocked toggle and use a fixed default current time (risks 4, 5). Run the suite.
9. Delete `data.ts` and unused types once nothing imports them; run the suite and `npx tsc --noEmit`.
10. Screenshots, diagrams, final run; check with `git diff 5a0a2b7 -- sis-04/app/src/booking.ts` that `canBook` is unchanged.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| Plan step 4: "Add simple data tests: ids are unique, every booking has start < end, and no room has overlapping bookings" (testing the page's ROOMS) | Rejected | README §9 requires a fixed catalog inside the test file, not the page's ROOMS, so a change to the demo data cannot change a result. My F1–F5 and INT tests use their own small catalog; ROOMS is demo data and is checked by the screenshots instead |

## 4. Feature extension (Task 2)

### 4.1 What I added

Catalog: `src/rooms.ts` holds 7 fictional rooms (the same 7 rooms as the old `data.ts`), each with id, name, capacity, equipment, blocked and its own `bookings` — the 8 old bookings were moved into their rooms. Equipment items: projector, whiteboard, computers, video-conference. Two rooms are blocked (R2 Allen Hall 102, R6 Cass Library Quiet Room).

On the page: an "Attendees" number field and one toggle chip per equipment item (the list is built from ROOMS). The room list shows only what `filterRooms` returns, with "N of 7 match" in the heading. Blocked rooms stay in the list with a "Blocked" badge and are never Available (F3).

Empty state (F4): a yellow box "No rooms match these requirements. No room seats 60 people. Try fewer attendees or less equipment." with a "Clear filters" button.

Room change (F5): the result is not stored; it is computed on every render from the selected room id with `checkRoom(ROOMS, id, request)`. Clicking another room immediately shows that room's result and schedule, and if the filter hides the selected room the page says "The room you selected no longer matches the filter" instead of keeping the old result.

Also: the current time now defaults to a fixed 09:00 (editable) instead of the system clock, and the "toggle blocked" button was removed (risks 4 and 5).

### 4.2 Demonstration

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Attendees 30, projector + whiteboard selected: 3 of 7 match — Allen Hall 101 (40 seats), Allen Hall 102 (30 seats, Blocked, kept with its badge; capacity 30 = 30 is included, B5) and Bexar Lab 310 (50). Bexar Lab 220 (25 seats) is filtered out by F1 |
| `evidence/filter-empty.png` | Attendees 60, no equipment: "0 of 7 match" and the F4 empty state "No rooms match these requirements. No room seats 60 people." with a Clear filters button |
| `evidence/switch-a.png` | Filters cleared, current time 09:00, start 10:00, end 11:00, Allen Hall 101 selected: Unavailable, "Overlaps the existing booking 09:00-10:30"; its schedule shows 09:00–10:30 and 14:00–15:00 |
| `evidence/switch-b.png` | The same times (09:00, 10:00–11:00), Bexar Lab 220 selected: Available. Its schedule shows 11:00–12:00, so 10:00–11:00 only touches it (AC4) — same request, another room, a different result (F5) |
| `evidence/narrow.png` | The page in a narrow, phone-width Chrome window in portrait: filter, room cards and the Available result for Bexar Lab 220 in one column, readable without horizontal scrolling (AC6) |

## 5. Refactoring (Task 3)


### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Data only: the `Room` type and the `ROOMS` catalog (7 rooms, each with its own bookings) |
| `src/booking.ts` | Booking rules: `canBook` (AC1–AC5, unchanged since the baseline), `checkRoom` (finds the chosen room, calls canBook with its blocked and bookings: F3, F5), `explainRoom` (words the reasons for the page, decides nothing) |
| `src/filter.ts` | `filterRooms`: capacity >= attendees (F1) and ALL selected equipment (F2) |
| `src/time.ts` | `fmt` and `parseTime`, moved unchanged out of availability.ts |
| `src/App.tsx` | Page state (attendees, equipment, selected id, times); calls filterRooms / checkRoom / explainRoom; empty state (F4) |
| `src/components/FilterPanel.tsx` | Attendees field and equipment chips |
| `src/components/RoomCard.tsx` | One room: name, seats or Blocked badge, equipment |
| `src/components/RoomSchedule.tsx` | The selected room's own bookings, sorted on a copy |
| `src/components/TimeField.tsx` | One labelled time input (used three times) |
| `src/components/VerdictPanel.tsx` | Shows Available / Unavailable and the reasons |

### 5.2 Design decisions

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Blocked rooms stay in the filtered list with a "Blocked" badge | Hide blocked rooms inside `filterRooms` | F3 is decided in one place, `checkRoom`, so `filterRooms` stays only F1 + F2 and its tests (F1 expects blocked room C in the result) stay simple; the user also sees why a matching room cannot be used |
| Reasons come from `explainRoom` in booking.ts, which asks `canBook` about each booking separately for the overlap message | Keep `checkAvailability()` in availability.ts for the messages, as the assistant's plan step 7 suggested | Risk 1: availability.ts was a second copy of AC1–AC4 and already differed (no `start >= 0`). The checker's A5 also fails while a non-rule file repeats `start < b.end`. The AC6 test "no reason exactly when checkRoom says available" guards the wording against the decision |
| The result is computed on every render from the selected room id, never stored in state | Store the last result in `useState` and update it on "Check" | F5: a stored result can stay from the previous room; computing it from `roomId` cannot. switch-a / switch-b show the change without pressing anything |
| Removed the "toggle blocked" button; current time defaults to 09:00 | Keep both from week-08 | Risk 4: blocked is room data and belongs to the catalog, not to the page. Risk 5: a clock-based default made results depend on when the page was opened |

### 5.3 Duplication removed

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| `src/availability.ts` `checkAvailability()` — AC1–AC4 decided a second time next to `canBook()` | Deleted; the decision is only `canBook` (via `checkRoom`), wording is `explainRoom` in `src/booking.ts` |
| `src/App.tsx` `verdict` useMemo — `BOOKINGS.filter((b) => b.roomId === roomId)` | `checkRoom` reads `room.bookings` in `src/booking.ts` |
| `src/App.tsx` `roomBookings` useMemo — the same `BOOKINGS.filter(... roomId)` | `src/components/RoomSchedule.tsx` reads `room.bookings` |
| `src/availability.ts` `checkAvailability()` — `b.roomId === roomId` in the conflicts filter | Gone; bookings are nested in each room in `src/rooms.ts` |
| `MAX_BOOKING_MINUTES` and `DAY_END` declared in both availability.ts and booking.ts | Only in `src/booking.ts` |
| `src/App.tsx` — three identical `<label><span><Clock/>…</span><input type="time" className=…/>` blocks (Current time, Start, End) | `src/components/TimeField.tsx`, used three times |

## 6. Automated tests (Task 4)

### 6.1 Test plan

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | T02 AC1: 540-570 starts exactly at now | canBook 540–570, now 540 → false |
| AC2 | T06 AC2: 720-840 is exactly 120 minutes | canBook 720–840 → true |
| AC3 | T13 AC3: 660-720 in a blocked room | canBook, blocked: true → false |
| AC4 | T01 AC4: 660-720 only touches the end of the booking | canBook 660–720, booking 600–660 → true |
| AC5 | AC5: an Available request (660-720) leaves the bookings exactly as before | bookings after the call equal a copy taken before |
| F1 | F1: 15 attendees keeps only rooms with capacity >= 15 (B, C) | filterRooms attendees 15 → ["B", "C"] |
| F2 | F2: projector + whiteboard needs ALL items, so A (projector only) and C (whiteboard only) are out | filterRooms attendees 1, [projector, whiteboard] → ["B", "D"] |
| F3 | F3 AC3: blocked room Z with no bookings is never available (630-690) | checkRoom Z 630–690 → false |
| F4 | F4: 31 attendees matches no room and returns an empty list | filterRooms attendees 31 → [] |
| F5 | F5: same times 630-690, room X (booked 600-660) is unavailable but room Y (no bookings) is available | checkRoom X → false, checkRoom Y → true |
| B1 | B1 AC2: exactly 120 minutes (720-840) in room Y is available | checkRoom Y 720–840 → true |
| B2 | B2 AC2: 121 minutes (720-841) in room Y is rejected | checkRoom Y 720–841 → false |
| B3 | B3 AC4: 660-720 only touches room X's booking 600-660 and is available | checkRoom X 660–720 → true |
| B4 | B4 AC4: 650-670 overlaps room X's booking 600-660 and is rejected | checkRoom X 650–670 → false |
| B5 | B5 F1: capacity exactly equal to attendees (20 = 20) keeps room B | filterRooms attendees 20 → contains "B" |
| B6 | B6 F1: capacity one below attendees (20 < 21) excludes room B | filterRooms attendees 21 → does not contain "B" |
| INT | INT F1 F2 F3: filterRooms (15 people, projector) then checkRoom 630-690 on each result | [["X", false], ["Y", true], ["Z", false]] |

### 6.2 Commands

```text
cd sis-04/app
npm install
npx vitest run
npx tsc --noEmit -p tsconfig.app.json
npm run dev
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
 RUN  v3.2.7 C:/Users/Huawei/se-practice/sis-04/app

 ✓ src/filter.test.ts (7 tests) 3ms

 ✓ src/explain.test.ts (3 tests) 2ms
 ✓ src/checkRoom.test.ts (9 tests) 3ms
 ✓ src/booking.test.ts (31 tests) 4ms

 Test Files  4 passed (4)
      Tests  50 passed (50)
   Start at  14:10:47
   Duration  1.10s (transform 129ms, setup 0ms, collect 360ms, tests 13ms, environment 0ms, prepare 1.59s)
```

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 31/31 | 50/50 | The `Tests` line of the baseline run in 1.1 (commit 5a0a2b7) and of the final run in 6.3, both `npx vitest run` in app/ |
| Duplicated logic locations removed | 0 | 6 | Counted the rows of 5.3; each one is visible in `git diff 5a0a2b7 -- sis-04/app/src` |
| Code structure: modules and their responsibilities | 9 files in src (App.tsx, availability.ts, booking.ts, booking.test.ts, data.ts, index.css, main.tsx, types.ts, vite-env.d.ts); AC1–AC4 decided in two files, room data in data.ts and in App state | 17 files: rooms.ts (data), booking.ts (rules), filter.ts (filter), time.ts, App.tsx + 5 components (UI), 4 test files; each rule in one place | `git ls-files sis-04/app/src` at 5a0a2b7 and at the final commit, read against 5.1 |
| Remaining limitation | — | `explainRoom` still words the time rules with its own comparisons (start >= end, start <= now, > 120 minutes); they can drift from canBook and only the AC6 test with eight requests guards them. There is no rendered page test: F5 on the page is shown by switch-a / switch-b, not by an automated test | Found while writing explainRoom (risk 1 is reduced, not gone) and from the list of test files |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** Claude, Claude Opus 5.5
**Date:** 2026-11-21
**Purpose:** Task 1 — codebase analysis: maintainability risks and a plan of small steps, no code

**Prompt:**

```text
I am extending a small React + TypeScript app (Vite, Vitest) for a university assignment.
Please analyse it. Do NOT write code and do NOT propose a full rewrite.

REPOSITORY MAP (sis-04/app/)
- src/main.tsx - React entry point, renders <App/>
- src/App.tsx - the whole page: RoomCard and VerdictPanel components, form state, current
  time from the system clock (nowMinutes), "toggle blocked" button, filters BOOKINGS by
  roomId, calls checkAvailability() for messages and canBook() for the decision
- src/availability.ts - checkAvailability(): AC1-AC4 again, with user-facing reasons;
  fmt() and parseTime() time helpers
- src/booking.ts - canBook({start,end,now,blocked,bookings}): the AC1-AC5 decision
- src/booking.test.ts - 31 Vitest tests for canBook, all passing
- src/data.ts - ROOMS (7 rooms: id, name, building, capacity, blocked) and BOOKINGS
  (8 bookings, each with a roomId)
- src/types.ts - Room, Booking, IntervalCheck, Verdict types

EXISTING REQUIREMENTS - must keep their meaning:
AC1 Reject start >= end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

NEW FEATURE - a catalog of at least 4 fictional rooms, each with id, name, capacity,
equipment list, blocked status and its own bookings:
F1 Capacity filter: room capacity >= requested attendees.
F2 Equipment filter: the room must contain ALL selected items.
F3 A blocked room cannot be reported as available.
F4 Show a clear empty state when no rooms match.
F5 Changing the selected room must refresh the result; the check must use THAT room's
   bookings, not another room's data.

FIXED TARGET LAYOUT (names cannot change):
- src/rooms.ts: type Room = { id, name, capacity, equipment, blocked, bookings }; const ROOMS
- src/filter.ts: filterRooms(rooms, { attendees, equipment }): Room[]
- src/booking.ts: canBook stays UNCHANGED; add checkRoom(rooms, roomId, { start, end, now })
  that calls canBook with the chosen room's blocked and bookings
- App.tsx and components only import these; no room data and no rule of their own

CONSTRAINTS: no login, payments, live APIs, database or browser storage. Fictional data only.

WHAT I NEED:
1. At least 3 maintainability risks in the current code, each with the file and function
   where it is, and what in the code shows it.
2. A numbered plan of small, safe steps (one change at a time, tests run after each),
   smallest and safest first.
No code yet.
```

**Output used:**

```text
Maintainability risks

1. The AC1–AC4 rules are written twice and can disagree. Files: availability.ts → checkAvailability() and booking.ts → canBook()
Your map says checkAvailability does "AC1-AC4 again". App.tsx gets its messages from one function and its decision from the other. If the two compare values differently, the page can say "Available" next to an overlap message, or the opposite. To confirm, compare these in both functions:

the overlap check (< vs <=, which decides AC4's "touching is allowed")
the duration check (> 120 vs >= 120)
the past check (start < now vs start <= now)
whether 120 is typed in both places

Also, all 31 tests cover only canBook, so nothing would catch it if the two drifted apart.

2. App.tsx contains a booking rule and doesn't hold the room data properly. File: App.tsx, the code that filters BOOKINGS by roomId
Choosing which bookings belong to a room is exactly the part F5 cares about, and right now it happens inside the UI. It probably sits inline in the component or in a useEffect/state. If the filtered list is stored in state instead of worked out from the selected room each render, changing rooms can leave the old room's bookings in place. That is the F5 bug. Look for:

a useState holding filtered bookings or the last result
the roomId comparison written inline in JSX or a handler

3. Rooms and bookings are linked only by a roomId string, and there are two different Room shapes. Files: data.ts (ROOMS, BOOKINGS) and types.ts (Room, Booking)
Nothing stops a booking from pointing to a room that doesn't exist, or a typo in an id. A booking like that just silently disappears from every check. The target Room in rooms.ts has equipment and nested bookings, while the Room in types.ts has building and no equipment. That means two types with the same name, and imports can easily pick up the wrong one.

4. The current time is read straight from the system clock inside the UI. File: App.tsx, nowMinutes
AC1's "in the past" depends on the time of day. You can't test the page without a fixed time, and results change when you demo at a different time. Look for new Date() inside the component body or a helper it calls.

5. "Toggle blocked" may change shared data. File: App.tsx, the toggle handler
The blocked status exists in data.ts (room.blocked) and probably also as UI state. If the handler sets room.blocked = … on the imported ROOMS object, it changes module data. That goes against the spirit of AC5 ("without changing booking data") and can make results depend on what was clicked earlier. If it's a separate useState instead, then there are two sources of truth for "blocked", and F3 has to check the right one.

6. Smaller point: the time helpers live in the wrong module. File: availability.ts, fmt() and parseTime()
Anything that needs time formatting has to import the module that has the duplicate rules. That makes availability.ts hard to slim down or retire later.

Plan: small, safe steps

Run npm test after every step, and only continue when it's green. Commit after each step so you can undo one step at a time.

Record the baseline. Run the tests and confirm 31 pass. Note how canBook looks now so you can check with git diff at the end that it never changed.
Add tests only, no code changes: compare checkAvailability with canBook. For the same inputs (start = end, start in the past, exactly 120 and 121 minutes, touching endpoints, a one-minute overlap, blocked), check that both functions agree on pass/fail. If any test fails, you've found risk 1. Note it and don't fix it yet.
Move fmt/parseTime into their own time module. Only the location changes, nothing in how they work. Update the imports. This fixes risk 6.
Create rooms.ts with the new Room type and ROOMS. Add at least 4 fictional rooms, each with equipment and its own bookings. Nothing imports it yet. Add simple data tests: ids are unique, every booking has start < end, and no room has overlapping bookings. Use at least two rooms with different bookings at the same times, because step 6 needs them.
Add filter.ts with filterRooms and its tests. Test F1 at the boundary (attendees equal to capacity is allowed). Test F2 with no items selected (all rooms), one item, several items, and an item no room has. Also test the empty result that F4 will show. Decide and write down whether blocked rooms stay in the filtered list. The simplest option is to keep them listed and let step 6 always mark them Unavailable, which keeps the filter purely about capacity and equipment.
Add checkRoom to booking.ts, below canBook, with tests. Cover these cases:
Two rooms with the same request but different bookings give different answers. This is the F5 test.
A blocked room is Unavailable (F3).
An unknown roomId returns a defined result. Decide which one; Unavailable is the safest.
The input rooms array is unchanged after the call (AC5).

The original 31 tests must still pass without being touched.

Make checkAvailability only explain, not decide. Without rewriting it, make sure App takes the decision from checkRoom and uses checkAvailability only for the reason text. The step 2 tests now act as a guard that the reasons never contradict the decision. If step 2 found a difference, fix the message side so it matches canBook. Don't touch canBook.
Read the time once and pass it down. App reads the clock in one place and passes now to the components and to checkRoom. Nothing else changes. This fixes risk 4.
Point App at ROOMS from rooms.ts and checkRoom. Remove the inline BOOKINGS filter. Store only the selected room id in state, and work out the result from it during each render, not with a stored result or an effect. That way, changing the room always refreshes (F5). If "toggle blocked" stays, keep it as a copy of the room list in state that you update by replacing the room, never by editing ROOMS (risk 5).
Add the filter controls and the empty state (F1, F2, F4). Inputs for attendees and equipment checkboxes call filterRooms. Show a clear "No rooms match" message. Handle the case where the selected room disappears from the filtered list: clear the selection or say it's no longer shown.
Remove the old data. Search for any remaining imports of ROOMS/BOOKINGS from data.ts and of Room from types.ts. Once nothing uses them, delete them. Run the tests and a type check (tsc --noEmit).
Final check. Confirm git diff shows no change inside canBook. Test AC6 by hand at desktop and phone widths in the browser's dev tools: results and the empty state should be readable and nothing should overflow. Then run the full test suite one last time.
```

**Problems found:** The assistant did not see the code, only my map, so it guessed. Risks 1, 3 and 6 matched the code. Risk 2 was half wrong: the filter is in the UI (twice in App.tsx, once more in checkAvailability), but there is no stale state — `verdict` is a `useMemo` on `roomId`, so it already recomputes. Risk 5 was wrong: `toggleBlock()` uses `prev.map(r => ({ ...r, blocked: !r.blocked }))`, so the imported ROOMS is never mutated; the real problem is that the page holds room data at all. Risk 4 was overstated: the clock only sets the default of an editable field. Plan step 4 tests the page's ROOMS, which README §9 does not allow.
**Changes made:** Rewrote risks 2, 4 and 5 from the code (section 3.1), added the missing `start >= 0` difference to risk 1, rejected plan step 4's data tests (section 3.3), shortened the plan to 10 steps (section 3.2).
**Verified by:** Reading `App.tsx` (`verdict` and `roomBookings` useMemo, `toggleBlock()`, `nowMinutes()`), `availability.ts` `checkAvailability()` and `booking.ts` `canBook()` myself, line by line.

### 8.2 Exchange 2

**Tool and model:** Claude, Claude Opus 5.5
**Date:** 2026-11-21
**Purpose:** Task 2 — implementation: the catalog and filterRooms, test first

**Prompt:**

```text
гоу
```

(Sent after the analysis commit 7a3333b, in the chat where the assistant already had my src files and the plan from section 3.2.)

**Output used:**

```text
Создайте файл sis-04/app/src/rooms.ts […]
export const ROOMS: Room[] = [ { id: "R1", name: "Allen Hall 101", capacity: 40,
  equipment: ["projector", "whiteboard"], blocked: false,
  bookings: [{ start: 540, end: 630 }, { start: 840, end: 900 }] }, […] ];
[…]
Важная находка: конфликт ID. В ваших старых тестах уже есть B1–B11 со своими значениями […]
test("B5 F1: capacity exactly equal to attendees (20 = 20) keeps room B", […]
export function filterRooms(rooms, criteria) { return rooms.filter((room) =>
  room.capacity >= criteria.attendees &&
  criteria.equipment.every((item) => room.equipment.includes(item))); }
```

**Problems found:** The new Room type has no `building` and no `bookedBy`, so the assistant dropped them from the catalog and the schedule no longer shows who booked a slot. My Week 08 tests already used B1–B11 for other boundaries, so the new B1–B6 would have clashed. I checked that every booking moved into the right room (e.g. old B1, R1 9:00–10:30 → 540–630).
**Changes made:** Renamed the old IDs to W08B1–W08B11 in a separate commit (titles only; `git diff` showed no change inside the tests). Kept the dropped fields out, because the brief fixes the Room type.
**Verified by:** `npx vitest run` first failed with "Cannot find module './filter'", then 38/38 after filter.ts; `npx tsc --noEmit -p tsconfig.app.json` printed nothing; the filter-match screenshot shows 30 attendees keeping the 30-seat room (B5).

### 8.3 Exchange 3

**Tool and model:** Claude, Claude Opus 5.5
**Date:** 2026-11-21
**Purpose:** Task 3 — refactoring the page onto rooms / filter / booking and removing availability.ts

**Prompt:**

```text
$ npx vitest run
 RUN  v3.2.7 C:/Users/Huawei/se-practice/sis-04/app
 ✓ src/filter.test.ts (7 tests) 3ms
 ✓ src/checkRoom.test.ts (9 tests) 3ms
 ✓ src/booking.test.ts (31 tests) 5ms
 Test Files  3 passed (3)
      Tests  47 passed (47)
```

(I pasted the green run; the next step in the agreed plan was the page.)

**Output used:**

```text
Я проверил чекер (check_sis.py): правило A5 провалится, пока существуют availability.ts
(там start < b.end) и data.ts (там capacity: 40). […]
export function explainRoom(rooms, roomId, request): string[] { […]
  if (checkRoom(rooms, roomId, request)) return [];
  […] if (!canBook({ start, end, now, blocked: false, bookings: [b] })) {
    reasons.push(`Overlaps the existing booking ${fmt(b.start)}-${fmt(b.end)}.`); } […] }
[…] step-B-ui.zip: App.tsx + components/FilterPanel, RoomCard, RoomSchedule, TimeField, VerdictPanel
git rm src/availability.ts src/data.ts src/types.ts
```

**Problems found:** The assistant's own plan (exchange 1, step 7) said to keep checkAvailability for messages, which would have left the second copy of AC1–AC4 and failed A5. explainRoom still repeats the time comparisons for its wording (section 7 limitation). After the files were replaced, VS Code showed red marks on `./booking` and on two test files; they were stale, because tsc found nothing.
**Changes made:** explainRoom written test-first (3 tests failed with "explainRoom is not a function", then 50/50); deleted availability.ts, data.ts and types.ts; split the page into 5 components.
**Verified by:** `git diff 5a0a2b7 -- sis-04/app/src/booking.ts` shows only added lines and nothing inside canBook; `npx tsc --noEmit -p tsconfig.app.json` printed nothing; `npx vitest run` 50/50; by hand in Chrome: 30 + projector + whiteboard → 3 rooms, 60 → empty state, 10:00–11:00 Allen Hall 101 Unavailable / Bexar Lab 220 Available (screenshots).

## 9. Checker results and known fails

| Check | Why it still fails |
| --- | --- |
| none | All 33 checks pass in my last run of python tests/check_sis.py. A7 failed in the run before because app/node_modules existed on my disk (never committed, it is in .gitignore); I deleted the folder and re-ran the checker |

## 10. AI reflection (Task 6)

First I gave it a short map of the project files, the requirements (AC1–AC6), the new feature rules (F1–F5), the file layout I had to follow, and the limits of the task. I asked it to find problems and make a plan, but not to write code yet. Later it also had my real source files, my plan and my test results.

Some ideas helped a lot. It noticed that the same booking rules were written in two places. It gave me a plan of small steps and the idea of testing F5 with two rooms that have the same times. But it also made mistakes, because at first it only saw my map, not the code. It guessed a bug with old state that wasn't there, and a data change that the code doesn't make. One plan step tested the page's room data, which the README does not allow. Another step kept the old checkAvailability file, which would have failed the checker. It also removed two fields from the rooms and used test names I already had.

I read the main files line by line and checked that every booking ended up in the right room. I used git diff to make sure canBook never changed, and I tested the page by hand in Chrome.

I wrote each test before the code and watched it fail first. The 31 old tests stayed the same, so they told me straight away if I broke an existing rule. I ran all the tests after every step.

I would make the error messages use the same rules as canBook, add a test for the page itself, and show the AI my real code from the start.
