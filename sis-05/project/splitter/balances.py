"""Work out who owes whom from a list of expenses."""

from splitter.splitting import split_expense


def compute_balances(expenses):
    """Positive balance = the group owes this person money."""
    balances = {}
    for e in expenses:
        shares = split_expense(e["amount"], e["people"], e.get("mode", "equal"), e.get("values"))
        balances[e["payer"]] = balances.get(e["payer"], 0) + e["amount"]
        for person, share in shares.items():
            balances[person] = balances.get(person, 0) - share
    return {p: round(b, 2) for p, b in balances.items()}


def settle(balances):
    """Return a list of (debtor, creditor, amount) payments that settle all balances."""
    debtors = [[p, -b] for p, b in balances.items() if b < 0]
    creditors = [[p, b] for p, b in balances.items() if b > 0]
    payments = []
    i = j = 0
    while i < len(debtors) and j < len(creditors):
        pay = min(debtors[i][1], creditors[j][1])
        payments.append((debtors[i][0], creditors[j][0], round(pay, 2)))
        debtors[i][1] -= pay
        creditors[j][1] -= pay
        if debtors[i][1] == 0:
            i += 1
        if creditors[j][1] == 0:
            j += 1
    return payments
