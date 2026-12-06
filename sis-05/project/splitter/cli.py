"""Command line interface: python -m splitter <command> ..."""

import argparse
import sys

from splitter.balances import compute_balances, settle
from splitter.storage import DEFAULT_FILE, load_expenses, save_expenses
from splitter.validation import validate_expense


def main(argv=None):
    parser = argparse.ArgumentParser(prog="splitter", description="Split shared expenses.")
    parser.add_argument("--file", default=DEFAULT_FILE, help="where expenses are stored")
    sub = parser.add_subparsers(dest="command")

    add = sub.add_parser("add", help="add an expense")
    add.add_argument("description")
    add.add_argument("amount", type=float)
    add.add_argument("--payer", required=True)
    add.add_argument("--people", required=True, help="comma-separated names")
    add.add_argument("--mode", default="equal", help="equal, exact or percent")
    add.add_argument("--values", help="comma-separated amounts or percentages")

    sub.add_parser("list", help="list expenses")
    sub.add_parser("balance", help="show balances and who pays whom")

    args = parser.parse_args(argv)
    expenses = load_expenses(args.file)

    if args.command == "add":
        expense = {
            "description": args.description,
            "amount": args.amount,
            "payer": args.payer,
            "people": args.people.split(","),
            "mode": args.mode,
        }
        if args.values:
            expense["values"] = args.values.split(",")
        try:
            validate_expense(expense)
        except ValueError as err:
            print(f"error: {err}", file=sys.stderr)
            return 2
        expenses.append(expense)
        save_expenses(expenses, args.file)
        print("Added: %s %.2f paid by %s" % (args.description, args.amount, args.payer))
    elif args.command == "list":
        if not expenses:
            print("No expenses yet.")
        for n, e in enumerate(expenses, 1):
            print("%d. %s - %.2f paid by %s, split %s between %s"
                  % (n, e["description"], e["amount"], e["payer"], e.get("mode", "equal"),
                     ", ".join(e["people"])))
    elif args.command == "balance":
        balances = compute_balances(expenses)
        for person, b in sorted(balances.items()):
            print("%-10s %8.2f" % (person, b))
        print()
        for debtor, creditor, amount in settle(balances):
            print("%s pays %s %.2f" % (debtor, creditor, amount))
    else:
        parser.print_help()
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
