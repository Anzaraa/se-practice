"""Check an expense before it is saved, so a wrong split never reaches the file."""

TOLERANCE = 0.01  # one cent


def validate_expense(expense):
    """Raise ValueError with a clear message if the expense cannot be split correctly."""
    mode = expense.get("mode", "equal")
    values = expense.get("values")
    people = expense["people"]
    if values is not None and len(values) != len(people):
        raise ValueError(f"{len(values)} values for {len(people)} people")
    if mode in ("percent", "exact") and values is not None:
        total = sum(float(v) for v in values)
        expected = 100 if mode == "percent" else expense["amount"]
        if abs(total - expected) > TOLERANCE:
            raise ValueError(f"{mode} values add up to {total:.2f}, expected {expected:.2f}")