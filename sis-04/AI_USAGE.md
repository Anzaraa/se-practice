# AI Usage Disclosure — SIS #04

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Date | Used for | Which files it touched |
| --- | --- | --- | --- | --- |
| Claude | Claude Opus 5.5 | 2026-11-21 | codebase analysis (Task 1), in a separate chat | none (analysis only; risks rewritten by me in report.md 3.1) |
| Claude | Claude Opus 5.5 | 2026-11-21 | improvement plan | report.md 3.2–3.3 (drafted, checked against my code) |
| Claude | Claude Opus 5.5 | 2026-11-21 | feature extension (Task 2) | app/src/rooms.ts, app/src/filter.ts |
| Claude | Claude Opus 5.5 | 2026-11-21 | refactoring (Task 3) | app/src/booking.ts (checkRoom, explainRoom; canBook unchanged), app/src/time.ts, app/src/App.tsx, app/src/components/*.tsx, diagrams/before.puml, diagrams/after.puml, app/README.md |
| Claude | Claude Opus 5.5 | 2026-11-21 | tests (Task 4) | app/src/filter.test.ts, app/src/checkRoom.test.ts, app/src/explain.test.ts; renamed old IDs B1–B11 to W08B1–W08B11 in app/src/booking.test.ts |
| Claude | Claude Opus 5.5 | 2026-11-21 | report drafting | report.md sections 4–8 (drafts; runs, screenshots and section 10 are mine) |


**The assistant wrote, or helped write, tests in `app/`:** yes / no
yes — filter.test.ts, checkRoom.test.ts and explain.test.ts. Before the first run I checked each expected value against F1–F5 and AC1–AC5 with the small catalog inside the test file (e.g. 15 attendees → only the 20- and 30-seat rooms; 650–670 against a 600–660 booking → rejected). Each new test file failed first because the function did not exist yet, and passed only after the code was added.

**Every run pasted in report.md was produced by my code on my machine (or Codespace), unedited:** yes

**Every number in report.md section 7 was measured the way its row says:** yes

**I shared no credentials, keys or private data with any tool:** yes

**Everything I submitted, I can explain and defend in class — including filterRooms, checkRoom and why each module exists:** yes

**Anything I accepted from the AI without fully understanding it:**  
the Tailwind CSS class names in app/src/components/*.tsx and app/src/App.tsx (for example `grid sm:grid-cols-2 gap-3`, `sr-only`, `ring-2 ring-sky-400`). I checked the result by looking at the page in Chrome on a wide and a narrow window (filter-match, switch-a/b and narrow screenshots), but I did not check every class line by line. The logic in rooms.ts, filter.ts and booking.ts I read and can explain.

Signed: Anzara Nurbek
Date: 2026-12-06