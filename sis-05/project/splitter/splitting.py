"""Split one expense between people.

Each split mode is a small strategy function with the same signature:
    strategy(amount, people, values) -> {person: share}
Adding a mode means adding one function and one entry in SPLIT_STRATEGIES.
"""


def _split_equal(amount, people, values):
    each = round(amount / len(people), 2)
    return {p: each for p in people}


def _split_exact(amount, people, values):
    return {p: float(v) for p, v in zip(people, values)}


def _split_percent(amount, people, values):
    return {p: round(amount * float(v) / 100, 2) for p, v in zip(people, values)}


SPLIT_STRATEGIES = {
    "equal": _split_equal,
    "exact": _split_exact,
    "percent": _split_percent,
}


def split_expense(amount, people, mode="equal", values=None):
    """Return a dict {person: share} for one expense, using the strategy for `mode`."""
    try:
        strategy = SPLIT_STRATEGIES[mode]
    except KeyError:
        raise ValueError("unknown mode: " + mode) from None
    return strategy(amount, people, values)
