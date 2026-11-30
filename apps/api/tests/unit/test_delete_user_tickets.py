from types import SimpleNamespace

import pytest

import app.services.help.delete_user_tickets as module


def rows():
    return [
        SimpleNamespace(id="r1", data=SimpleNamespace(attachmentFileId="f1")),
        SimpleNamespace(id="r2", data=SimpleNamespace(attachmentFileId=None)),
    ]


def test_deletes_each_ticket_and_the_screenshot_it_has(monkeypatch):
    calls = []
    monkeypatch.setattr(module, "iter_table_rows", lambda table, model, queries: rows())
    monkeypatch.setattr(
        module, "delete_ticket_screenshot", lambda file_id: calls.append(("file", file_id))
    )
    monkeypatch.setattr(
        module, "delete_row_by_id", lambda table, row_id: calls.append(("row", row_id))
    )

    module.delete_user_tickets("user-1")

    assert calls == [("file", "f1"), ("row", "r1"), ("row", "r2")]


def test_a_failure_is_raised_so_the_deletion_can_be_retried(monkeypatch):
    monkeypatch.setattr(module, "iter_table_rows", lambda table, model, queries: rows())
    monkeypatch.setattr(module, "delete_ticket_screenshot", lambda file_id: None)

    def fail(table, row_id):
        raise RuntimeError("table down")

    monkeypatch.setattr(module, "delete_row_by_id", fail)

    with pytest.raises(RuntimeError):
        module.delete_user_tickets("user-1")
