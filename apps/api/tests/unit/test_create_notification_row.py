import pytest
from appwrite.exception import AppwriteException

import app.services.notifications.create_notification_row as module


class FakeTables:
    def __init__(self, error=None):
        self.error = error
        self.calls = []

    def create_row(self, **kwargs):
        self.calls.append(kwargs)
        if self.error:
            raise self.error


def test_stores_an_unread_notification(monkeypatch):
    tables = FakeTables()
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    assert (
        module.create_notification_row(
            "user-1", "cv_uploaded", "success", "Your CV was uploaded.", "k"
        )
        is True
    )

    assert tables.calls[0]["data"] == {
        "userId": "user-1",
        "kind": "cv_uploaded",
        "message": "Your CV was uploaded.",
        "importance": "success",
        "isRead": False,
        "dedupeKey": "k",
    }


def test_a_key_that_was_already_used_gives_false(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables(AppwriteException("dup", 409)))

    assert module.create_notification_row("user-1", "cv_uploaded", "success", "m", "k") is False


def test_other_errors_are_raised(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables(AppwriteException("boom", 500)))

    with pytest.raises(AppwriteException):
        module.create_notification_row("user-1", "cv_uploaded", "success", "m", None)
