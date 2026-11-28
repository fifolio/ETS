from types import SimpleNamespace

import pytest
from appwrite.exception import AppwriteException

import app.services.account.get_user_email as module


class FakeUsers:
    def __init__(self, user=None, error=None):
        self.user = user
        self.error = error

    def get(self, user_id):
        if self.error:
            raise self.error
        return self.user


def test_returns_the_users_email(monkeypatch):
    monkeypatch.setattr(
        module, "get_users", lambda: FakeUsers(SimpleNamespace(email="a@example.com"))
    )

    assert module.get_user_email("user-1") == "a@example.com"


def test_a_user_that_doesnt_exist_gives_none(monkeypatch):
    monkeypatch.setattr(
        module, "get_users", lambda: FakeUsers(error=AppwriteException("missing", 404))
    )

    assert module.get_user_email("user-1") is None


def test_other_errors_are_raised(monkeypatch):
    monkeypatch.setattr(
        module, "get_users", lambda: FakeUsers(error=AppwriteException("boom", 500))
    )

    with pytest.raises(AppwriteException):
        module.get_user_email("user-1")
