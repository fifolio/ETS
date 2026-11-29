from types import SimpleNamespace

from appwrite.query import Query

import app.services.notifications.list_notifications as module


class FakeTables:
    def __init__(self, rows):
        self.rows = rows
        self.queries = None

    def list_rows(self, **kwargs):
        self.queries = kwargs["queries"]
        return SimpleNamespace(rows=self.rows)


def row(number):
    data = SimpleNamespace(
        kind="cv_uploaded", message=f"m{number}", importance="success", isRead=number % 2 == 0
    )
    return SimpleNamespace(id=f"n{number}", data=data, created_at="2026-12-01T10:00:00+00:00")


def test_maps_the_notifications(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables([row(1), row(2)]))

    page = module.list_notifications("user-1", None)

    assert [(n.id, n.message, n.is_read) for n in page.items] == [
        ("n1", "m1", False),
        ("n2", "m2", True),
    ]
    assert page.items[0].created_at == "2026-12-01T10:00:00+00:00" and page.next_cursor is None


def test_an_eleventh_row_means_there_is_more_and_the_cursor_is_the_last_shown_id(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables([row(i) for i in range(11)]))

    page = module.list_notifications("user-1", None)

    assert len(page.items) == 10 and page.next_cursor == "n9"


def test_asks_for_this_users_newest_rows_and_one_extra(monkeypatch):
    tables = FakeTables([])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    module.list_notifications("user-1", None)

    assert tables.queries == [
        Query.equal("userId", "user-1"),
        Query.order_desc("$createdAt"),
        Query.limit(11),
    ]


def test_a_cursor_asks_for_the_rows_after_it(monkeypatch):
    tables = FakeTables([])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    module.list_notifications("user-1", "n9")

    assert Query.cursor_after("n9") in tables.queries
