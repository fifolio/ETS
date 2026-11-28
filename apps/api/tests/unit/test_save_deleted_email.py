from datetime import UTC, datetime

import app.services.deleted_emails.save_deleted_email as module
from app.types.deleted_email_record import DeletedEmailRecord

NOW = datetime(2026, 12, 10, tzinfo=UTC)
NEXT = datetime(2027, 1, 9, tzinfo=UTC)


class FakeTables:
    def __init__(self):
        self.created, self.updated = [], []

    def create_row(self, **kwargs):
        self.created.append(kwargs)

    def update_row(self, **kwargs):
        self.updated.append(kwargs)


def install(monkeypatch, existing):
    tables = FakeTables()
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)
    monkeypatch.setattr(module, "find_deleted_email", lambda email_hash: existing)
    return tables


def test_a_new_email_gets_a_row_whose_id_is_the_hash(monkeypatch):
    tables = install(monkeypatch, None)

    module.save_deleted_email("abc", NEXT, NOW)

    row = tables.created[0]
    assert row["row_id"] == "abc"
    assert row["data"] == {
        "nextCreditsAt": NEXT.isoformat(),
        "deletedAt": NOW.isoformat(),
        "deletionCount": 1,
    }


def test_a_repeat_keeps_the_later_date_and_counts_the_deletion(monkeypatch):
    later = datetime(2027, 2, 1, tzinfo=UTC)
    tables = install(monkeypatch, DeletedEmailRecord("abc", later, 1))

    module.save_deleted_email("abc", NEXT, NOW)

    data = tables.updated[0]["data"]
    assert data["nextCreditsAt"] == later.isoformat() and data["deletionCount"] == 2
    assert tables.created == []


def test_a_repeat_with_a_later_new_date_moves_the_date_forward(monkeypatch):
    tables = install(monkeypatch, DeletedEmailRecord("abc", datetime(2026, 12, 20, tzinfo=UTC), 2))

    module.save_deleted_email("abc", NEXT, NOW)

    assert tables.updated[0]["data"]["nextCreditsAt"] == NEXT.isoformat()
    assert tables.updated[0]["data"]["deletionCount"] == 3
