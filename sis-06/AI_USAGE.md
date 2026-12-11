# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Claude Opus 5.5 | code-based implementation (Task 2) | `code/index.html`, `code/validate.js`, `code/logic.js`, `code/output.js` (written by the AI, saved by me) |
| Claude | Claude Opus 5.5 | read-only code review (Task 5) | none — "do not modify files" |
| Claude | Claude Opus 5.5 | help with the Check formulas during testing, the draft of `code/test_logic.js`, drafts of report text in §6.2, §7, §8, §9 and §11 | `code/test_logic.js` (drafted by the AI, saved and run by me); no file was changed by the AI directly |


**The low-code platform's built-in AI:** not used

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:**  no

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes 

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** no

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The email regular expression in `code/validate.js` and the nested Check formula with REGEXMATCH and COUNTIFS: I tested them (§5, finding #2) but could not have written them myself. The drafts of §7.1, §8.3 and §9.2 and the wording of the §6.2 and §5 cells were written by Claude from my results; I checked them against my evidence and agree with the decisions. The §6.4 diff was re-joined from wrapped terminal lines, and the §6.3 re-test describes what the page showed rather than raw output.

Signed: Anzara Nurbek
Date: 2026-12-11
