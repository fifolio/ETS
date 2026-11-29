from types import SimpleNamespace

import app.services.notifications.mark_all_notifications_read as module


class FakeTables:
    def __init__(self, batches):
        self.batches = list(batches)
        self.updated = []

    def list_rows(self, **kwargs):
        rows = self.batches.pop(0) if self.batches else []
        return SimpleNamespace(rows=rows)

    def update_row(self, **kwargs):
        self.updated.append((kwargs["row_id"], kwargs["data"]))


def rows(count, start=0):
    return [SimpleNamespace(id=f"n{start + i}") for i in range(count)]


def test_marks_every_unread_notification_and_returns_how_many(monkeypatch):
    tables = FakeTables([rows(3)])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    assert module.mark_all_notifications_read("user-1") == 3
    assert tables.updated == [
        ("n0", {"isRead": True}),
        ("n1", {"isRead": True}),
        ("n2", {"isRead": True}),
    ]


def test_nothing_unread_marks_nothing(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables([[]]))

    assert module.mark_all_notifications_read("user-1") == 0


def test_a_full_batch_is_followed_by_another_until_the_unread_ones_run_out(monkeypatch):
    tables = FakeTables([rows(100), rows(5, 100)])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    assert module.mark_all_notifications_read("user-1") == 105
