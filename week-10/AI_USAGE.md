# AI Usage Disclosure — Week 10

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Claude Opus 5.5 (`claude-opus-5-5`) | read-only risk review (Task 2) | none — "WITHOUT editing files"; `git status` clean in its copy and in mine |
| same | same | AGENTS.md review and patch draft (Task 6) | `app/AGENTS.md`, only after my approval (F1–F6, F8–F10 approved, F7 modified, extra note rejected) |
| same | same | minimal patches for two risks (Task 8) | `app/src/rules.ts` (new), `app/src/booking.ts`, `app/src/availability.ts` (R1 refactor); `app/AGENTS.md` (R2) |
| same | same | prompt 0 (Task 1); the R1 regression test code (Task 7); drafting most tables and text in `lab-report.md` (§1–§9, not §10) and drafts of this file and `submission.yml` | `app/src/booking.test.ts` (two R1 tests added, nothing removed); `lab-report.md`, `AI_USAGE.md`, `submission.yml` — I pasted, checked and corrected them myself |


**The review in Task 2 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->
The review edited nothing. Separately, in Task 8 the assistant applied the refactor in its **own sandbox
before I approved it**, right after writing "waiting for your approval". Nothing reached my repo (it
has no write access); it told me, reverted it and re-applied the plan after my "approve". I rejected
that first version and noted it in lab-report §8.1 and in the background-agent rules (§9.1).

**I labelled every claim in lab-report.md §3.2 after opening the cited file myself:** yes

**Every change to `app/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you rejected in §8; name here anything you accepted without reading. -->

**I used another assistant as well (to explain a risk, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
A second, separate Claude chat on claude.ai (no access to my repo) for my first attempt at prompt 0
(lab-report §2.3): it could not read `AGENTS.md` and said so. I then used the main assistant above for
the rest of the lab. The same main assistant drafted most of the text in `lab-report.md` (see the table);
§10 is my own text — the assistant only moved my decision word onto the **Decision:** line.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain every score in my register, and why my release decision follows from it, without
the assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
`src/rules.ts`: the generic `<B extends Interval>` and the `Problem` union type with `kind`. I understand what `findProblems` does (it returns the list of reasons, empty = Available) and I checked the behaviour with the tests, but I could not write these TypeScript types myself yet.


Signed: Anzara Nurbek
Date: 2026-12-06