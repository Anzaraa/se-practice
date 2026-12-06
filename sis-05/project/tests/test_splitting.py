from splitter.balances import compute_balances, settle
from splitter.splitting import split_expense


def test_equal_split():
    assert split_expense(90, ["Aru", "Dana", "Timur"]) == {"Aru": 30, "Dana": 30, "Timur": 30}


def test_percent_split():
    shares = split_expense(200, ["Aru", "Dana"], "percent", ["75", "25"])
    assert shares == {"Aru": 150, "Dana": 50}


def test_exact_split():
    shares = split_expense(100, ["Aru", "Dana"], "exact", ["60", "40"])
    assert shares == {"Aru": 60, "Dana": 40}


def test_balances_and_settle():
    expenses = [{"description": "dinner", "amount": 90, "payer": "Aru",
                 "people": ["Aru", "Dana", "Timur"]}]
    balances = compute_balances(expenses)
    assert balances == {"Aru": 60, "Dana": -30, "Timur": -30}
    assert settle(balances) == [("Dana", "Aru", 30), ("Timur", "Aru", 30)]
