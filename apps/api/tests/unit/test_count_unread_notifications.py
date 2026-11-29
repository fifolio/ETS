from types import SimpleNamespace

from appwrite.query import Query

import app.services.notifications.count_unread_notifications as module


class FakeTables:
    def __init__(self, total):
        self.total = total
        self.queries = None

    def list_rows(self, **kwargs):
        self.queries = kwargs["queries"]
        return SimpleNamespace(rows=[], total=self.total)


def test_returns_the_total_of_the_unread_rows_of_this_user(monkeypatch):
    tables = FakeTables(7)
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    assert module.count_unread_notifications("user-1") == 7
    assert (
        Query.equal("userId", "user-1") in tables.queries
        and Query.equal("isRead", False) in tables.queries
    )


def test_no_unread_notifications_gives_zero(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables(0))

    assert module.count_unread_notifications("user-1") == 0
