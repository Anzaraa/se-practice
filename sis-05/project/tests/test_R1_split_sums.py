"""R1: percentages or exact amounts that do not add up are accepted and money is lost."""

import json

from splitter.cli import main


def run(tmp_path, *args):
    return main(["--file", str(tmp_path / "e.json"), *args])


def saved(tmp_path):
    path = tmp_path / "e.json"
    return json.loads(path.read_text()) if path.exists() else []


def test_R1_percent_not_100_is_rejected(tmp_path, capsys):
    code = run(tmp_path, "add", "lunch", "100", "--payer", "A", "--people", "A,B",
               "--mode", "percent", "--values", "50,30")
    assert code == 2
    assert "error:" in capsys.readouterr().err
    assert saved(tmp_path) == []


def test_R1_exact_not_equal_to_amount_is_rejected(tmp_path, capsys):
    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
               "--mode", "exact", "--values", "60,30")
    assert code == 2
    assert "error:" in capsys.readouterr().err
    assert saved(tmp_path) == []


def test_R1_correct_percent_is_still_accepted(tmp_path):
    code = run(tmp_path, "add", "taxi", "40", "--payer", "Dana", "--people", "Aru,Dana",
               "--mode", "percent", "--values", "50,50")
    assert code == 0
    assert len(saved(tmp_path)) == 1