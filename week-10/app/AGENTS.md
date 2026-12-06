# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.

The scope is one fictional room with fictional bookings; never use real names, rooms or timetables.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps; allow bookings that only touch at endpoints.
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Preserve clear UI feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm test` (runs `vitest run`)
- Build: `npm run build`

## You may

- Edit only the files the task names (normally `src/` and `src/booking.test.ts`); never weaken or delete existing tests.
- Do not add packages without the owner's approval.
- Do not add a login, a database or any backend; bookings stay in memory.
- Never commit secrets: no API keys, tokens, passwords or `.env` files.

## Before you finish

- Make sure the page still loads.
- Run `npm test` before proposing a change as done; all tests must pass, and show the output.
- Never deploy or publish anywhere (no Netlify, no `--prod`); a human reviews and decides.
