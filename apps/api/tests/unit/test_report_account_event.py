from datetime import UTC, datetime, timedelta

import pytest

import app.services.notifications.report_account_event as module
from app.exceptions.account_event_refused_error import AccountEventRefusedError
from app.types.authenticated_user import AuthenticatedUser

NOW = datetime(2026, 12, 1, 12, 0, tzinfo=UTC)


def make_user(verified=True):
    return AuthenticatedUser("user-1", "Jane Doe", "jane@example.com", verified)


def install(monkeypatch, changed=None, created=True):
    sent = []
    monkeypatch.setattr(module, "get_password_update", lambda user_id: changed)
    monkeypatch.setattr(module, "notify_user", lambda *args: sent.append(args) or created)
    return sent


def test_a_verified_email_is_announced_once_per_user(monkeypatch):
    sent = install(monkeypatch)

    assert module.report_account_event(make_user(True), "email_verified", NOW) is True
    assert sent == [("user-1", "email_verified", None, "email-verified:user-1")]


def test_a_claim_that_the_email_is_verified_is_refused_when_it_isnt(monkeypatch):
    sent = install(monkeypatch)

    with pytest.raises(AccountEventRefusedError):
        module.report_account_event(make_user(False), "email_verified", NOW)
    assert sent == []


def test_a_recent_password_change_is_announced_with_a_key_that_includes_when_it_happened(
    monkeypatch,
):
    changed = NOW - timedelta(minutes=2)
    sent = install(monkeypatch, changed=changed)

    assert module.report_account_event(make_user(), "password_changed", NOW) is True
    assert sent == [
        ("user-1", "password_changed", None, f"password-changed:user-1:{changed.isoformat()}")
    ]


def test_an_old_password_change_is_refused(monkeypatch):
    sent = install(monkeypatch, changed=NOW - timedelta(minutes=11))

    with pytest.raises(AccountEventRefusedError):
        module.report_account_event(make_user(), "password_changed", NOW)
    assert sent == []


def test_a_password_that_never_changed_is_refused(monkeypatch):
    install(monkeypatch, changed=None)

    with pytest.raises(AccountEventRefusedError):
        module.report_account_event(make_user(), "password_changed", NOW)


def test_a_repeated_announcement_reports_that_nothing_was_created(monkeypatch):
    install(monkeypatch, created=False)

    assert module.report_account_event(make_user(True), "email_verified", NOW) is False
