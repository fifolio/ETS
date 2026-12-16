from datetime import UTC, datetime

import pytest

import app.services.credits.ensure_credit_account as module
from app.types.deleted_email_record import DeletedEmailRecord

NOW = datetime(2026, 12, 1, 12, 0, tzinfo=UTC)


def install(monkeypatch, has_row, returning=None, grant_error=None):
    calls = []

    def grant(*args):
        if grant_error:
            raise grant_error
        calls.append(("grant", args))

    monkeypatch.setattr(module, "has_subscription", lambda user_id: has_row)
    monkeypatch.setattr(module, "find_returning_user", lambda user_id: returning)
    monkeypatch.setattr(module, "add_credits", grant)
    monkeypatch.setattr(
        module, "create_subscription_row", lambda *args: calls.append(("row", args))
    )
    return calls


def test_a_user_with_a_subscription_row_gets_nothing_new(monkeypatch):
    assert install(monkeypatch, has_row=True) == []
    module.ensure_credit_account("user-1", NOW)


def test_a_new_user_gets_the_welcome_bonus_and_the_students_credits_once_and_then_the_row(
    monkeypatch,
):
    calls = install(monkeypatch, has_row=False)

    module.ensure_credit_account("user-1", NOW)

    assert calls == [
        ("grant", ("user-1", "promotional", 25, "Welcome bonus", "welcome:user-1")),
        ("grant", ("user-1", "subscription", 15, "Students credits", "students-init:user-1")),
        ("row", ("user-1", "students", NOW)),
    ]


def test_a_failing_grant_leaves_no_row_so_the_next_call_tries_again(monkeypatch):
    calls = install(monkeypatch, has_row=False, grant_error=RuntimeError("table down"))

    with pytest.raises(RuntimeError):
        module.ensure_credit_account("user-1", NOW)
    assert calls == []


def test_a_returning_email_before_its_next_period_gets_no_credits_and_the_renewal_is_scheduled(
    monkeypatch,
):
    returning = DeletedEmailRecord("h", datetime(2027, 1, 20, tzinfo=UTC), 1)
    calls = install(monkeypatch, has_row=False, returning=returning)

    module.ensure_credit_account("user-1", NOW)

    assert calls == [("row", ("user-1", "students", NOW, datetime(2026, 12, 21, tzinfo=UTC)))]


def test_a_returning_email_whose_next_period_has_come_gets_the_students_credits_but_no_welcome_bonus(
    monkeypatch,
):
    returning = DeletedEmailRecord("h", datetime(2026, 11, 1, tzinfo=UTC), 1)
    calls = install(monkeypatch, has_row=False, returning=returning)

    module.ensure_credit_account("user-1", NOW)

    assert calls == [
        ("grant", ("user-1", "subscription", 15, "Students credits", "students-init:user-1")),
        ("row", ("user-1", "students", NOW)),
    ]


def test_a_new_user_is_welcomed_once(monkeypatch):
    install(monkeypatch, has_row=False)
    sent = []
    monkeypatch.setattr(module, "notify_user", lambda *args: sent.append(args))

    module.ensure_credit_account("user-1", NOW)

    assert sent == [("user-1", "credits_welcome", {"welcome": 25, "monthly": 15}, "welcome:user-1")]


def test_a_returning_email_is_told_when_its_credits_start(monkeypatch):
    returning = DeletedEmailRecord("h", datetime(2027, 1, 20, tzinfo=UTC), 1)
    install(monkeypatch, has_row=False, returning=returning)
    sent = []
    monkeypatch.setattr(module, "notify_user", lambda *args: sent.append(args))

    module.ensure_credit_account("user-1", NOW)

    assert sent == [("user-1", "credits_delayed", {"date": "Jan 20, 2027"}, "welcome:user-1")]
