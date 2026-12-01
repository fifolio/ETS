import pytest
from appwrite.exception import AppwriteException

import app.services.help.create_ticket_row as module
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError


class FakeTables:
    def __init__(self, errors=()):
        self.errors = list(errors)
        self.calls = []

    def create_row(self, **kwargs):
        self.calls.append(kwargs)
        error = self.errors.pop(0) if self.errors else None
        if error:
            raise error


def test_creates_the_row_with_the_reference_and_returns_it(monkeypatch):
    tables = FakeTables()
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    assert module.create_ticket_row("HT-AAAAAA", {"subject": "s"}) == "HT-AAAAAA"
    assert tables.calls[0]["data"] == {"subject": "s", "reference": "HT-AAAAAA"}


def test_a_taken_reference_is_replaced_by_a_new_one(monkeypatch):
    tables = FakeTables([AppwriteException("dup", 409)])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)
    monkeypatch.setattr(module, "_reference_exists", lambda reference: True)
    monkeypatch.setattr(module, "generate_ticket_reference", lambda: "HT-BBBBBB")

    assert module.create_ticket_row("HT-AAAAAA", {}) == "HT-BBBBBB"
    assert [c["data"]["reference"] for c in tables.calls] == ["HT-AAAAAA", "HT-BBBBBB"]


def test_other_errors_are_raised(monkeypatch):
    monkeypatch.setattr(
        module, "get_tables_db", lambda: FakeTables([AppwriteException("boom", 500)])
    )

    with pytest.raises(AppwriteException):
        module.create_ticket_row("HT-AAAAAA", {})


def test_a_non_reference_unique_conflict_is_not_retried_as_a_reference_collision(monkeypatch):
    monkeypatch.setattr(
        module,
        "get_tables_db",
        lambda: FakeTables([AppwriteException("dup", 409)] * module.MAX_ATTEMPTS),
    )
    monkeypatch.setattr(module, "_reference_exists", lambda reference: False)

    with pytest.raises(HelpTicketRefusedError) as error:
        module.create_ticket_row("HT-AAAAAA", {})

    assert error.value.status_code == 409
