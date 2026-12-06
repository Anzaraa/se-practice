# Expense Splitter

A small command-line tool for splitting shared expenses (dorm groceries, a trip, a dinner)
and working out who pays whom.

## Setup

Python 3.10 or newer.

```
pip install -r requirements-dev.txt
```

## Usage

```
python -m splitter add "groceries" 90 --payer Aru --people Aru,Dana,Timur
python -m splitter add "taxi" 40 --payer Dana --people Aru,Dana --mode percent --values 50,50
python -m splitter list
python -m splitter balance
```

Expenses are kept in `expenses.json` in the current folder (`--file` to change it).

## Tests

```
python -m pytest
```
