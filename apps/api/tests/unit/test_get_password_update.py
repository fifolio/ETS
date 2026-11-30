from datetime import UTC, datetime
from types import SimpleNamespace

import pytest
from appwrite.exception import AppwriteException

import app.services.account.get_password_update as module


class FakeUsers:
    def __init__(self, user=None, error=None):
        self.user = user
        self.error = error

    def get(self, user_id):
        if self.error:
            raise self.error
        return self.user


def test_reads_when_the_password_last_changed(monkeypatch):
    user = SimpleNamespace(password_update="2026-12-01T11:58:00.000Z")
    monkeypatch.setattr(module, "get_users", lambda: FakeUsers(user))

    assert module.get_password_update("user-1") == datetime(2026, 12, 1, 11, 58, tzinfo=UTC)


def test_a_user_without_that_field_gives_none(monkeypatch):
    monkeypatch.setattr(module, "get_users", lambda: FakeUsers(SimpleNamespace()))

    assert module.get_password_update("user-1") is None


def test_falls_back_to_the_users_updated_timestamp(monkeypatch):
    user = SimpleNamespace(**{"$updatedAt": "2026-12-01T11:58:00.000Z"})
    monkeypatch.setattr(module, "get_users", lambda: FakeUsers(user))

    assert module.get_password_update("user-1") == datetime(2026, 12, 1, 11, 58, tzinfo=UTC)


def test_a_user_that_doesnt_exist_gives_none_and_other_errors_are_raised(monkeypatch):
    monkeypatch.setattr(
        module, "get_users", lambda: FakeUsers(error=AppwriteException("missing", 404))
    )
    assert module.get_password_update("user-1") is None

    monkeypatch.setattr(
        module, "get_users", lambda: FakeUsers(error=AppwriteException("boom", 500))
    )
    with pytest.raises(AppwriteException):
        module.get_password_update("user-1")
