# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai) | claude-opus-5-5 | read-only risk review (Task 4) | none — "do not modify files" |
| Claude (claude.ai), main chat | claude-opus-5-5 | wrote the Expense Splitter project (the baseline), AGENTS.md, the Strategy patch, the R1 and R4 patches and tests; drafted factual report text (map, tables, safeguards, appendix); translated my Russian answers (weaknesses, decision, reflection) into English | it never touched my repository; I created and edited every file myself in VS Code and made every commit |
| | | | |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes — a new claude.ai chat that only received pasted text; `git status` showed "nothing to commit, working tree clean"

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes — all six are labelled confirmed because I reproduced each one on my computer (evidence/05_percent_80.txt, 07_review_checks.txt, screenshots)

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->
The baseline project itself was not a change: it was written by Claude and I ran and tested it, but did not review it line by line. AGENTS.md, the Strategy patch and the R1 / R4 patches I read before committing (git diff, evidence/08_R1_diff.txt, 09_R4_diff.txt).

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted it
<!-- Say which. The brief asks you to disclose a pasted file. -->
It was pasted into the review chat as part of review_bundle.txt.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes, with this disclosure: I wrote the weaknesses, the release decision and the reflection in Russian and Claude translated them into English without changing the meaning; the L and I scores, the yes/no audit answers, the pattern and release decisions are mine; the wording of the register rows (cause → event → consequence, mitigation, verification plan) and of 9.1 was drafted by Claude and checked by me.

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — the names in the tests and examples (Aru, Dana, Timur) are invented

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The Expense Splitter code in project/splitter/ was written by Claude; I ran it and tested it, but I did not write it and do not fully understand every line, in particular `settle()` in splitter/balances.py.

Signed: Anzara Nurbek
Date: 2026-12-06