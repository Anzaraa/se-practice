# Smart Campus — Room Availability Checker (Week 13)

A React + TypeScript (Vite) page that checks whether Room A-101 (fictional) can be booked.
The decision logic is in `src/contract/` (validate → decide → message); tests use Vitest.

## Setup

Requirements: Node.js 18 or newer and npm.

```bash
cd week-13/app
npm install
```

## Run the page

```bash
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Run the tests

```bash
npm test
```

(`npm test` runs `vitest run` once.) The C3 regression test for a 121-minute request is in
`src/contract/contract.test.ts`.

## Notes

- No API keys or `.env` file are needed. Never commit `.env`, `node_modules/` or `dist/`.
- All data (Room A-101, bookings B1 10:00–11:00 and B2 14:00–15:00) is fictional.
