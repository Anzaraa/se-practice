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
| `start` | time HH:MM, the same day | an `<input type="time">` field "Start" | cell `B2` on sheet "Checker", time format |
| `durationMinutes` | whole number of minutes | an `<input type="number">` field "Duration (minutes)" | cell `B3`, number |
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
```

Right after the prompt I also sent README §3 ("The common contract": fixed data, inputs and outputs, the rules 3.3, SC1–SC6, T1–T8) unchanged, as a second message. It is not repeated here because its headings and code blocks break this worksheet's sections.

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
| Setup took 10 minutes in Sheets against 3 in code. | measured |
| Code setup was shorter because the project already existed from Week 11. | impression |
| Testing took 9 minutes in Sheets against 4 in code. | measured |
| Testing in Sheets was slower because every case was typed by hand and screenshotted. | impression |
| Implementation in Sheets took only 1 minute because the assistant gave me a ready formula; without it I think it would have taken much longer. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration; `grep -rn "innerHTML" src` | ok | ok | code: all three gave `invalid_time`, the text stays text, React renders the message as plain text, grep found no innerHTML (code-xss.png); Sheets: all three gave FALSE · `invalid_time`, a cell never renders HTML (lowcode-xss.png) |
| Permissions and public sharing | where each build can be opened | ok | ok | code: runs only on my computer with `npm run dev` (localhost), not deployed; Sheets: Share → General access = "Restricted", only the owner (lowcode-sharing.jpg, my name and email removed) |
| Secrets | searched the source and the sheet for keys, tokens, passwords | ok | ok | grep -rniE for api key, token, secret and password in src found nothing; code: no API is called (the Week 11 explain feature uses a mock); Sheets: only the inputs, the bookings and three formulas, no key |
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
| Functional tests | 8/8 | 8/8 | §6: T1–T8 PASS on both; code also has 18 automated vitest cases, Sheets was tested by hand (lowcode-T1…T8.png) |
| Build and repair time | 11 min (9 + 2) | 3 min (1 + 2) | §7.1; the Sheets formula came ready from the assistant, its 2 debugging minutes were a formula syntax error (`,` instead of `;`) |
| Customization | full: own layout, exact overlap message, works at phone width (code-narrow.png) | limited to cells and formulas: the overlap message cannot name the exact booking (§5.3), the page is a spreadsheet | §5.3, T2 messages in §6 |
| Security controls | output as plain text, no innerHTML, runs only on localhost; 24 npm audit findings in dev tools (issue) | sharing "Restricted", no connectors; platform patching is Google's and cannot be audited (n/a) | §8 rows, code-xss.png, lowcode-xss.png, lowcode-sharing.jpg |
| Versioning / portability | git commits and diffs, 65 tests rerun on every change, plain TypeScript runs anywhere Node runs | Google version history only, the .xlsx export is binary with no readable diff, formulas are locale-dependent (`;` and Russian function names) | §7.3, §5.2, lowcode/checker.xlsx |
| Ongoing cost | 0 (free tools, my computer); hosting would cost extra if deployed | 0 (free Google account); paid only if a Workspace plan were needed | §5.1; no subscription bought |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

After the prompt I pasted §3, §6, §7 and §8 of this report, in a new chat with Claude Opus 5.5 that had not seen the builds.
```

The answer, unedited:

```text
## Bottom line

Both builds pass all 8 acceptance tests, but the tests only check the decision and the reason code. They mostly avoid edge cases, so "8/8 on both" shows the two builds agree on easy inputs, not that they're equally correct. The biggest differences are elsewhere:

- **Code-based:** has automated regression tests and readable diffs, but has a real dependency problem.
- **Low-code:** has no automated tests, history only inside Google, and hardcoded logic. Its security was checked only in a setup where nobody else can reach the sheet, so the "ok" results mean less than they appear to.

## Comparison across the five dimensions

| Dimension | Code-based | Low-code (Sheets) | Can the evidence tell them apart? |
| --- | --- | --- | --- |
| **Correctness** | 8/8; vitest repeats T8 automatically | 8/8; checked by hand, with screenshots | No. Both pass the same 7 easy cases; boundaries aren't tested (see A1) |
| **Maintainability** | git diff, PR review, 65 vitest tests | Formulas read cell by cell; the overlap message appears to hardcode B1/B2; T1–T8 must be redone by hand after every change | Yes, the code build is clearly ahead |
| **Portability** | Runs wherever Node works; `npm run build` gives static files | Tested only in Google Sheets; the `.xlsx` export was never re-tested | Not established for low-code |
| **Cost** | Not measured in money. Effort was 18 min, but setup reused an existing project | Not measured in money. Effort was 22 min; implementation took 1 min only because the assistant supplied the formula | No. One person, one run, and AI help in at least one build, possibly both |
| **Security** | One real issue: 24 `npm audit` findings, unfixed | Every row "ok" or "n/a", but only because the sheet is private to its owner | Partly. Several "ok" results show the build wasn't deployed, not that it's safe |

## Unsupported assumptions and inconsistencies in the report

**A1. The tests skip the boundaries the requirements define.** None of these is tested:
- start equal to now (09:00, which SC1 says must fail)
- a duration of exactly 120 or exactly 1 minute
- a non-whole duration such as 30.5
- an end after 24:00 (e.g. 23:30 + 60)
- an empty start time
- a start exactly when B1 ends (11:00); T7 only tests the opposite case, ending when B2 starts
- a booking that fully contains B1 (09:30 + 120)
- an overlap with B2 (T2 only hits B1)

**A2. The contract doesn't say which reason wins when several apply.** For example, 08:00 + 0 min, or a blocked room plus an overlap. The two builds could legitimately return different codes, and no test would notice.

**A3. The tests never check the message, so SC6 isn't really tested.** The T2 messages differ in substance. The code build names the booking it overlaps ("10:00-11:00"). The Sheets build says "B1 … or B2 …", which tells the student nothing useful. Both are marked PASS. The code's T4 message is also cut off ("…"), so its full text can't be checked from the report.

**A4. `now` and `roomBlocked` are inputs the user controls.** In a real deployment, a student could set `now` to 00:00 to get past SC1, or untick "Room blocked" to get past SC4. Using fixed values is fine for testing, but the report never says that a real build must read the clock and the block status from a trusted source.

**A5. "Never written" (SC5, T8) is shown by observation, not enforced.**
- Code: a `const` array in TypeScript can still be changed with `push` or `splice`.
- Sheets: nothing stops the owner, or any future editor, from typing into the Bookings sheet.

**A6. The security tests on the code build may not have reached the code.** An `<input type="number">` field in Chrome won't accept `abc` or `<img …>`; the value just becomes empty. So "all three gave `invalid_time`" may only show what happens with an empty field, not that the validation handles hostile text.

**A7. The `grep` search can miss `dangerouslySetInnerHTML`.** `grep -rn "innerHTML"` is case-sensitive, and `dangerouslySetInnerHTML` contains `InnerHTML` with a capital I. Running `grep -rni "innerhtml\|dangerouslySet"` would catch both.

**A8. The dependency problems may not be dev-only in practice.** The 24 findings include vite and esbuild, which run the dev server. That server is exactly how this build is run (`npm run dev`), so a dev-server vulnerability applies here.

**A9. The file path doesn't match.** §3.3 says `src/data.ts`, but §8 says `src/contract/data.ts`.

**A10. "vitest runs on every change" has no evidence.** The report doesn't mention a CI workflow or a pre-commit hook. It also doesn't say how many of the 65 tests cover this checker and how many cover the Week 11 feature.

**A11. The "ok" results for sharing and connectors describe a build nobody else can use.** To be useful, students would need edit access to type inputs, and edit access also lets them change the formulas, the Bookings sheet, and add `IMPORTDATA`/`IMPORTXML`. Viewer access stops all of that, but then students can't enter inputs. The code build is localhost-only, so its "ok" is likewise "not exposed", not "secure".

**A12. The Sheets security row doesn't count, and the SCA row needs a different label.** "Restricted" sharing is a different setting from **File → Share → Publish to web**, which the report doesn't check. And for dependency updates, "n/a" really means "can't be checked". It isn't evidence that the platform is fine, and the report shouldn't read as if it were.

**A13. One effort claim is stated as measured.** "Measured: … because every case was typed by hand" mixes a timed number with an explanation. The 9 minutes was measured; the reason is an impression.

## Risks and the evidence that would confirm or rule each out

| # | Risk | Build | Evidence to collect |
| --- | --- | --- | --- |
| R1 | Edge cases are handled incorrectly (A1) | both | Add T9–T16 for the inputs in A1, run them in both builds, and record each observed code |
| R2 | The builds pick different codes when several reasons apply (A2) | both | Define a priority order in §3.2, then test 08:00 + 0 min and blocked + 10:30 in both builds |
| R3 | Floating-point time comparison breaks exact-boundary cases | low-code | In a scratch cell, enter `=B2+B3/1440=TIME(14,0,0)` for 13:00 + 60, and test other boundaries such as 11:00 or 16:40 + 20 |
| R4 | The overlap message hardcodes B1/B2, and COUNTIFS may cover a fixed range | low-code | Screenshot `FORMULATEXT` for B7–B9. In a *copy*, add a third booking, then check whether the decision and message change |
| R5 | Bookings can be changed | code | Show `Object.freeze` or a `readonly` type in `data.ts`, plus a vitest test that tries to `push` and fails |
| R6 | Bookings can be changed | low-code | A screenshot of the protected range on the Bookings sheet (Data → Protect sheets and ranges), plus Version history showing no edits to that sheet |
| R7 | Validation was never actually given hostile input (A6) | code | Unit tests that call the validation function directly with `NaN`, `-5`, `30.5`, `"abc"` and `""`, plus the same manual test in Firefox, which allows letters in number fields |
| R8 | HTML is rendered unsafely somewhere | code | Output of `grep -rni "innerhtml\|dangerouslySet\|eval(" src` |
| R9 | Formulas typed into the sheet, or formulas carried into an exported CSV | low-code | Type `=IMPORTDATA("https://example.com")` into B3 and record what happens. Export the CSV, open it in Excel, and check whether any cell starts with `=`, `+`, `-` or `@` |
| R10 | Dev-server vulnerabilities can be reached (A8) | code | `npm audit --json` with the advisory IDs; whether `vite` runs with `--host`; the `vite` version against the patched version in each advisory |
| R11 | Secrets exist outside `src` | code | Check for `.env*` files and whether `.gitignore` covers them; run `git log -p \| grep -iE "key\|token\|secret"`; grep the built `dist/` folder |
| R12 | Hidden scripts or data | low-code | A screenshot showing Extensions → Apps Script is empty; check for hidden sheets and named ranges |
| R13 | The sheet is publicly reachable another way (A12) | low-code | A screenshot of the "Publish to the web" status showing it isn't published; the account's 2-Step Verification status |
| R14 | The exported `.xlsx` behaves differently | low-code | Open `checker.xlsx` in Excel or LibreOffice and re-run T1–T8. Also change the Sheets locale to ru/kk and check the formulas and time display |
| R15 | Personal data leaks through committed files | low-code | `unzip -p lowcode/checker.xlsx docProps/core.xml` to look for an author name, and whether the repo is public |
| R16 | Regression testing isn't really automatic (A10) | code | A CI workflow file and a link to a run, or the hook config, plus `vitest --reporter=verbose` output showing which tests belong to the checker |
| R17 | Changes are hard to review | low-code | Export the formulas as text (e.g. `formulas.md`) next to the `.xlsx` so a git diff shows what changed |
| R18 | The effort comparison is confounded | both | Record whether the assistant was used in each build, add setup time for a new project, and keep the 1-min and 9-min figures labelled as a single run |

## On "low-code is secure"

Nothing in the evidence shows the Sheets build is more secure. Its "ok" results come from the fact that only the owner can open it. That isolation goes away when you share it with students. At that point, input entry, formula editing and data editing all fall under one permission, and a spreadsheet has no way to separate them. The code build has the opposite profile: the dependency risk is real and measurable, but the application logic and its exposure are under your control. The honest conclusion is that the code build has known issues you can fix, while the Sheets build has risks that haven't been tested yet.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| A6: "An `input type=number` field in Chrome won't accept `abc` or `<img …>`, so the hostile tests may only show an empty field" | src/ContractChecker.tsx: the duration field is `type="text" inputMode="numeric"`, not number (§3.3 was my plan before the build); code-xss.png shows the literal `<img src=x onerror=alert(1)>` text in the field and `invalid_time` | unsupported |
| A5: "a const array in TypeScript can still be changed with push or splice" | src/contract/data.ts wraps CONTRACT_BOOKINGS and each booking in Object.freeze; the vitest T8 case asserts Object.isFrozen and an unchanged JSON snapshot, 18/18 passed | unsupported |
| A2: "the contract doesn't say which reason wins when several apply" | README §3.3 fixes the order 1-6; vitest cases "08:00, 121 → past_time" and "10:30, 60, blocked → room_blocked" passed in the code build | unsupported |
| A9: "§3.3 says src/data.ts but §8 says src/contract/data.ts" | §3.3 was committed before the build (9d596e8) and names src/data.ts; the build put the contract data in src/contract/data.ts (cc0ba28) | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
For this feature I recommend the code-based build. Both builds passed 8/8 (§6), and Sheets was faster to build and repair (3 min against 11, §7.1), but only because the assistant gave me a ready formula. Code needed 4 min of testing against 9, has 18 automated contract tests that rerun on every change, keeps readable git diffs, and names the exact overlapping booking in T2. Its one security issue, 24 npm audit findings (§8), is measurable and fixable; the Sheets risks (sharing with students who can then edit formulas, no platform audit) were not tested.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the checker run at 57a1a20 gave 18 PASS, 0 FAIL, 0 ERROR |

---

## 10. Reflection


<!-- Write your reflection below this line -->
The AI wrote six code files, including a test file with 18 tests, and I accepted them. For Sheets, it gave me three formulas for B7, B8 and B9. Its first Sheets formula used commas and the LET function, so I got a syntax error. I changed it to a simpler version without LET, and it worked. In the comparison, the AI said the Duration field was a number field. But my screenshot shows I could type an HTML tag into it, so it is a text field. I ran T7 myself (1 pm, 60 minutes). Both builds said "available". That is correct, because a booking that ends exactly when B2 starts does not overlap it. The code took me 18 minutes and Sheets took 22. Surprisingly, writing the Sheets formulas took only 1 minute, but setup and testing took much longer.