# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Claude Opus 5.5 | the code-based build, with the deck's implementation prompt (Task 3) | app/src/contract/data.ts, app/src/contract/validate.ts, app/src/contract/decide.ts, app/src/contract/contract.test.ts, app/src/ContractChecker.tsx, app/src/App.tsx (I copied each file into the project myself) |
| Google Sheets built-in AI | not used | the low-code build: the builder's own AI, if you used it (Task 4) | none; the three formulas in Checker!B7:B9 were written by Claude Opus 5.5 in the same chat, I pasted them and fixed the separators |
| Claude | Claude Opus 5.5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |


**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
- app/src/contract/decide.ts: the TypeScript type `Exclude<ReasonCode, "invalid_time">` in decide(); I know it means "every reason code except invalid_time", but I could not write it myself.
- Checker!B8 in Google Sheets: the SUMPRODUCT part that checks the overlap; I tested it with T2 and T7, but I do not fully understand how it multiplies the two conditions over the Bookings rows.

Signed: Anzara Nurbek
Date: 2026-12-07