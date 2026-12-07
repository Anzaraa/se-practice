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
| Validation | `src/contract/validate.ts` — `validateRequest()`, `parseClock()` | rule 1: reads start/now as HH:MM, duration must be a whole number > 0 and end ≤ 24:00, else `invalid_time` |
| Availability calculation | `src/contract/decide.ts` — `decide()`, `checkRequest()` | rules 2–6 in the §3.3 order (`past_time`, `too_long`, `room_blocked`, `overlap`, `available`); pure, only reads the frozen bookings in `src/contract/data.ts` |
| UI display | `src/ContractChecker.tsx` — `ContractChecker` | the four inputs, the result panel (isAvailable, reasonCode, message as plain text) and the read-only list of B1 and B2 |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run     # 3 files, 65 tests passed (47 old + 18 new)
npm run dev        # http://localhost:5173
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local Smart Campus project (React + TypeScript, Vite, Vitest) in week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
## 3. The common contract

The deck's scenario (slide 12): **one fictional campus room with a fixed set of existing bookings.
A student selects a future start time and a duration. The system returns Available or Unavailable
with a clear reason.** No real personal data, no login, no payment, no production database. The
*Explain availability* feature of Week 11 is **not required**. It may stay in your project.

### 3.1 The fixed data

```text
Room:            Room A-101 (fictional)
Bookings:        B1 10:00-11:00    B2 14:00-15:00     (the same day as the request)
Current time:    09:00 for every test case (an input on the page, so the tests do not depend
                 on the clock)
Room status:     blocked = no, unless a case says yes
```

Your Week 10–11 page already has B1 and a current-time field. **Add B2.** It makes T7 possible.

### 3.2 Inputs and outputs (deck slide 24)

| Field | Direction | Type and allowed values |
| --- | --- | --- |
| `start` | input | a time `HH:MM`, the same day |
| `durationMinutes` | input | a whole number of minutes |
| `roomBlocked` | input | yes / no |
| `now` | input | a time `HH:MM` (09:00 in the tests) |
| `bookings` | input | the fixed list of §3.1, never changed by a check |
| `isAvailable` | output | true / false |
| `reasonCode` | output | one of the six codes below |
| `message` | output | the sentence the student sees |

Keep the field names and the codes **spelled exactly as here** in both builds, even where a builder
or a language would rename them. A renamed code is a different contract.

### 3.3 The rules, in this order, and the six reason codes

These are Week 11's codes, with the request given as a start and a duration (end = start + duration):

| Order | Rule | `reasonCode` | Example `message` |
| --- | --- | --- | --- |
| 1 | the duration is not a whole number, or is 0 or less, or the end is after 24:00 | `invalid_time` | Enter a duration from 1 to 120 minutes. |
| 2 | the start is not after the current time | `past_time` | Choose a start time later than now. |
| 3 | the duration is more than 120 minutes | `too_long` | A booking can last at most 120 minutes. |
| 4 | the room is blocked | `room_blocked` | Room A-101 is blocked. |
| 5 | it overlaps a booking: `start < booking.end` and `end > booking.start` | `overlap` | Overlaps the booking 10:00-11:00. |
| 6 | none of the above | `available` | Room A-101 is available 11:30-12:30. |

The messages are examples: word yours as you like, but they must be clear (SC6). The codes and the
order are fixed. A booking that only **touches** another one (ends at 14:00 when B2 starts at
14:00) does not overlap.

### 3.4 The shared acceptance criteria (deck slide 13)

The deck numbers these AC1–AC6. Your project's suite already uses AC1–AC6 for Week 10's contract,
in a different order, so this lab calls the shared criteria **SC1–SC6**. The text is the deck's:

```text
SC1 Start time must be in the future.
SC2 Duration must be greater than zero and at most 120 minutes.
SC3 Overlapping bookings are unavailable.
SC4 Blocked room is unavailable.
SC5 Display a clear decision without changing existing bookings.
SC6 Invalid input receives understandable feedback.
```

### 3.5 The eight cases (deck slide 27)

Every case uses the fixed data of §3.1 (now 09:00, B1 and B2, not blocked unless stated):

| ID | Case | Input | Expected |
| --- | --- | --- | --- |
| T1 | valid free interval | 11:30, 60 min | Available · `available` |
| T2 | overlap with an existing booking | 10:30, 60 min | Unavailable · `overlap` |
| T3 | blocked room | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` |
| T4 | duration = 0 | 11:30, 0 min | validation error · `invalid_time` |
| T5 | duration = 121 minutes | 11:30, 121 min | validation error · `too_long` |
| T6 | past start time | 08:00, 30 min | validation error · `past_time` |
| T7 | adjacent, non-overlapping interval | 13:00, 60 min (ends when B2 starts) | Available · `available` |
| T8 | booking data unchanged after checks | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` |

Copy the **Input** and **Expected** columns into §6 of the worksheet **before you build anything**
(deck slide 24: "prepare a common set of test inputs before implementation"). The checker compares
your expected column with this table.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I'll add the Week 12 contract as new files and leave the Week 10–11 modules (rules.ts, booking.ts, availability.ts, explain.ts) untouched. That way their 47 tests keep testing the same code, and no existing booking rule changes.

Plan: the three parts are kept apart

Validation: src/contract/validate.ts. Rule 1 (invalid_time) and parsing of the inputs.
Availability calculation: src/contract/decide.ts. Rules 2–6 in the §3.3 order. Pure: it reads the bookings and never writes them.
UI display: src/ContractChecker.tsx. Inputs and the result panel. It shows text only and uses no innerHTML.
Supporting files: src/contract/data.ts (fixed data, codes), src/contract/contract.test.ts (T1–T8 plus edge cases), src/App.tsx (now renders the checker).

1. src/contract/data.ts (new)

ts
// Week 12 contract (README §3). Fictional data only, no real people.
export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface ContractBooking {
  readonly id: string;
  readonly start: number; // minutes after 00:00
  readonly end: number;
}

export const ROOM_NAME = "Room A-101";
export const MAX_DURATION = 120;
export const DAY_END = 24 * 60;

// Frozen: a check cannot change the bookings (SC5, T8).
export const CONTRACT_BOOKINGS: readonly ContractBooking[] = Object.freeze([
  Object.freeze({ id: "B1", start: 10 * 60, end: 11 * 60 }),
  Object.freeze({ id: "B2", start: 14 * 60, end: 15 * 60 }),
]);

2. src/contract/validate.ts (new): validation

ts
import { DAY_END } from "./data";

export interface RawRequest {
  start: string; // "HH:MM"
  durationMinutes: string; // as typed by the student
  now: string; // "HH:MM"
}

export type Validation =
  | { ok: true; start: number; durationMinutes: number; end: number; now: number }
  | { ok: false; reasonCode: "invalid_time" };

/** "HH:MM" -> minutes after 00:00, or NaN when unreadable */
export function parseClock(value: string): number {
  const m = /^(\d{2}):(\d{2})$/.exec(value.trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return NaN;
  return h * 60 + min;
}

/** Rule 1 of §3.3: a whole duration above 0 that does not end after 24:00. */
export function validateRequest(raw: RawRequest): Validation {
  const start = parseClock(raw.start);
  const now = parseClock(raw.now);
  const text = raw.durationMinutes.trim();
  const duration = text === "" ? NaN : Number(text);

  if (Number.isNaN(start) || Number.isNaN(now)) return { ok: false, reasonCode: "invalid_time" };
  if (!Number.isInteger(duration) || duration <= 0) return { ok: false, reasonCode: "invalid_time" };
  const end = start + duration;
  if (end > DAY_END) return { ok: false, reasonCode: "invalid_time" };

  return { ok: true, start, durationMinutes: duration, end, now };
}

3. src/contract/decide.ts (new): availability calculation

ts
import { MAX_DURATION, ROOM_NAME, type ContractBooking, type ReasonCode } from "./data";
import { validateRequest, type RawRequest } from "./validate";

export interface CheckInput extends RawRequest {
  roomBlocked: boolean;
  bookings: readonly ContractBooking[];
}

export interface CheckResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

/** minutes after 00:00 -> "HH:MM" */
export function fmtClock(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Rules 2-6 of §3.3, in this order. Pure: reads the bookings, never writes them. */
export function decide(
  start: number,
  end: number,
  durationMinutes: number,
  now: number,
  roomBlocked: boolean,
  bookings: readonly ContractBooking[]
): { reasonCode: Exclude<ReasonCode, "invalid_time">; booking?: ContractBooking } {
  if (start <= now) return { reasonCode: "past_time" };
  if (durationMinutes > MAX_DURATION) return { reasonCode: "too_long" };
  if (roomBlocked) return { reasonCode: "room_blocked" };
  const hit = bookings.find((b) => start < b.end && end > b.start); // touching is not overlap
  if (hit) return { reasonCode: "overlap", booking: hit };
  return { reasonCode: "available" };
}

/** The whole contract: validation first, then the rules, then the message. */
export function checkRequest(input: CheckInput): CheckResult {
  const v = validateRequest(input);
  if (!v.ok) {
    return {
      isAvailable: false,
      reasonCode: "invalid_time",
      message: "Enter a whole duration of at least 1 minute that ends by 24:00, and valid start and current times.",
    };
  }

  const d = decide(v.start, v.end, v.durationMinutes, v.now, input.roomBlocked, input.bookings);
  const messages: Record<Exclude<ReasonCode, "invalid_time">, string> = {
    past_time: `Choose a start time later than now (${fmtClock(v.now)}).`,
    too_long: `A booking can last at most ${MAX_DURATION} minutes.`,
    room_blocked: `${ROOM_NAME} is blocked.`,
    overlap: d.booking
      ? `Overlaps the booking ${fmtClock(d.booking.start)}-${fmtClock(d.booking.end)}.`
      : "Overlaps an existing booking.",
    available: `${ROOM_NAME} is available ${fmtClock(v.start)}-${fmtClock(v.end)}.`,
  };

  return {
    isAvailable: d.reasonCode === "available",
    reasonCode: d.reasonCode,
    message: messages[d.reasonCode],
  };
}

4. src/ContractChecker.tsx (new): UI display

tsx
import { useMemo, useState } from "react";
import { CONTRACT_BOOKINGS, ROOM_NAME } from "./contract/data";
import { checkRequest, fmtClock } from "./contract/decide";

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400";

export default function ContractChecker() {
  const [now, setNow] = useState("09:00");
  const [start, setStart] = useState("11:30");
  const [duration, setDuration] = useState("60");
  const [roomBlocked, setRoomBlocked] = useState(false);

  const result = useMemo(
    () =>
      checkRequest({ start, durationMinutes: duration, now, roomBlocked, bookings: CONTRACT_BOOKINGS }),
    [start, duration, now, roomBlocked]
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Smart Campus — {ROOM_NAME}</h1>
          <p className="text-sm text-slate-500">
            Enter a start time and a duration. Fictional data only.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
            <label className="block text-sm font-medium text-slate-600">
              Current time (now)
              <input type="time" value={now} onChange={(e) => setNow(e.target.value)} className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-slate-600">
              Start
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-slate-600">
              Duration (minutes)
              <input
                type="text"
                inputMode="numeric"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <input type="checkbox" checked={roomBlocked} onChange={(e) => setRoomBlocked(e.target.checked)} />
              Room blocked
            </label>
          </section>

          <section className="space-y-4">
            <div
              aria-live="polite"
              className={[
                "rounded-xl border p-4",
                result.isAvailable ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50",
              ].join(" ")}
            >
              <p className={["text-lg font-semibold", result.isAvailable ? "text-emerald-800" : "text-rose-800"].join(" ")}>
                {result.isAvailable ? "Available" : "Unavailable"}
              </p>
              <dl className="mt-2 space-y-1 text-sm text-slate-700">
                <div>
                  <dt className="inline font-medium">isAvailable: </dt>
                  <dd className="inline">{String(result.isAvailable)}</dd>
                </div>
                <div>
                  <dt className="inline font-medium">reasonCode: </dt>
                  <dd className="inline"><code>{result.reasonCode}</code></dd>
                </div>
                <div>
                  <dt className="inline font-medium">message: </dt>
                  <dd className="inline">{result.message}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Existing bookings (read only)
              </h2>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {CONTRACT_BOOKINGS.map((b) => (
                  <li key={b.id}>
                    {b.id} · {fmtClock(b.start)}–{fmtClock(b.end)}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

5. src/App.tsx (replace the whole file)

tsx
import ContractChecker from "./ContractChecker";

// Week 12: the page shows the §3 contract checker.
// The Week 10-11 modules (rules.ts, booking.ts, availability.ts, explain.ts) stay in src/ with their tests.
export default function App() {
  return <ContractChecker />;
}

6. src/contract/contract.test.ts (new)

ts
import { describe, expect, it } from "vitest";
import { CONTRACT_BOOKINGS } from "./data";
import { checkRequest } from "./decide";

const SNAPSHOT = JSON.stringify(CONTRACT_BOOKINGS);
const run = (start: string, durationMinutes: string, roomBlocked = false) =>
  checkRequest({ start, durationMinutes, now: "09:00", roomBlocked, bookings: CONTRACT_BOOKINGS });

describe("Week 12 contract: T1-T8", () => {
  it("T1 11:30, 60 -> available", () => {
    const r = run("11:30", "60");
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe("available");
  });
  it("T2 10:30, 60 -> overlap with B1", () => {
    const r = run("10:30", "60");
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe("overlap");
    expect(r.message).toContain("10:00-11:00");
  });
  it("T3 11:30, 60, blocked -> room_blocked", () => {
    expect(run("11:30", "60", true).reasonCode).toBe("room_blocked");
  });
  it("T4 11:30, 0 -> invalid_time", () => {
    expect(run("11:30", "0").reasonCode).toBe("invalid_time");
  });
  it("T5 11:30, 121 -> too_long", () => {
    expect(run("11:30", "121").reasonCode).toBe("too_long");
  });
  it("T6 08:00, 30 -> past_time", () => {
    expect(run("08:00", "30").reasonCode).toBe("past_time");
  });
  it("T7 13:00, 60 touches B2 -> available", () => {
    const r = run("13:00", "60");
    expect(r.isAvailable).toBe(true);
    expect(r.reasonCode).toBe("available");
  });
  it("T8 bookings unchanged after T1-T7", () => {
    run("11:30", "60");
    run("10:30", "60");
    run("11:30", "60", true);
    run("11:30", "0");
    run("11:30", "121");
    run("08:00", "30");
    run("13:00", "60");
    expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(SNAPSHOT);
    expect(CONTRACT_BOOKINGS.map((b) => b.id)).toEqual(["B1", "B2"]);
    expect(Object.isFrozen(CONTRACT_BOOKINGS)).toBe(true);
  });
});

describe("Week 12 contract: order and edges", () => {
  it("past_time is checked before too_long (08:00, 121)", () => {
    expect(run("08:00", "121").reasonCode).toBe("past_time");
  });
  it("room_blocked is checked before overlap (10:30, 60, blocked)", () => {
    expect(run("10:30", "60", true).reasonCode).toBe("room_blocked");
  });
  it("start equal to now is past_time", () => {
    expect(run("09:00", "30").reasonCode).toBe("past_time");
  });
  it("starting when B1 ends is available (11:00, 30)", () => {
    expect(run("11:00", "30").reasonCode).toBe("available");
  });
  it("ending exactly at 24:00 is allowed, after 24:00 is invalid_time", () => {
    expect(run("23:00", "60").reasonCode).toBe("available");
    expect(run("23:30", "60").reasonCode).toBe("invalid_time");
  });
  it.each(["abc", "-5", "1.5", "", "<img src=x onerror=alert(1)>"])(
    "hostile or bad duration %j -> invalid_time",
    (d) => {
      expect(run("11:30", d).reasonCode).toBe("invalid_time");
    }
  );
});

Limitations

I have not run these tests or the page. Run npx vitest run and npm run dev yourself and record the real output. I'm not claiming anything passes.
The checker covers one room on one day. now is an input on the page, not the real clock.
The contract only defines invalid_time for the duration and for an end after 24:00. I also return invalid_time when the start or now time cannot be read. That's my choice, not part of the contract.
Number() accepts forms such as 1e2 (= 100) or 0x10 (= 16) as whole numbers. They pass validation as those values.
The Week 10–11 page (several rooms, start/end, Explain availability) is no longer shown. Its modules and tests stay in src/.
The bookings are frozen in memory. Nothing is stored, and a page reload resets the inputs.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/contract/data.ts` | new: Room A-101, frozen B1 10:00-11:00 and B2 14:00-15:00, the six reason codes | accept | matches §3.1 exactly; frozen so a check cannot change bookings (SC5, T8) |
| `src/contract/validate.ts` | new: rule 1, `invalid_time` | accept | follows §3.3 rule 1; it also gives `invalid_time` for an unreadable start/now, which the contract does not define; noted as a limitation, no booking rule changed |
| `src/contract/decide.ts` | new: rules 2-6 in order and the messages | accept | order and overlap condition `start < b.end && end > b.start` are exactly §3.3; checked with T2 and T7 |
| `src/ContractChecker.tsx` | new: the page with start, duration, blocked, now and the result | accept | shows isAvailable, reasonCode and message as text (no innerHTML); works at phone width |
| `src/App.tsx` | replaced: now only renders ContractChecker | accept | the Week 11 multi-room page is no longer shown; its modules and 47 tests stay and still pass |
| `src/contract/contract.test.ts` | new: T1-T8 and edge cases (18 tests) | accept | I ran them myself: 18/18 passed; first run failed with "No test suite found" because I had not saved the file |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
code-desktop.png shows the page at desktop width with T1 (11:30, 60 min): Available, reasonCode available, and the bookings B1 and B2. code-narrow.png shows the same page in Chrome device mode at phone width: the inputs, the result panel and the bookings stack in one column (md:grid-cols-2 only applies on wide screens). I did not change anything for phone width.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | free personal Google account, no paid Workspace plan |
| Built-in AI used (`no`, or `yes` and for what) | no (Gemini in Sheets not used); the formulas were written by Claude Opus 5.5 in chat, disclosed in AI_USAGE.md |
| Export (what is in `lowcode/`) | `checker.xlsx` — File → Download → Microsoft Excel; both sheets (Checker, Bookings) with the formulas |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | sheet Checker, cell B2, time format (HH:MM) |
| Duration control | cell B3, number |
| Room-status control | cell B4, dropdown yes / no |
| Current-time control | cell B5, time, 09:00 for every test |
| Bookings data (where B1 and B2 live) | separate sheet Bookings, A2:C3 (id, start, end); the formulas only read it |
| Availability workflow (the rules, in order) | one nested IF in B8: invalid_time → past_time → too_long → room_blocked → overlap (SUMPRODUCT of start < end and end > start over Bookings) → available; B7 = B8="available"; B9 = SWITCH on B8 for the message |
| Expressions or scripts (paste each one) | B8: =ЕСЛИ(ИЛИ(НЕ(ЕЧИСЛО(B2)); НЕ(ЕЧИСЛО(B5)); НЕ(ЕЧИСЛО(B3))); "invalid_time"; ЕСЛИ(ИЛИ(B3<>ЦЕЛОЕ(B3); B3<=0; ОКРУГЛ(B2*1440;0)+B3>1440); "invalid_time"; ЕСЛИ(ОКРУГЛ(B2*1440;0)<=ОКРУГЛ(B5*1440;0); "past_time"; ЕСЛИ(B3>120; "too_long"; ЕСЛИ(B4="yes"; "room_blocked"; ЕСЛИ(СУММПРОИЗВ((ОКРУГЛ(B2*1440;0)<ОКРУГЛ(Bookings!C2:C3*1440;0))*(ОКРУГЛ(B2*1440;0)+B3>ОКРУГЛ(Bookings!B2:B3*1440;0)))>0; "overlap"; "available")))))) · B7: =B8="available" · B9: =SWITCH(B8; "invalid_time"; "Enter a whole duration of at least 1 minute that ends by 24:00."; "past_time"; "Choose a start time later than now (" & ТЕКСТ(B5; "hh:mm") & ")."; "too_long"; "A booking can last at most 120 minutes."; "room_blocked"; "Room A-101 is blocked."; "overlap"; "Overlaps an existing booking (B1 10:00-11:00 or B2 14:00-15:00)."; "available"; "Room A-101 is available " & ТЕКСТ(B2; "hh:mm") & "-" & ТЕКСТ(B2 + B3/1440; "hh:mm") & ".") |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Automated tests for T1–T8 (like vitest) | no test runner in Sheets; ran T1–T8 by hand and saved lowcode-T1…T8.png |
| Bookings never changed (SC5) enforced by the build | Sheets cannot stop the owner from editing Bookings; the formulas only read it, and T8 shows it unchanged |
| Overlap message naming the exact booking | the message lists both B1 and B2 instead of the one that overlaps |
| Reviewing a change as a diff | only File → Version history, no diff like git; the export is a binary .xlsx |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
None of the §6 results is simulated: every isAvailable, reasonCode and message was calculated by the formulas in B7–B9 after I typed the inputs. B1 and B2 are fictional data. The tests were run by hand, not by a test runner.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` · "Room A-101 is available 11:30-12:30." | PASS | TRUE · `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` · "Overlaps the booking 10:00-11:00." | PASS | FALSE · `overlap` · "Overlaps an existing booking (B1 10:00-11:00 or B2 14:00-15:00)." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` · "Room A-101 is blocked." | PASS | FALSE · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` · "Enter a whole duration of at least 1 minute that ends by 24:00, …" | PASS | FALSE · `invalid_time` · "Enter a whole duration of at least 1 minute that ends by 24:00." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` · "A booking can last at most 120 minutes." | PASS | FALSE · `too_long` · "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` · "Choose a start time later than now (09:00)." | PASS | FALSE · `past_time` · "Choose a start time later than now (09:00)." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` · "Room A-101 is available 13:00-14:00." | PASS | TRUE · `available` · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1–T7 the list still shows B1 10:00–11:00 and B2 14:00–15:00; vitest T8 also passed · `unchanged` | PASS | after T1–T7 the Bookings sheet still has only B1 10:00–11:00 and B2 14:00–15:00 (lowcode-T8.png) · `unchanged` | PASS |
---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 10 |
| Implementation | 9 | 1 |
| Debugging | 2 | 2 |
| Testing | 4 | 9 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | git diff and a pull request; vitest (65 tests) runs on every change | by hand: open the cell, read the formula, re-run T1–T8; no automatic tests |
| How it is exported | source files in the repo, npm run build | File → Download → .xlsx / .csv (lowcode/checker.xlsx) |
| How it is version-controlled | git commits on branch week-12 | Google's Version history inside the file; the .xlsx in git is binary, no readable diff |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Setup took 10 minutes in Sheets against 3 in code (the project already existed). | measured |
| Testing took 9 minutes in Sheets against 4 in code, because every case was typed by hand and screenshotted. | measured |
| Implementation in Sheets took only 1 minute because the assistant gave me a ready formula; without it I think it would have taken much longer. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration; `grep -rn "innerHTML" src` | ok | ok | code: all three gave `invalid_time`, the text stays text, React renders the message as plain text, grep found no innerHTML (code-xss.png); Sheets: all three gave FALSE · `invalid_time`, a cell never renders HTML (lowcode-xss.png) |
| Permissions and public sharing | where each build can be opened | ok | ok | code: runs only on my computer with `npm run dev` (localhost), not deployed; Sheets: Share → General access = "Restricted", only the owner (lowcode-sharing.jpg, my name and email removed) |
| Secrets | searched the source and the sheet for keys, tokens, passwords | ok | ok | `grep -rniE "api[_-]?key|token|secret|password" src` found nothing; code: no key or token in src (no API is called; the Week 11 explain feature uses a mock); Sheets: only the inputs, the bookings and three formulas, no key |
| Connector access | which data sources each build connects to | n/a | ok | code: n/a, no backend and no external API, data is a constant in src/contract/data.ts; Sheets: no IMPORTRANGE, no Apps Script, no add-ons; the formulas read only the Bookings sheet of the same file with the owner's rights |
| Dependency and platform updates (SCA) | `npm audit` in week-12/app; who patches Google Sheets | issue | n/a | code: 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical), all in dev/build tools (vite/esbuild, vitest/tinypool, eslint, postcss, rollup); most fixable with `npm audit fix`, tinypool and @vitest/mocker only with `--force` (vitest 5, breaking); not fixed in this lab. Sheets: n/a, I cannot audit it; Google patches the platform, I have no version or audit to check |
| Safe manual runtime checks (DAST) | the three hostile durations above, typed by hand into my own running builds | ok | ok | no alert window appeared in the browser; both builds answered `invalid_time`; no scanner used |

**Only my own builds and my own account were tested:** yes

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
