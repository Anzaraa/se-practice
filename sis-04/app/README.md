# Smart Campus Room Availability Checker (SIS #04)

React + TypeScript + Vite. Fictional data only; no login, payments, live APIs or database.

## Setup

```bash
npm install
```

## Run

```bash
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Test

```bash
npx vitest run
npx tsc --noEmit -p tsconfig.app.json
```

## Where things live

- `src/rooms.ts` — the `Room` type and the `ROOMS` catalog (data only)
- `src/filter.ts` — `filterRooms` (F1 capacity, F2 all equipment)
- `src/booking.ts` — `canBook` (AC1–AC5, unchanged), `checkRoom` (F3, F5), `explainRoom` (reasons for AC6)
- `src/time.ts` — `fmt`, `parseTime`
- `src/App.tsx`, `src/components/` — the page; imports the rules, holds no room data or rule
- `src/*.test.ts` — Vitest tests
