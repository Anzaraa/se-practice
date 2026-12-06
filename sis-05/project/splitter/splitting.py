"""Split one expense between people."""


def split_expense(amount, people, mode="equal", values=None):
    """Return a dict {person: share} for one expense.

    mode:
      equal   - everyone pays the same
      exact   - values gives each person's exact amount
      percent - values gives each person's percentage
    """
    shares = {}
    if mode == "equal":
        each = round(amount / len(people), 2)
        for p in people:
            shares[p] = each
    elif mode == "exact":
        for p, v in zip(people, values):
            shares[p] = float(v)
    elif mode == "percent":
        for p, v in zip(people, values):
            shares[p] = round(amount * float(v) / 100, 2)
    else:
        raise ValueError("unknown mode: " + mode)
    return shares
