from types import SimpleNamespace

import app.services.deleted_emails.find_deleted_email as module


class FakeTables:
    def __init__(self, rows):
        self.rows = rows
        self.queries = None

    def list_rows(self, **kwargs):
        self.queries = kwargs["queries"]
        return SimpleNamespace(rows=self.rows)


def row(next_credits_at="2027-01-20T00:00:00.000Z", count=2):
    return SimpleNamespace(
        id="h",
        data=SimpleNamespace(nextCreditsAt=next_credits_at, deletedAt=None, deletionCount=count),
    )


def test_maps_the_record_and_asks_for_the_row_with_that_hash(monkeypatch):
    tables = FakeTables([row()])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    record = module.find_deleted_email("abc123")

    assert (record.email_hash, record.deletion_count) == ("abc123", 2)
    assert (
        record.next_credits_at.year,
        record.next_credits_at.month,
        record.next_credits_at.day,
    ) == (2027, 1, 20)
    assert "abc123" in " ".join(tables.queries)


def test_an_unknown_hash_gives_none(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables([]))

    assert module.find_deleted_email("abc123") is None


def test_a_record_without_a_readable_date_gives_none(monkeypatch):
    monkeypatch.setattr(module, "get_tables_db", lambda: FakeTables([row(next_credits_at=None)]))

    assert module.find_deleted_email("abc123") is None
