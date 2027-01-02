from collections import Counter

from app.schemas.usage_row import UsageRow
from app.services.stats import remove_user_from_site as module


def capture(monkeypatch, fail=False):
    calls = []

    def fake(table, row, column, value, defaults):
        if fail:
            raise RuntimeError("boom")
        calls.append((column, value))

    monkeypatch.setattr(module, "add_to_counter", fake)
    return calls


def test_subtracts_the_users_whole_share(monkeypatch):
    calls = capture(monkeypatch)
    module.remove_usage_from_site(UsageRow(evaluationCount=7, minutesTotal=30.0, cashTotal=4.5))
    assert calls == [("users", -1), ("evaluations", -7), ("minutes", -30.0), ("cash", -4.5)]


def test_a_user_who_never_evaluated_changes_nothing(monkeypatch):
    calls = capture(monkeypatch)
    module.remove_usage_from_site(None)
    assert calls == []


def test_subtracts_each_board_once(monkeypatch):
    calls = capture(monkeypatch)
    module.remove_boards_from_site(Counter({"bayt.com": 3, "rekrute.com": 1}))
    assert sorted(calls) == [("count", -3), ("count", -1)] or sorted(calls) == [("count", -3), ("count", -1)][::-1]


def test_failures_never_raise(monkeypatch):
    capture(monkeypatch, fail=True)
    module.remove_usage_from_site(UsageRow(evaluationCount=1))
    module.remove_boards_from_site(Counter({"bayt.com": 1}))
