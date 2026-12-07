# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude | Claude Opus 5.5 | the feature: mock adapter, explain.ts, the button (Task 3) | `src/booking.ts`, `src/explain.ts`, `src/explain.test.ts`, `src/App.tsx` (I pasted its code into my files) |
| Claude | Claude Opus 5.5 | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| ChatGPT | not displayed | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude | Claude Opus 5.5 | the two fixes (Task 7) | `src/explain.ts`, `src/explain.test.ts` |


**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->
ChatGPT was a plain web chat with no access to my files; `git status` showed no change in `week-11/app/`.

**I labelled every finding in §7.3 after verifying it myself:** yes
V1 and V3 I reproduced on my computer with the tests `V1 F2` and `V3 F2`, which failed before the
fixes. For V2, V4 and V5 Claude ran short checks in its own workspace (the "Alex" sentence through
`explainAvailability`, five malformed inputs through `validateInput`, and a comparison of the old and
new `canBook` on 24,576 inputs); I read the code and the results before I chose the labels.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Opus 5.5 (claude.ai) drafted the text of lab-report.md sections 1-8 and of this file and
submission.yml from my runs, and explained the git commands. I checked every terminal output against
my own runs. Section 10 (reflection) I wrote myself without an assistant.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
The regular expressions in `checkOutput` (`src/explain.ts`), SAYS_UNAVAILABLE and the sentence split:
I understand what they check and I tested them with E1-E9, V1 and V3, but I could not write them
myself yet.

Signed: Anzara Nurbek
Date: 2026-12-07
