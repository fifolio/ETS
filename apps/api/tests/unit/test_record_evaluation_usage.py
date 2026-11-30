import pytest
from appwrite.exception import AppwriteException

import app.services.usage.record_evaluation_usage as module
from app.types.evaluation_savings import EvaluationSavings

SAVINGS = EvaluationSavings(minutes=4.0, cash=3.3333)


class Fakes:
    def __init__(self, increments, create=None):
        self.outcomes = list(increments)  # one entry per increment call: None or an error
        self.create_error = create
        self.increments = []
        self.creates = []

    def increment(self, user_id, words, savings):
        self.increments.append((user_id, words, savings))
        outcome = self.outcomes.pop(0)
        if outcome:
            raise outcome

    def create(self, user_id, words, savings):
        self.creates.append((user_id, words, savings))
        if self.create_error:
            raise self.create_error


def install(monkeypatch, increments, create=None):
    fakes = Fakes(increments, create)
    monkeypatch.setattr(module, "increment_usage", fakes.increment)
    monkeypatch.setattr(module, "create_usage_row", fakes.create)
    return fakes


def test_increments_an_existing_row(monkeypatch):
    fakes = install(monkeypatch, [None])

    module.record_evaluation_usage("user-1", 900, SAVINGS)

    assert fakes.increments == [("user-1", 900, SAVINGS)]
    assert fakes.creates == []


def test_creates_the_row_on_the_first_evaluation(monkeypatch):
    fakes = install(monkeypatch, [AppwriteException("missing", 404)])

    module.record_evaluation_usage("user-1", 900, SAVINGS)

    assert fakes.creates == [("user-1", 900, SAVINGS)]


def test_increments_again_when_another_request_created_the_row_first(monkeypatch):
    fakes = install(
        monkeypatch,
        [AppwriteException("missing", 404), None],
        create=AppwriteException("exists", 409),
    )

    module.record_evaluation_usage("user-1", 900, SAVINGS)

    assert len(fakes.increments) == 2


def test_other_errors_are_raised(monkeypatch):
    install(monkeypatch, [AppwriteException("boom", 500)])

    with pytest.raises(AppwriteException):
        module.record_evaluation_usage("user-1", 900, SAVINGS)


def test_a_failed_create_is_raised(monkeypatch):
    install(monkeypatch, [AppwriteException("missing", 404)], create=AppwriteException("boom", 500))

    with pytest.raises(AppwriteException):
        module.record_evaluation_usage("user-1", 900, SAVINGS)
