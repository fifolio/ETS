from datetime import UTC, datetime

import app.services.deleted_emails.remember_deleted_email as module
from tests.conftest import make_subscription

NOW = datetime(2026, 12, 10, tzinfo=UTC)


def install(monkeypatch, record=None, email="a@example.com", email_hash="h"):
    saved = []
    monkeypatch.setattr(module, "find_subscription_row", lambda column, value: record)
    monkeypatch.setattr(module, "get_user_email", lambda user_id: email)
    monkeypatch.setattr(module, "hash_email", lambda value: email_hash)
    monkeypatch.setattr(module, "save_deleted_email", lambda *args: saved.append(args))
    return saved


def test_an_account_that_never_got_credits_is_not_remembered(monkeypatch):
    saved = install(monkeypatch, record=None)

    module.remember_deleted_email("user-1", NOW)

    assert saved == []


def test_the_hash_and_the_date_the_credits_would_have_come_are_saved(monkeypatch):
    saved = install(
        monkeypatch, record=make_subscription(plan="students", membership_id=None, period_end=None)
    )

    module.remember_deleted_email("user-1", NOW)

    assert saved == [("h", datetime(2026, 12, 31, tzinfo=UTC), NOW)]


def test_an_account_without_an_email_is_not_remembered(monkeypatch):
    saved = install(monkeypatch, record=make_subscription(), email=None)

    module.remember_deleted_email("user-1", NOW)

    assert saved == []


def test_without_the_secret_nothing_is_saved(monkeypatch):
    saved = install(monkeypatch, record=make_subscription(), email_hash=None)

    module.remember_deleted_email("user-1", NOW)

    assert saved == []
