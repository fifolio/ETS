from app.services.stats import record_site_usage as module
from app.types.evaluation_savings import EvaluationSavings


def capture(monkeypatch, fail_on=None):
    calls = []

    def fake(table, row, column, value, defaults):
        if column == fail_on:
            raise RuntimeError("boom")
        calls.append((column, value))

    monkeypatch.setattr(module, "add_to_counter", fake)
    return calls


def test_a_returning_user_adds_an_evaluation_and_the_savings(monkeypatch):
    calls = capture(monkeypatch)
    module.record_site_usage(EvaluationSavings(minutes=2.0, cash=1.5), new_user=False)
    assert calls == [("users", 0), ("evaluations", 1), ("minutes", 2.0), ("cash", 1.5)]


def test_a_first_evaluation_also_adds_a_user(monkeypatch):
    calls = capture(monkeypatch)
    module.record_site_usage(EvaluationSavings(minutes=1.0, cash=0.0), new_user=True)
    assert ("users", 1) in calls


def test_one_failing_counter_does_not_stop_the_others_or_raise(monkeypatch):
    calls = capture(monkeypatch, fail_on="evaluations")
    module.record_site_usage(EvaluationSavings(minutes=1.0, cash=1.0), new_user=False)
    assert ("minutes", 1.0) in calls and ("cash", 1.0) in calls
