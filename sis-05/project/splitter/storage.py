"""Save and load expenses as JSON."""

import json
import os

DEFAULT_FILE = "expenses.json"


def load_expenses(path=DEFAULT_FILE):
    if not os.path.exists(path):
        return []
    with open(path) as f:
        return json.load(f)


def save_expenses(expenses, path=DEFAULT_FILE):
    with open(path, "w") as f:
        json.dump(expenses, f, indent=2)
