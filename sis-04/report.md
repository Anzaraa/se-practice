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

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

(write here)

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | (write here) |
| `evidence/filter-empty.png` | (write here) |
| `evidence/switch-a.png` | (write here) |
| `evidence/switch-b.png` | (write here) |
| `evidence/narrow.png` | (write here) |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | (write here) |
| `src/booking.ts` | (write here) |
| `src/filter.ts` | (write here) |
| (write here) | (write here) |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| (write here) | (write here) |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | (write here) | (write here) |
| AC2 | (write here) | (write here) |
| AC3 | (write here) | (write here) |
| AC4 | (write here) | (write here) |
| AC5 | (write here) | (write here) |
| F1 | (write here) | (write here) |
| F2 | (write here) | (write here) |
| F3 | (write here) | (write here) |
| F4 | (write here) | (write here) |
| F5 | (write here) | (write here) |
| B1 | (write here) | (write here) |
| B2 | (write here) | (write here) |
| B3 | (write here) | (write here) |
| B4 | (write here) | (write here) |
| B5 | (write here) | (write here) |
| B6 | (write here) | (write here) |
| INT | (write here) | (write here) |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
(paste here)
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
(paste here)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | (write here) | (write here) | (write here) |
| Duplicated logic locations removed | (write here) | (write here) | (write here) |
| Code structure: modules and their responsibilities | (write here) | (write here) | (write here) |
| Remaining limitation | (write here) | (write here) | (write here) |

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

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.3 Exchange 3

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| (write here) | (write here) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
