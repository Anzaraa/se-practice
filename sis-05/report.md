# SIS #05 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Expense Splitter: a command-line tool that records shared expenses, splits each one (equal / exact / percent) and shows who pays whom |
| Language and stack | Python 3.12, standard library only; pytest for tests, ruff for lint |
| Where it comes from (my own / Smart Campus / other: say what) | other: a small project written with Claude (claude-opus-5-5) on 2026-12-06 for this SIS; I ran and checked it myself. Disclosed in AI_USAGE.md |
| Baseline commit — the project brought in unchanged (§3 of the README) | `0470703` |
| Assistant (tool) | Claude (claude.ai chat) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer: Windows, Python 3.12.10, Git Bash |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.
| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `splitter/__main__.py` runs `python -m splitter` and calls `main()` in `splitter/cli.py` |
| Modules | `splitter/cli.py`: commands add / list / balance and all printing; `splitter/splitting.py`: `split_expense()` splits one expense into shares; `splitter/balances.py`: `compute_balances()` and `settle()` (who pays whom); `splitter/storage.py`: `load_expenses()` / `save_expenses()` read and write `expenses.json` |
| Dependencies (and where they are declared) | runtime: none, standard library only (argparse, json, os); dev: `requirements-dev.txt` lists `pytest` without a version |
| Tests | `tests/test_splitting.py`: 4 pytest tests (equal, percent, exact split; balances and settle) |
| Build / run scripts | none (no Makefile, no pyproject.toml); run with `python -m splitter ...` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m pytest -v` | test | yes | pass | 4 passed, exit 0 (evidence/01_pytest.txt) |
| `pytest -q` | test | yes | fail | exit 2, see evidence/02_pytest_bare.txt |
| `ruff check .` | lint | yes | fail | exit 1, see evidence/03_ruff.txt; ruff 0.17.6 installed with pip, it is not in requirements-dev.txt |
| `python -m splitter --file demo.json add / list / balance` | run | yes | pass | output in evidence/04_run.txt |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
============================= test session starts =============================
platform win32 -- Python 3.12.10, pytest-9.2.0, pluggy-1.7.0 -- C:\Users\Huawei\AppData\Local\Programs\Python\Python312\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Huawei\se-practice\sis-05\project
collecting ... collected 4 items

tests/test_splitting.py::test_equal_split PASSED                         [ 25%]
tests/test_splitting.py::test_percent_split PASSED                       [ 50%]
tests/test_splitting.py::test_exact_split PASSED                         [ 75%]
tests/test_splitting.py::test_balances_and_settle PASSED                 [100%]

============================== 4 passed in 0.01s ==============================
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Percent split does not check that values add up to 100, so an incomplete split is accepted and part of the expense is lost | `splitter/splitting.py` lines 20-22; `--values 50,30` accepted, balance A 50.00 / B -30.00, 20 lost (evidence/05_percent_80.txt) | fact |
| 2 | Tests do not run with plain `pytest`: the import path is not configured (no pytest.ini / pyproject.toml), only `python -m pytest` works, and the README does not explain why | `pytest -q`: `ModuleNotFoundError: No module named 'splitter'`, exit 2 (evidence/02_pytest_bare.txt) | fact |
| 3 | No linter setup: ruff has no config and is not a dev dependency, so style issues go unnoticed | `ruff check .`: 4 × UP031 in `splitter/cli.py` lines 41, 46, 52, 55, exit 1 (evidence/03_ruff.txt); no lint config, ruff not in requirements-dev.txt | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | All existing tests pass | `python -m pytest`: every test passes, exit 0 |
| AC2 | An equal split of 90 between Aru, Dana and Timur paid by Aru gives balances +60 / -30 / -30 and two payments of 30 to Aru | `test_balances_and_settle` in tests/test_splitting.py |
| AC3 | A valid expense (equal, or percent 50,50) is accepted, saved to the `--file` path and shown by `list` | run `add` and `list` with `--file demo.json` (as in evidence/04_run.txt) |
| AC4 | The command line stays the same: `add`, `list`, `balance` and the flags `--payer --people --mode --values --file` | the same demo run works without changes |
| AC5 | The application uses the standard library only | no third-party import in `splitter/`; requirements-dev.txt holds only dev tools |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created (the baseline had none); drafted by Claude (claude-opus-5-5), read and accepted by me; in the same commit I added `ruff` to requirements-dev.txt so the lint command in AGENTS.md exists (a dependency change I reviewed) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: the claude.ai chat cannot read files from my repository, so I paste AGENTS.md together with the code |


### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (table of files) |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` (tests, lint, build check, run) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (1 secrets, 2 production deploys, 3 destructive commands, 4 dependency changes without review) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`splitter/splitting.py` lines 13-24: one function holds an `if / elif / elif / else` chain on the `mode` string, one branch per split mode. Adding a new mode (for example "shares") means editing the middle of this function, and the list of mode names is repeated as text in `splitter/cli.py` line 20 (`help="equal, exact or percent"`), so the two can drift apart.

### 4.2 The pattern I evaluated

Strategy: one small function per mode with the same signature `(amount, people, values) -> shares`, and a dictionary `SPLIT_STRATEGIES` from the mode name to the function; `split_expense()` only looks the strategy up. A new mode becomes one new function plus one dictionary entry. Adapter does not fit: there is no second interface to adapt (one storage format, one caller).

### 4.3 My decision, before and after

**Decision:** applied

The `if / elif` chain was replaced by one function per mode and a dictionary, with no change in behaviour: the public function `split_expense()` keeps the same arguments and results, and the same 4 tests pass. I applied it because the next feature I would add is a new split mode, and now that is one function and one dictionary entry instead of another branch in the middle of a long function. Trade-off: the file grew from 25 to 35 lines. The duplicated mode list in `cli.py` line 20 is still there; it is not changed in this refactoring.

Before:
    split_expense(amount, people, mode, values)   # if / elif / elif / else on mode

After:
    _split_equal(amount, people, values)
    _split_exact(amount, people, values)
    _split_percent(amount, people, values)
    SPLIT_STRATEGIES = {"equal": ..., "exact": ..., "percent": ...}
    split_expense(amount, people, mode, values)   # looks up SPLIT_STRATEGIES[mode]

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
============================= test session starts =============================
platform win32 -- Python 3.12.10, pytest-9.2.0, pluggy-1.7.0 -- C:\Users\Huawei\AppData\Local\Programs\Python\Python312\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Huawei\se-practice\sis-05\project
collecting ... collected 4 items

tests/test_splitting.py::test_equal_split PASSED                         [ 25%]
tests/test_splitting.py::test_percent_split PASSED                       [ 50%]
tests/test_splitting.py::test_exact_split PASSED                         [ 75%]
tests/test_splitting.py::test_balances_and_settle PASSED                 [100%]

============================== 4 passed in 0.02s ==============================
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
