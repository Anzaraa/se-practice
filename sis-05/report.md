# SIS #05 — Report

**Name:** Anzara Nurbek
**Group:** SE-Monday, 16:00-19:00
**Date:** 2026-12-06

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
I used a new chat in Claude (claude.ai), separate from the chat where the project was prepared. The assistant only received text that I pasted: my prompt and review_bundle.txt (AGENTS.md, README.md, requirements-dev.txt, splitter/*.py, tests/*.py with line numbers). It had no access to my repository. After the review `git status` showed "nothing to commit, working tree clean". The answer says the assistant ran two small Python checks of its own (100/3 rounding and json NaN); it did not run the project tests.

What you sent, exactly: 
In the pasted answer I added one space before the five numbered headings (## 1. … ## 5.) so the checker does not read them as report sections; the text is otherwise unedited.

```text
You are a code reviewer. Below is the code of a small Python project, Expense Splitter (folder sis-05/project),
pasted as text: AGENTS.md, README.md, requirements-dev.txt, splitter/*.py, tests/*.py.
Line numbers are shown on the left. You have no access to my files, only to this text.

## Hard constraints

1. DO NOT MODIFY ANYTHING. Do not rewrite the project files and do not send corrected versions
   of whole files. The task is analysis only.
2. DO NOT INVENT TEST RESULTS. You cannot run the tests, so do not claim
   that any test passes or fails. In the section about tests, write
   "Tests were not run". If the code suggests that a test will probably fail,
   mark it with the word "assumption" and explain why.
3. Do not invent lines or code that are not in the text. Every statement must be based
   on a specific place in the code.

## Task

Find the risks in the project and sort them into five categories:

- **correctness**: errors in logic and calculations, edge cases, rounding,
  wrong or incomplete input validation, mismatches between the code, the README and the tests.
- **maintainability**: readability, structure, duplication, missing tests
  for important branches, difficulty of extension.
- **security**: work with files and paths, handling of untrusted input,
  corruption or loss of data.
- **dependency**: Python and library versions, unpinned dependencies,
  reproducibility of the environment.
- **agent operations**: risks for an AI agent or automation working with this repository:
  commands with side effects, files created in the current folder,
  unclear instructions in README and AGENTS.md, what can go wrong in an automated run.

If no risks were found in a category, say so: "No risks found".
Do not invent risks just to fill the table.

## Answer format

For each category, a table:

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity (high/medium/low) |

Requirements:
- For EACH risk, give the file and the line number (or a range, e.g. 19–31).
  If the risk is about something missing (e.g. no test), give the file and line
  it relates to.
- Where possible, give a concrete example: what input goes in and what comes out.

At the end:
1. **Test status**: "Tests were not run", plus assumptions, if any.
2. **Top 3 risks** to fix first, with a short explanation (no fix code).

Code of the project:
[+ the full text of review_bundle.txt: the project files with line numbers]
```

The answer, pasted unedited:

```text
# Code review: Expense Splitter (`sis-05/project`)

I didn't modify any project files and I didn't run the tests. The only code I ran was two small standalone checks of Python's own behaviour: `100/3` rounded to 2 places, times 3, gives `99.99`, and `json.dumps(float('nan'))` writes `NaN`. Every other finding comes from reading the pasted code.

 ## 1. Correctness

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity |
|---|---|---|---|---|---|
| C1 | `splitter/splitting.py` | 14–15 | **Exact mode** never checks that the values add up to the amount. | `add dinner 100 --payer Aru --people Aru,Dana --mode exact --values 60,30`. Shares total 90, but the payer is credited 100 (`balances.py` 11). Balances become Aru +40, Dana −30 and add up to +10, not 0. `settle` prints "Dana pays Aru 30.00", and 10 is never assigned to anyone. No error is shown. | high |
| C2 | `splitter/splitting.py` | 18–19 | **Percent mode** never checks that the percentages add up to 100. | `add taxi 100 --payer Aru --people Aru,Dana --mode percent --values 50,30` gives shares 50 and 30. 20% of the expense disappears without any message. Values like `150,50` charge people for more than was paid. | high |
| C3 | `splitter/splitting.py` | 15, 19 | `zip(people, values)` quietly drops extra items when the two lists have different lengths. | `--people Aru,Dana,Timur --mode exact --values 60,40` leaves Timur with no share at all. With `--values 60,40,10` and two people, the 10 is ignored. | high |
| C4 | `splitter/cli.py` + `splitter/splitting.py` | cli 29–40; splitting 15, 19 | `add` saves the expense **without ever calling `split_expense`**, so bad input is only caught later by `balance`. | `add x 50 --payer Aru --people Aru,Dana --mode exact` (no `--values`) is saved. Every later `balance` then crashes with `TypeError: 'NoneType' object is not iterable`. The same happens with `--mode foo` (`ValueError: unknown mode: foo`, splitting 34) and with `--values a,b` (`ValueError: could not convert string to float`). The data file stays broken until someone edits the JSON by hand. | high |
| C5 | `splitter/cli.py` | 26–59 (no try/except anywhere) | `AGENTS.md` line 59 says "`cli.py` turns [ValueError] into a one-line error", but `cli.py` has no error handling at all. | Bad input (see C4) shows a full Python traceback, not a one-line message. | medium |
| C6 | `splitter/splitting.py` | 9–11 | **Equal split rounds each share** and throws away the remainder. | `add x 100 --payer Aru --people Aru,Dana,Timur` gives each share as `round(33.333…, 2) = 33.33`, which totals 99.99. Balances: Aru +66.67, Dana −33.33, Timur −33.33. They add up to +0.01, and `settle` leaves that 0.01 unpaid. The error grows with every expense like this. | medium |
| C7 | `splitter/splitting.py` | 9–11 | Duplicate names collapse into one dict key, but the division still counts them. | `--people Aru,Dana,Dana` with amount 90 gives a share of 30 per name, but the dict is `{Aru: 30, Dana: 30}`. Only 60 of the 90 is charged. | medium |
| C8 | `splitter/cli.py` | 34, 18 | Names aren't trimmed or normalised. | `--people "Aru, Dana"` creates a person called `" Dana"` (with a leading space), who is different from `"Dana"`. `--payer aru` and `Aru` are also two different people. Balances end up split across these near-duplicate names. | medium |
| C9 | `splitter/cli.py` | 17 | `amount` accepts any float: negative, zero, `nan`, `inf`. | `add x nan --payer Aru --people Aru,Dana` is saved as `NaN` (not valid standard JSON), and every balance for those people becomes `nan`. `add x -50 …` reverses who owes whom. Nothing rejects these values. | medium |
| C10 | `splitter/cli.py` | 34 | An empty `--people` value becomes a person with an empty name. | `--people ""` → `"".split(",")` → `[""]`, so the whole amount is charged to a nameless person. When called directly, `split_expense(90, [])` raises `ZeroDivisionError` (splitting 10). | low |
| C11 | `splitter/splitting.py` vs `AGENTS.md` | splitting 15; AGENTS.md 58 | `AGENTS.md` says shares are rounded to 2 decimals, but exact mode doesn't round. | `--values 33.333,66.667` keeps 3 decimals in the shares. The difference is small, but the code doesn't match the documented convention. | low |

 ## 2. Maintainability

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity |
|---|---|---|---|---|---|
| M1 | `tests/test_splitting.py` | 1–24 (whole file) | Important branches have no tests: unknown mode (splitting 31–34), values/people count mismatch, sums ≠ total, rounding remainder, several creditors in `settle`, an empty list. | The current tests only cover "happy" inputs that divide evenly (90/3, 75/25, 60/40), so C1–C3 and C6 aren't detected. | high |
| M2 | `tests/` vs `AGENTS.md` | AGENTS.md 20; test_splitting.py 1 | `AGENTS.md` says "one file per module", but there's a single test file that also tests `balances.py`, and there are no tests for `storage.py` or `cli.py`. | Nothing checks storage (load/save round-trip, missing or corrupt file) or the CLI (parsing, output, exit codes). C4 and C5 can't be caught. | medium |
| M3 | `splitter/cli.py` | 10–59 | `main()` handles parsing, loading and all three commands in one if/elif chain. | Every new command makes the function longer, and none of the branches can be tested on their own without capturing stdout. | low |
| M4 | `splitter/cli.py`, `splitter/balances.py` | cli 30–38, 47; balances 10 | The expense record format (`description`, `amount`, `payer`, `people`, `mode`, `values`) is only implied by string keys repeated across modules. The default `"equal"` appears in three places (cli 20, cli 47, balances 10). | Renaming a field or changing the default means editing several files, and nothing catches a mismatch. | low |
| M5 | `splitter/balances.py` | 17–32 | `settle` uses mutable two-item lists (`[p, b]`) and two index counters, and has no comment explaining the greedy approach. | It's hard to see that it doesn't minimise the number of transfers, and it's hard to change safely. | low |

 ## 3. Security

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity |
|---|---|---|---|---|---|
| S1 | `splitter/storage.py` | 16–18 | The save isn't atomic: `open(path, "w")` empties the file before writing. | If the process is killed, the disk fills up, or `json.dump` fails partway through, `expenses.json` is left empty or half-written, and all earlier expenses are lost. There's no backup or temp-file-and-rename. | medium |
| S2 | `splitter/storage.py`, `splitter/balances.py` | storage 12–13; balances 9–13 | The loaded JSON is trusted without checking its structure. | A file containing `{}` makes `add` crash with `AttributeError: 'dict' object has no attribute 'append'` (cli 39). An entry without `"payer"` causes a `KeyError` in `balance`. Invalid JSON causes a `JSONDecodeError` traceback. | medium |
| S3 | `splitter/cli.py` | 27, 40 | Lost update: the file is read at line 27 and written at line 40 with no lock. | Two `add` commands running at the same time each read the old list, and the second write deletes the first expense. | low |
| S4 | `splitter/cli.py` | 12 | `--file` takes any path, with no check that it's an expense file. | `--file some/other.json add …` will overwrite any file that is a JSON list, and will create new files anywhere the user can write. This matters mainly for automated runs (see A1). | low |

 ## 4. Dependency

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity |
|---|---|---|---|---|---|
| D1 | `requirements-dev.txt` | 1–2 | `pytest` and `ruff` have no pinned versions, and there's no lock file. | Each `pip install` can pull a different version. A new ruff release can add or change rules, so `ruff check .` can start failing (or passing) with no code change. Setups can't be reproduced exactly. | medium |
| D2 | (none of the pasted files) | `AGENTS.md` 27, 56; `README.md` 8 | Python 3.10+ is stated but nothing enforces it. None of the pasted files sets `python_requires` (no `pyproject.toml`/`setup.cfg`), and no ruff config file is included. | Ruff runs with its default settings, which depend on the version (this makes D1 worse). The required version only lives in prose, so tools can't check it. | low |
| D3 | `README.md` | 10–12 | The README setup runs `pip install` with no virtual environment (`AGENTS.md` 30–32 has one). | On systems that block pip installs into the system Python, this fails with "externally-managed-environment". Otherwise it installs into the global Python. | low |

 ## 5. Agent operations

| # | File | Line(s) | Risk | Why it is a problem (example input → result) | Severity |
|---|---|---|---|---|---|
| A1 | `README.md` vs `AGENTS.md`; `splitter/storage.py` | README 17–20, 23; storage 6; cli 12 | The README examples leave out `--file`, so they write to `expenses.json` in the current folder. This conflicts with `AGENTS.md` 50–51 and the rule against touching a real `expenses.json` (AGENTS.md 80). | An agent that follows the README (`python -m splitter add "groceries" 90 …`) changes the real data file. A typo there (C4) can make `balance` unusable. | high |
| A2 | `AGENTS.md` | 40–48 | Commands that write files are listed as "safe to run at any time". The `add` command appends to `/tmp/demo.json`, and that file stays between runs. | Running the same commands twice gives different `balance` output, because the expenses build up, so automated checks aren't repeatable. On Windows, `/tmp/demo.json` points to `\tmp\` on the current drive, and if that folder doesn't exist the command fails with `FileNotFoundError` (storage 17). | medium |
| A3 | `splitter/storage.py`; `splitter/cli.py` | storage 6; cli 12, 27 | The data file path depends on the working directory. | Running from a different folder quietly uses (or creates) a different `expenses.json`. Running from outside `project/` fails with `ModuleNotFoundError`, which `AGENTS.md` 51–52 only partly warns about. | medium |
| A4 | `AGENTS.md` | 66–67 | It refers to a "risk register" (`test_R1_...`) that isn't among the pasted files. | An agent can't tell which R-numbers exist and may invent them. | low |
| A5 | `AGENTS.md` | 65, 78 | It says to paste the output "in the PR", but also says not to push to `main` or merge, and never says whether pushing a branch or opening a PR is allowed. | An automated run has to guess where the line is between allowed and forbidden git actions. | low |
| A6 | `AGENTS.md` | 32 | Setup requires `pip install` over the network. | In a sandbox with no network, setup fails and the "safe commands" (pytest, ruff) can't run. An agent may then be tempted to say tests passed without running them, which `AGENTS.md` line 69 forbids. | low |

---

## Test status

**Tests were not run.**

**Assumption:** all four existing tests in `tests/test_splitting.py` will probably pass. Every case divides evenly, so no rounding is involved: 90/3 = 30.0, 200×75/100 = 150.0, and `float("60") == 60`. Python treats `30.0 == 30` as equal. If you follow `settle` by hand for `{Aru: 60, Dana: -30, Timur: -30}`, you get exactly `[("Dana","Aru",30), ("Timur","Aru",30)]`. These tests passing doesn't show the logic is right, because they never use the inputs from C1–C3, C6 or C7.

## Top 3 risks to fix first

1. **C1–C3: exact and percent splits aren't validated.** This is the most serious class of bug because the tool gives wrong money results without any error: shares that don't add up to the amount, or people silently dropped because the list lengths differ. Balances stop adding up to zero, and `settle` reports incomplete payments as if they were correct.
2. **C4 + C5: `add` saves input it never checked, and the CLI doesn't handle errors.** One mistyped mode or a missing `--values` is written to disk, and from then on every `balance` crashes with a traceback until someone edits the JSON by hand. This also goes against the error-handling rule in `AGENTS.md`.
3. **A1 (together with S1): the default `expenses.json` and README examples without `--file`.** Anyone, human or agent, who follows the README changes the real data file. Since saves aren't atomic (S1) and invalid input gets saved (C4), one bad automated run can corrupt or wipe the data. That's the exact situation `AGENTS.md` tries to forbid.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C2: percent mode does not check that percentages add up to 100 | correctness | `add lunch 100 ... --mode percent --values 50,30`, then `balance` | confirmed | accepted without error; A 50.00, B -30.00, 20 lost (evidence/05_percent_80.txt) |
| 2 | C3: `zip()` drops a person when there are fewer values than people | correctness | `add dinner 100 --people Aru,Dana,Timur --mode exact --values 60,40`, then `balance` | confirmed | Timur is missing from the balance: Aru 40.00, Dana -40.00 (evidence/07_review_checks.txt) |
| 3 | C4: `add` saves an expense that cannot be split, then every `balance` crashes | correctness | `add x 50 ... --mode exact` (no --values), then `balance` twice | confirmed | "Added: x 50.00", then `TypeError: 'NoneType' object is not iterable` at splitting.py line 15, both times (evidence/07_review_checks.txt) |
| 4 | S2: a corrupt expenses file is not handled | security | wrote `{"broken": ` to t4.json, ran `list` | confirmed | full traceback, `json.decoder.JSONDecodeError` from storage.py line 13 (evidence/07_review_checks.txt) |
| 5 | D1: dev dependencies are not pinned | dependency | `cat requirements-dev.txt` | confirmed | only `pytest` and `ruff`, no versions, no lock file |
| 6 | A1: README examples write to the real expenses.json | agent operations | `grep -n "python -m splitter" README.md` | confirmed | README lines 17-20 have no `--file`, so they use expenses.json in the current folder; AGENTS.md says to use `--file` with a throw-away path |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | no check that percentages add up to 100 (or exact values to the amount) → a user types 50,30 → part of the expense is assigned to nobody and balances are wrong | `splitter/splitting.py` (`_split_percent`, `_split_exact`); `splitter/cli.py` add | evidence/05_percent_80.txt: 50,30 accepted, A 50.00 / B -30.00, 20 lost | confirmed | 2 | 3 | 6 | check the sum before saving; reject with a one-line error | Anzara Nurbek | `test_R1_...` fails before the fix and passes after |
| R2 | correctness | `add` never checks mode or values → an expense without `--values` (or with an unknown mode) is saved → every later `balance` crashes until the JSON is edited by hand | `splitter/cli.py` lines 29-40 | evidence/07_review_checks.txt: "Added: x 50.00", then `TypeError` twice | confirmed | 2 | 2 | 4 | validate mode and required values before saving | Anzara Nurbek | a test that adds `--mode exact` without values and expects exit 2 |
| R3 | security | `load_expenses()` does not handle invalid JSON → the file gets corrupted → every command shows a traceback | `splitter/storage.py` lines 12-13 | evidence/07_review_checks.txt: `JSONDecodeError` traceback on `list` | confirmed | 1 | 2 | 2 | catch the error, print one line; atomic save | Anzara Nurbek | a test with a corrupt file expecting exit 2 and no traceback |
| R4 | correctness | `zip(people, values)` stops at the shorter list → fewer values than people → a person silently drops out of the split | `splitter/splitting.py` lines 15, 19 | evidence/07_review_checks.txt: `--people Aru,Dana,Timur --values 60,40`, Timur missing | confirmed | 2 | 3 | 6 | reject when the number of values differs from the number of people | Anzara Nurbek | `test_R4_...` fails before the fix and passes after |
| R5 | dependency | dev tools have no versions → a new ruff or pytest release → lint or tests change result with no code change | `requirements-dev.txt` | `cat requirements-dev.txt`: `pytest`, `ruff`, no versions | confirmed | 2 | 1 | 2 | pin versions (pytest==9.2.0, ruff==0.17.6) | Anzara Nurbek | `pip install -r requirements-dev.txt` then `ruff --version` |
| R6 | agent operations | README examples have no `--file` → an agent or user copies them → the real `expenses.json` is changed | `README.md` lines 17-20 | `grep -n "python -m splitter" README.md`: no `--file` | confirmed | 2 | 2 | 4 | add `--file demo.json` to the README examples | Anzara Nurbek | grep README for `--file` |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6 (L 2 × I 3): confirmed in evidence/05_percent_80.txt; a typo in the percentages is a common input mistake (L 2), and the result is wrong money with no error shown (I 3).
2. **R4** — score 6 (L 2 × I 3): confirmed in evidence/07_review_checks.txt; a missing value for one person is a plausible typo (L 2), and that person silently pays nothing (I 3).

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python -m pytest` runs all tests: 9 passed (evidence/10_final_pytest.txt) |
| 1b | Lint or type check | no | ruff is listed in requirements-dev.txt and AGENTS.md, but there is no ruff config file; it runs on defaults and fails with 4 UP031 (evidence/10_final_ruff.txt) |
| 1c | Build or run from a clean copy | yes | `python -m splitter --file demo.json add / balance` works with the standard library only (evidence/10_final_run.txt) |
| 1d | Pinned dependencies | no | the app has no third-party dependencies, but requirements-dev.txt lists `pytest` and `ruff` with no versions (R5) |
| 2a | README accurate | yes | the README commands `pip install -r requirements-dev.txt`, `python -m splitter ...` and `python -m pytest` work as written (evidence/01_pytest.txt, 04_run.txt) |
| 2b | Reproducible setup | no | README has no virtual-environment step and does not explain that bare `pytest` fails (evidence/02_pytest_bare.txt) |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | project/AGENTS.md, `## Safe commands` and `## Forbidden actions`; checker P3-P5 PASS |
| 3a | CI | no | no `.github/workflows/` or other CI file in project/ |
| 3b | Logging an agent can read | no | only validation errors are one line (`error: ...`); other failures are full tracebacks (evidence/07_review_checks.txt); no logging module |
| 3c | Security safeguards | no | input validation only for R1 and R4; no secret scanning, no dependency audit |
| 3d | Review gate before merge | no | AGENTS.md forbids merging, but no branch protection or required review is set up that I can show |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

- 1b: a ruff configuration (for example `[tool.ruff]` in a `pyproject.toml` or a `ruff.toml`) and `ruff check .` passing with exit code 0.
- 1d: pinned versions in requirements-dev.txt, e.g. `pytest==9.2.0` and `ruff==0.17.6` (the versions I installed).
- With 1b and 1d fixed, rows 1a-1d are 4 of 4 and Level 1 is reached; Level 2 would then also need 2b (a venv step in the README and a pytest config so bare `pytest` works).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**
New `splitter/validation.py` with `validate_expense()`: for `percent` and `exact` modes it adds up the values and rejects the expense if the total differs from 100 (percent) or from the amount (exact) by more than 0.01. `splitter/cli.py` calls it in `add` before saving; on an error it prints one line `error: ...` to stderr and returns exit code 2, so nothing is written. I rejected the assistant's first, larger patch that validated everything at once (amount, names, mode, missing values, counts) in one commit: I kept this change to R1 only, so each mitigation can be tested and reviewed on its own.

The test that fails before the fix (or why a test is not feasible):

```text
============================= test session starts =============================
platform win32 -- Python 3.12.10, pytest-9.2.0, pluggy-1.7.0 -- C:\Users\Huawei\AppData\Local\Programs\Python\Python312\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Huawei\se-practice\sis-05\project
collecting ... collected 7 items

tests/test_R1_split_sums.py::test_R1_percent_not_100_is_rejected FAILED  [ 14%]
tests/test_R1_split_sums.py::test_R1_exact_not_equal_to_amount_is_rejected FAILED [ 28%]
tests/test_R1_split_sums.py::test_R1_correct_percent_is_still_accepted PASSED [ 42%]
tests/test_splitting.py::test_equal_split PASSED                         [ 57%]
tests/test_splitting.py::test_percent_split PASSED                       [ 71%]
tests/test_splitting.py::test_exact_split PASSED                         [ 85%]
tests/test_splitting.py::test_balances_and_settle PASSED                 [100%]

================================== FAILURES ===================================
_____________________ test_R1_percent_not_100_is_rejected _____________________

tmp_path = WindowsPath('C:/Users/Huawei/AppData/Local/Temp/pytest-of-Huawei/pytest-0/test_R1_percent_not_100_is_rej0')
capsys = <_pytest.capture.CaptureFixture object at 0x0000021CACE41C10>

    def test_R1_percent_not_100_is_rejected(tmp_path, capsys):
        code = run(tmp_path, "add", "lunch", "100", "--payer", "A", "--people", "A,B",
                   "--mode", "percent", "--values", "50,30")
>       assert code == 2
E       assert 0 == 2

tests\test_R1_split_sums.py:20: AssertionError
---------------------------- Captured stdout call -----------------------------
Added: lunch 100.00 paid by A
________________ test_R1_exact_not_equal_to_amount_is_rejected ________________

tmp_path = WindowsPath('C:/Users/Huawei/AppData/Local/Temp/pytest-of-Huawei/pytest-0/test_R1_exact_not_equal_to_amo0')
capsys = <_pytest.capture.CaptureFixture object at 0x0000021CACE43500>

    def test_R1_exact_not_equal_to_amount_is_rejected(tmp_path, capsys):
        code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
                   "--mode", "exact", "--values", "60,30")
>       assert code == 2
E       assert 0 == 2

tests\test_R1_split_sums.py:28: AssertionError
---------------------------- Captured stdout call -----------------------------
Added: dinner 100.00 paid by Aru
=========================== short test summary info ===========================
FAILED tests/test_R1_split_sums.py::test_R1_percent_not_100_is_rejected - ass...
FAILED tests/test_R1_split_sums.py::test_R1_exact_not_equal_to_amount_is_rejected
========================= 2 failed, 5 passed in 0.13s =========================
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/splitter/cli.py b/sis-05/project/splitter/cli.py
index 24d4f1a..4574892 100644
--- a/sis-05/project/splitter/cli.py
+++ b/sis-05/project/splitter/cli.py
@@ -5,7 +5,7 @@ import sys
 
 from splitter.balances import compute_balances, settle
 from splitter.storage import DEFAULT_FILE, load_expenses, save_expenses
-
+from splitter.validation import validate_expense
 
 def main(argv=None):
     parser = argparse.ArgumentParser(prog="splitter", description="Split shared expenses.")
@@ -36,6 +36,11 @@ def main(argv=None):
         }
         if args.values:
             expense["values"] = args.values.split(",")
+        try:
+            validate_expense(expense)
+        except ValueError as err:
+            print(f"error: {err}", file=sys.stderr)
+            return 2
         expenses.append(expense)
         save_expenses(expenses, args.file)
         print("Added: %s %.2f paid by %s" % (args.description, args.amount, args.payer))
diff --git a/sis-05/project/splitter/validation.py b/sis-05/project/splitter/validation.py
new file mode 100644
index 0000000..851c823
--- /dev/null
+++ b/sis-05/project/splitter/validation.py
@@ -0,0 +1,14 @@
+"""Check an expense before it is saved, so a wrong split never reaches the file."""
+
+TOLERANCE = 0.01  # one cent
+
+
+def validate_expense(expense):
+    """Raise ValueError with a clear message if the expense cannot be split correctly."""
+    mode = expense.get("mode", "equal")
+    values = expense.get("values")
+    if mode in ("percent", "exact") and values is not None:
+        total = sum(float(v) for v in values)
+        expected = 100 if mode == "percent" else expense["amount"]
+        if abs(total - expected) > TOLERANCE:
+            raise ValueError(f"{mode} values add up to {total:.2f}, expected {expected:.2f}")
\ No newline at end of file
diff --git a/sis-05/project/tests/test_R1_split_sums.py b/sis-05/project/tests/test_R1_split_sums.py
new file mode 100644
index 0000000..685aafa
--- /dev/null
+++ b/sis-05/project/tests/test_R1_split_sums.py
@@ -0,0 +1,37 @@
+"""R1: percentages or exact amounts that do not add up are accepted and money is lost."""
+
+import json
+
+from splitter.cli import main
+
+
+def run(tmp_path, *args):
+    return main(["--file", str(tmp_path / "e.json"), *args])
+
+
+def saved(tmp_path):
+    path = tmp_path / "e.json"
+    return json.loads(path.read_text()) if path.exists() else []
+
+
+def test_R1_percent_not_100_is_rejected(tmp_path, capsys):
+    code = run(tmp_path, "add", "lunch", "100", "--payer", "A", "--people", "A,B",
+               "--mode", "percent", "--values", "50,30")
+    assert code == 2
+    assert "error:" in capsys.readouterr().err
+    assert saved(tmp_path) == []
+
+
+def test_R1_exact_not_equal_to_amount_is_rejected(tmp_path, capsys):
+    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
+               "--mode", "exact", "--values", "60,30")
+    assert code == 2
+    assert "error:" in capsys.readouterr().err
+    assert saved(tmp_path) == []
+
+
+def test_R1_correct_percent_is_still_accepted(tmp_path):
+    code = run(tmp_path, "add", "taxi", "40", "--payer", "Dana", "--people", "Aru,Dana",
+               "--mode", "percent", "--values", "50,50")
+    assert code == 0
+    assert len(saved(tmp_path)) == 1
\ No newline at end of file
```

### 8.2 The second mitigation

**Risk:** R4

**What I changed, and what I rejected from the assistant's proposal:**
`validate_expense()` in `splitter/validation.py` now also rejects an expense when the number of `--values` differs from the number of `--people` (fewer or more), before the sum check from R1. It reuses the same error path in `cli.py` (one line `error: ...`, exit code 2, nothing saved). I rejected the larger all-in-one validation patch here too and added only the count check, so the R4 test fails on its own before this change.

The test that fails before the fix (or why a test is not feasible):

```text
============================= test session starts =============================
platform win32 -- Python 3.12.10, pytest-9.2.0, pluggy-1.7.0 -- C:\Users\Huawei\AppData\Local\Programs\Python\Python312\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Huawei\se-practice\sis-05\project
collecting ... collected 9 items

tests/test_R1_split_sums.py::test_R1_percent_not_100_is_rejected PASSED  [ 11%]
tests/test_R1_split_sums.py::test_R1_exact_not_equal_to_amount_is_rejected PASSED [ 22%]
tests/test_R1_split_sums.py::test_R1_correct_percent_is_still_accepted PASSED [ 33%]
tests/test_R4_values_count.py::test_R4_fewer_values_than_people_is_rejected FAILED [ 44%]
tests/test_R4_values_count.py::test_R4_more_values_than_people_is_rejected FAILED [ 55%]
tests/test_splitting.py::test_equal_split PASSED                         [ 66%]
tests/test_splitting.py::test_percent_split PASSED                       [ 77%]
tests/test_splitting.py::test_exact_split PASSED                         [ 88%]
tests/test_splitting.py::test_balances_and_settle PASSED                 [100%]

================================== FAILURES ===================================
________________ test_R4_fewer_values_than_people_is_rejected _________________

tmp_path = WindowsPath('C:/Users/Huawei/AppData/Local/Temp/pytest-of-Huawei/pytest-2/test_R4_fewer_values_than_peop0')
capsys = <_pytest.capture.CaptureFixture object at 0x000001CE65CBD1C0>

    def test_R4_fewer_values_than_people_is_rejected(tmp_path, capsys):
        code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana,Timur",
                   "--mode", "exact", "--values", "60,40")
>       assert code == 2
E       assert 0 == 2

tests\test_R4_values_count.py:20: AssertionError
---------------------------- Captured stdout call -----------------------------
Added: dinner 100.00 paid by Aru
_________________ test_R4_more_values_than_people_is_rejected _________________

tmp_path = WindowsPath('C:/Users/Huawei/AppData/Local/Temp/pytest-of-Huawei/pytest-2/test_R4_more_values_than_peopl0')
capsys = <_pytest.capture.CaptureFixture object at 0x000001CE65CBE510>

    def test_R4_more_values_than_people_is_rejected(tmp_path, capsys):
        code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
                   "--mode", "percent", "--values", "50,30,20")
>       assert code == 2
E       assert 0 == 2

tests\test_R4_values_count.py:28: AssertionError
---------------------------- Captured stdout call -----------------------------
Added: dinner 100.00 paid by Aru
=========================== short test summary info ===========================
FAILED tests/test_R4_values_count.py::test_R4_fewer_values_than_people_is_rejected
FAILED tests/test_R4_values_count.py::test_R4_more_values_than_people_is_rejected
========================= 2 failed, 7 passed in 0.14s =========================
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/splitter/validation.py b/sis-05/project/splitter/validation.py
index 851c823..0b504a6 100644
--- a/sis-05/project/splitter/validation.py
+++ b/sis-05/project/splitter/validation.py
@@ -7,6 +7,9 @@ def validate_expense(expense):
     """Raise ValueError with a clear message if the expense cannot be split correctly."""
     mode = expense.get("mode", "equal")
     values = expense.get("values")
+    people = expense["people"]
+    if values is not None and len(values) != len(people):
+        raise ValueError(f"{len(values)} values for {len(people)} people")
     if mode in ("percent", "exact") and values is not None:
         total = sum(float(v) for v in values)
         expected = 100 if mode == "percent" else expense["amount"]
diff --git a/sis-05/project/tests/test_R4_values_count.py b/sis-05/project/tests/test_R4_values_count.py
new file mode 100644
index 0000000..e98113f
--- /dev/null
+++ b/sis-05/project/tests/test_R4_values_count.py
@@ -0,0 +1,30 @@
+"""R4: fewer values than people silently drops a person from the split."""
+
+import json
+
+from splitter.cli import main
+
+
+def run(tmp_path, *args):
+    return main(["--file", str(tmp_path / "e.json"), *args])
+
+
+def saved(tmp_path):
+    path = tmp_path / "e.json"
+    return json.loads(path.read_text()) if path.exists() else []
+
+
+def test_R4_fewer_values_than_people_is_rejected(tmp_path, capsys):
+    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana,Timur",
+               "--mode", "exact", "--values", "60,40")
+    assert code == 2
+    assert "error:" in capsys.readouterr().err
+    assert saved(tmp_path) == []
+
+
+def test_R4_more_values_than_people_is_rejected(tmp_path, capsys):
+    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
+               "--mode", "percent", "--values", "50,30,20")
+    assert code == 2
+    assert "error:" in capsys.readouterr().err
+    assert saved(tmp_path) == []
\ No newline at end of file
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ python -m pytest -v
============================= test session starts =============================
platform win32 -- Python 3.12.10, pytest-9.2.0, pluggy-1.7.0 -- C:\Users\Huawei\AppData\Local\Programs\Python\Python312\python.exe
cachedir: .pytest_cache
rootdir: C:\Users\Huawei\se-practice\sis-05\project
collecting ... collected 9 items

tests/test_R1_split_sums.py::test_R1_percent_not_100_is_rejected PASSED  [ 11%]
tests/test_R1_split_sums.py::test_R1_exact_not_equal_to_amount_is_rejected PASSED [ 22%]
tests/test_R1_split_sums.py::test_R1_correct_percent_is_still_accepted PASSED [ 33%]
tests/test_R4_values_count.py::test_R4_fewer_values_than_people_is_rejected PASSED [ 44%]
tests/test_R4_values_count.py::test_R4_more_values_than_people_is_rejected PASSED [ 55%]
tests/test_splitting.py::test_equal_split PASSED                         [ 66%]
tests/test_splitting.py::test_percent_split PASSED                       [ 77%]
tests/test_splitting.py::test_exact_split PASSED                         [ 88%]
tests/test_splitting.py::test_balances_and_settle PASSED                 [100%]

============================== 9 passed in 0.06s ==============================

$ ruff check .
UP031 Use format specifiers instead of percent format
  --> splitter\cli.py:47:15
   |
45 |         expenses.append(expense)
46 |         save_expenses(expenses, args.file)
47 |         print("Added: %s %.2f paid by %s" % (args.description, args.amount, args.payer))
   |               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
48 |     elif args.command == "list":
49 |         if not expenses:
   |
help: Replace with format specifiers
   |
46 |         save_expenses(expenses, args.file)
   -         print("Added: %s %.2f paid by %s" % (args.description, args.amount, args.payer))
47 +         print("Added: {} {:.2f} paid by {}".format(args.description, args.amount, args.payer))
48 |     elif args.command == "list":
   |
note: This is an unsafe fix and may change runtime behavior

UP031 Use format specifiers instead of percent format
  --> splitter\cli.py:52:19
   |
50 |             print("No expenses yet.")
51 |         for n, e in enumerate(expenses, 1):
52 |             print("%d. %s - %.2f paid by %s, split %s between %s"
   |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
53 |                   % (n, e["description"], e["amount"], e["payer"], e.get("mode", "equal"),
54 |                      ", ".join(e["people"])))
   |
help: Replace with format specifiers

UP031 Use format specifiers instead of percent format
  --> splitter\cli.py:58:19
   |
56 |         balances = compute_balances(expenses)
57 |         for person, b in sorted(balances.items()):
58 |             print("%-10s %8.2f" % (person, b))
   |                   ^^^^^^^^^^^^^
59 |         print()
60 |         for debtor, creditor, amount in settle(balances):
   |
help: Replace with format specifiers

UP031 Use format specifiers instead of percent format
  --> splitter\cli.py:61:19
   |
59 |         print()
60 |         for debtor, creditor, amount in settle(balances):
61 |             print("%s pays %s %.2f" % (debtor, creditor, amount))
   |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
62 |     else:
63 |         parser.print_help()
   |
help: Replace with format specifiers
   |
60 |         for debtor, creditor, amount in settle(balances):
   -             print("%s pays %s %.2f" % (debtor, creditor, amount))
61 +             print("{} pays {} {:.2f}".format(debtor, creditor, amount))
62 |     else:
   |
note: This is an unsafe fix and may change runtime behavior

Found 4 errors.
2 unsafe fixes available with `--fix --unsafe-fixes`.

$ python -m splitter --file demo.json add groceries 90 --payer Aru --people Aru,Dana,Timur
Added: groceries 90.00 paid by Aru
$ python -m splitter --file demo.json add lunch 100 --payer Aru --people Aru,Dana --mode percent --values 50,30
error: percent values add up to 80.00, expected 100.00
$ python -m splitter --file demo.json balance
Aru           60.00
Dana         -30.00
Timur        -30.00

Dana pays Aru 30.00
Timur pays Aru 30.00
```

Tests and checks I did not run, and why:
- `ruff check .` was run but still fails (exit 1): the same 4 UP031 warnings in `splitter/cli.py` as at baseline (evidence/10_final_ruff.txt); I did not fix them, they are style only.
- Note: the first final ruff run showed a new I001 (import block formatting) in `splitter/cli.py`, caused by my R1 edit; I added the missing blank line and re-ran ruff, which is back to the 4 baseline UP031 warnings.
- No test for R2 (missing values / unknown mode is still saved), R3 (corrupt file), R5, R6: not mitigated, so not tested.
- No CI run: the project has no CI.
- Not run on Linux/macOS or other Python versions: only Windows, Python 3.12.10.
- No type check (mypy is not set up in the project).
- Plain `pytest` (without `python -m`) not re-run: it still fails with ModuleNotFoundError, see weakness 2.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | test_R1 failed before the fix (evidence/08_R1_before.txt) and passes after (08_R1_after.txt); final run: `--values 50,30` gives `error: percent values add up to 80.00, expected 100.00` and nothing is saved (evidence/10_final_run.txt) |
| R4 | 2 | 3 | 6 | 1 | 3 | 3 | test_R4 failed before the fix (evidence/09_R4_before.txt) and passes after (09_R4_after.txt); fewer or more values than people now gives `error: ...` with exit code 2 |

**Remaining limitations and trade-offs:**

L drops to 1 because a wrong percentage sum or a wrong number of values is now rejected before saving. I stays 3 for both: expenses saved before the fix are not re-checked, so if an old record is wrong, real money is still lost or a person still drops out silently, not only a cent from the 0.01 tolerance. The 0.01 tolerance also accepts totals like 99.995%. R2 (missing values or unknown mode still saved), R3 (corrupt file), R5 (unpinned versions) and R6 (README without --file) are not mitigated. Trade-off: `add` is now stricter, so an input that used to be accepted, like 50,30, is now refused with an error.
---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Fix R2: make `add` reject an expense with an unknown mode or without `--values` in percent / exact mode, with a test `test_R2_...` that fails first |
| Isolation (branch or worktree) | a new branch `agent/r2-validation` in a separate git worktree; never on `sis-05` or `main` |
| Allowed files | `project/splitter/validation.py`, `project/tests/test_R2_*.py` only |
| Commands | only the AGENTS.md safe commands: `python -m pytest`, `ruff check .`, `python -m compileall -q splitter`, the demo run with `--file` in a temporary folder |
| Time limit | 30 minutes; it stops after 3 failing test runs and reports what it tried |
| Prohibited operations | the four AGENTS.md forbidden actions; no change to requirements-dev.txt; no edit to existing tests or to `tests/check_sis.py`; no push to main, no merge, no network installs |
| Required artifacts | a change summary, the `git diff` against the branch base, the full pytest output before and after, the ruff output, a note on what R2 cases are still not covered |
| Human approval, failure and rollback | I read the diff and the logs before anything is merged; failing tests or a change outside the allowed files = reject and delete the branch and worktree; after a merge, `git revert <commit>` undoes it |

### 9.2 Release decision

**Decision:** CONDITIONAL

The main money risks, R1 and R4, are closed by tests that failed before the fix and pass now (evidence/08_R1_*, 09_R4_*; final run 9 passed). After the mitigations no confirmed risk scores 6 or more (R1 3, R4 3, R2 4, R6 4), so a release is formally allowed. But the readiness level is 0 and ruff still reports errors, so the release is only acceptable with conditions. Before the next version, R2 must be fixed: `add` must check mode and values before saving, so that `balance` does not break for the whole group. R6 must also be fixed: the README examples must use `--file demo.json`. Each fix gets an issue with an owner (me) and a test, and is checked in PR review.
---

## 10. AI reflection

Both parts were done by one model, Claude Opus 5.5 (claude-opus-5-5), but in different chats. In the main chat it helped write the review prompt, score the risks, do the readiness audit and prepare the release decision. The review ran in a separate new chat. It only received text: AGENTS.md, README.md, requirements-dev.txt and the splitter/ and tests/ files; it had no access to my repository.

The most useful finding was C3: when there are fewer values than people, `zip` silently drops the extra person, and Timur disappeared from the balance. My own check confirmed it; it became R4. A weak point: the reviewer still ran some code (it checked `100/3` and `json` output), although my prompt said it could not run the tests. It did not run the tests, so the rule was not broken, but my prompt did not say whether other code was allowed, and the AI decided that itself. Next time such a limit must be stated explicitly.

I checked every finding against the code by file and line. The tests for R1 and R4 failed first and passed only after the fix (evidence/08, 09). I lowered L only where an "after" file proves it. After my edit, ruff found a new I001 error, so every fix must go through the linter again.

AGENTS.md helped: the commands and the forbidden actions were explicit for the reviewer, and checks P3-P5 passed. But the AI did not read AGENTS.md from the repository; I pasted it by hand, so I could not check how a real agent works with it. Next time I would give the agent read-only access, add a ruff config, pin the pytest and ruff versions and describe the venv setup in the README.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (claude.ai chat), 2026-12-06, main chat |
| Exact model | claude-opus-5-5 (Claude Opus 5.5) |
| Prompt (summary) | I gave it the SIS 05 kit and handout and asked for help: a small project to use, an AGENTS.md for it, and an evaluation of Strategy / Adapter for one maintainability problem |
| Output I used | the Expense Splitter project (baseline), project/AGENTS.md, the 4.1 / 4.2 analysis of the if/elif chain in splitting.py and the Strategy patch for splitting.py |
| Problems I found in it | AGENTS.md says "`cli.py` turns ValueError into a one-line error", but the baseline cli.py had no error handling (the reviewer found this, finding C5, and I saw the tracebacks myself); the lint command `ruff check .` needed ruff, which was not in requirements-dev.txt; the Strategy patch left the mode list duplicated in cli.py line 20 |
| Changes I made | added `ruff` to requirements-dev.txt (a dependency change I reviewed); kept the Strategy refactoring to splitting.py only; disclosed that the project was written with AI |
| How I verified it | `python -m pytest`: 4 passed before and after the pattern (evidence/01_pytest.txt, 06_after_pattern.txt); checker P1-P6 PASS; I read the pattern diff before committing |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai chat), 2026-12-06, a separate new chat |
| Exact model | claude-opus-5-5 (Claude Opus 5.5) |
| Prompt (summary) | my own read-only review prompt (in 5.1): do not modify files, do not invent test results, five categories, file and line for every risk, plus review_bundle.txt |
| Output I used | 29 candidate findings in all five categories and a top 3; I investigated C2, C3, C4, S2, D1, A1 (5.2) |
| Problems I found in it | it ran some code of its own (100/3 rounding and json NaN), although my prompt said it could not run the tests; many findings (for example C1, A2 about /tmp on Windows, S1, S3) I did not reproduce, so I did not use them as confirmed |
| Changes I made | none to the code; I kept only findings I had reproduced and wrote the register (6.1) with my own L and I |
| How I verified it | ran each check myself on my computer (evidence/05_percent_80.txt, 07_review_checks.txt, screenshots); `git status` was clean after the review |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude (claude.ai chat), 2026-12-06, main chat |
| Exact model | claude-opus-5-5 (Claude Opus 5.5) |
| Prompt (summary) | asked for minimal patches for my top two risks R1 and R4, each with a test named after the risk that fails before the fix |
| Output I used | `splitter/validation.py`, the change to `cli.py` (call validate_expense, one-line error, exit code 2), `tests/test_R1_split_sums.py`, `tests/test_R4_values_count.py` |
| Problems I found in it | its first proposal was one large validation patch covering many risks at once, which I rejected so that each mitigation is separate; after my R1 edit in cli.py ruff reported a new I001 (blank line after imports) |
| Changes I made | applied R1 and R4 as two separate commits; fixed the blank line in cli.py; my reflection was written by me in Russian and translated by Claude |
| How I verified it | test_R1 and test_R4 failed before each fix and passed after (evidence/08_R1_*, 09_R4_*); final run 9 passed and ruff back to the 4 baseline UP031 (evidence/10_final_*) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.
| Check | Why it stays |
| --- | --- |
| L10 | Section 8.2 has the real `git diff` of the R4 fix (evidence/09_R4_diff.txt). That fix only adds lines (3 lines in validation.py and a new test file) and removes none; the checker only recognises a diff that has both `+` and `-` lines. I did not change the diff to pass the check. |