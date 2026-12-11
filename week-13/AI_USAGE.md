# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai) | Claude Opus 5.5 | the change and the regression test (Parts 3–4): it wrote the one-line message change in decide.ts, the C3/C2/C3b tests and the three review fixes, as commands I ran myself | app/src/contract/decide.ts, app/src/contract/contract.test.ts, app/README.md |
| Claude (claude.ai) | Claude Opus 5.5 | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude (claude.ai) | Claude Opus 5.5 | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

Note: the AI review of Part 7 was done by the same assistant that wrote the change, so it is a weak,
self-review check. My classmate's review (§7.1) is the independent one.

**Every line of the change and the test was read by me before I committed it:** yes
<!-- Name anything you committed without reading. -->

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** yes

**I classified every AI finding in §8.2 after checking it myself:** yes

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- If "yes": which one, the exact model, and for which part. -->
The same assistant (Claude Opus 5.5) drafted the text of issues #19 and #20, the PR #21 description,
my replies to the review comments (I edited and posted them), app/README.md, and most of
lab-report.md sections 1–9 from my terminal outputs and screenshots. It also gave me the git commands
step by step. Section 10 (reflection) is my own.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The sed and cat commands that edited decide.ts and contract.test.ts: I checked the result with
git diff and npm test, but I did not write those commands myself.

Signed: Anzara Nurbek
Date: 2026-12-11
