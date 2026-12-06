"""R4: fewer values than people silently drops a person from the split."""

import json

from splitter.cli import main


def run(tmp_path, *args):
    return main(["--file", str(tmp_path / "e.json"), *args])


def saved(tmp_path):
    path = tmp_path / "e.json"
    return json.loads(path.read_text()) if path.exists() else []


def test_R4_fewer_values_than_people_is_rejected(tmp_path, capsys):
    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana,Timur",
               "--mode", "exact", "--values", "60,40")
    assert code == 2
    assert "error:" in capsys.readouterr().err
    assert saved(tmp_path) == []


def test_R4_more_values_than_people_is_rejected(tmp_path, capsys):
    code = run(tmp_path, "add", "dinner", "100", "--payer", "Aru", "--people", "Aru,Dana",
               "--mode", "percent", "--values", "50,30,20")
    assert code == 2
    assert "error:" in capsys.readouterr().err
    assert saved(tmp_path) == []