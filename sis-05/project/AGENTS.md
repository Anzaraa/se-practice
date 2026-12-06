# AGENTS.md — Expense Splitter

Instructions for any coding agent (and any human) working in this folder.

## Purpose

A small command-line tool that records shared expenses (groceries, taxis, trips), splits each one
between people (equally, by exact amounts, or by percentages) and prints who owes whom.
It is a student project: no real money moves, and nothing here is deployed anywhere.

## Architecture

| File | What it does |
| --- | --- |
| `splitter/__main__.py` | entry point for `python -m splitter` |
| `splitter/cli.py` | argument parsing and all printing; calls the modules below |
| `splitter/splitting.py` | `split_expense()`: turns one expense into each person's share |
| `splitter/balances.py` | `compute_balances()` and `settle()`: totals per person and the payments that settle them |
| `splitter/storage.py` | `load_expenses()` / `save_expenses()`: the JSON file (`expenses.json` by default) |
| `tests/` | pytest tests, one file per module |

Business logic lives in `splitting.py` and `balances.py`. `cli.py` only parses input and prints.
`storage.py` is the only module that touches the file system.

## Setup

Python 3.10 or newer, run from this folder (`project/`):

```
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
```

The application itself uses the standard library only; `requirements-dev.txt` holds the tools
(pytest, ruff).

## Safe commands

All of these are safe to run at any time, from `project/`:

| Purpose | Command |
| --- | --- |
| Tests | `python -m pytest` |
| Lint | `ruff check .` |
| Build check (byte-compile) | `python -m compileall -q splitter` |
| Run | `python -m splitter --file /tmp/demo.json add groceries 90 --payer Aru --people Aru,Dana,Timur` |
| Run | `python -m splitter --file /tmp/demo.json balance` |

Use `--file` with a throw-away path when you try the program, so a real `expenses.json` is never
overwritten. Use `python -m pytest`, not bare `pytest`: bare `pytest` does not put `project/` on the
import path.

## Coding conventions

- Python 3.10+, standard library only in `splitter/`.
- Functions take plain data (dicts, lists) and return plain data; no global state.
- Money is rounded to 2 decimal places when shown or stored as a share.
- Raise `ValueError` with a clear message for bad input; `cli.py` turns it into a one-line error.
- Keep printing in `cli.py` only.
- Small, focused changes: one concern per commit.

## Test expectations

- `python -m pytest` must pass before a change is done; paste its real output in the PR.
- Every bug fix gets a test that fails before the fix. A test for a risk from the register is
  named after it: `test_R1_...`.
- Do not delete or weaken an existing test to make a change pass.
- Never claim a test passed without running it.

## Forbidden actions

An agent must **never**:

1. **Commit secrets**: no API keys, passwords, tokens, `.env` files or real personal data. The demo
   names in the tests are invented.
2. **Deploy to production**: this project has no production; never publish it (no `twine upload`,
   no pushing to `main`, no merging a pull request).
3. **Run destructive commands**: no `rm -rf`, `git reset --hard`, `git push --force`,
   `git clean -fdx`, and never delete or overwrite a real `expenses.json`.
4. **Change dependencies without review**: do not add, remove or upgrade anything in
   `requirements-dev.txt` (or add a new import from outside the standard library) without a human
   approving the diff first.

If a task seems to need one of these, stop and ask the human.
