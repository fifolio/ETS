from types import SimpleNamespace

from app.services.stats import tally_boards as module


def rows(*hosts):
    return iter([SimpleNamespace(data=SimpleNamespace(host=h)) for h in hosts])


def test_counts_evaluations_per_board_and_skips_missing_hosts(monkeypatch):
    monkeypatch.setattr(module, "iter_table_rows", lambda *a, **k: rows("bayt.com", "bayt.com", None, "rekrute.com"))
    assert dict(module.tally_boards()) == {"bayt.com": 2, "rekrute.com": 1}
