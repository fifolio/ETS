import pytest

import app.services.help.apply_ticket_status as module
from app.types.ticket_record import TicketRecord


def ticket(status="open", notified="open", reply=None):
    return TicketRecord("row-1", "user-1", "HT-AAAAAA", status, notified, reply)


def install(monkeypatch):
    calls = []
    monkeypatch.setattr(
        module, "notify_user", lambda *args, **kwargs: calls.append(("notify", args))
    )
    monkeypatch.setattr(
        module, "update_ticket_row", lambda row_id, data: calls.append(("row", data))
    )
    return calls


def test_an_answer_notifies_once_and_is_remembered(monkeypatch):
    calls = install(monkeypatch)

    assert module.apply_ticket_status(ticket(status="answered", reply="Done.")) is True

    assert calls[0] == (
        "notify",
        ("user-1", "ticket_answered", {"reference": "HT-AAAAAA"}, "ticket-answered:row-1"),
    )
    assert calls[1] == (
        "row",
        {"status": "answered", "notifiedStatus": "answered", "isSettled": False},
    )


def test_an_answer_written_without_changing_the_status_still_notifies_and_fixes_the_status(
    monkeypatch,
):
    calls = install(monkeypatch)

    module.apply_ticket_status(ticket(status="open", reply="Here you go."))

    assert calls[0][1][1] == "ticket_answered" and calls[1][1]["status"] == "answered"


def test_closing_notifies_and_settles_the_ticket(monkeypatch):
    calls = install(monkeypatch)

    module.apply_ticket_status(ticket(status="closed", notified="answered"))

    assert calls[0][1][1:] == ("ticket_closed", {"reference": "HT-AAAAAA"}, "ticket-closed:row-1")
    assert calls[1][1]["isSettled"] is True


def test_nothing_changed_means_no_notice_and_no_write(monkeypatch):
    calls = install(monkeypatch)

    assert (
        module.apply_ticket_status(ticket(status="answered", notified="answered", reply="Done."))
        is False
    )
    assert calls == []


def test_a_failed_notice_does_not_mark_the_ticket_as_notified(monkeypatch):
    calls = []

    def fail(*args, **kwargs):
        raise RuntimeError("down")

    monkeypatch.setattr(module, "notify_user", fail)
    monkeypatch.setattr(
        module, "update_ticket_row", lambda row_id, data: calls.append(("row", data))
    )

    with pytest.raises(RuntimeError, match="down"):
        module.apply_ticket_status(ticket(status="answered", reply="Done."))

    assert calls == []


def test_a_reopened_ticket_is_remembered_without_a_notice(monkeypatch):
    calls = install(monkeypatch)

    module.apply_ticket_status(ticket(status="open", notified="answered"))

    assert calls == [("row", {"status": "open", "notifiedStatus": "open", "isSettled": False})]


def test_the_notice_is_created_before_the_row_is_updated(monkeypatch):
    calls = install(monkeypatch)

    module.apply_ticket_status(ticket(status="answered", reply="Done."))

    assert [call[0] for call in calls] == ["notify", "row"]
