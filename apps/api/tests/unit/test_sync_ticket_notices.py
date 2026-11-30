import app.services.help.sync_ticket_notices as module
from app.types.ticket_record import TicketRecord

TICKETS = [
    TicketRecord("r1", "user-1", "HT-1", "answered", "open", "x"),
    TicketRecord("r2", "user-1", "HT-2", "closed", "open", None),
]


def test_applies_every_unsettled_ticket(monkeypatch):
    applied = []
    monkeypatch.setattr(module, "list_unsettled_tickets", lambda user_id: TICKETS)
    monkeypatch.setattr(module, "apply_ticket_status", lambda ticket: applied.append(ticket.row_id))

    module.sync_ticket_notices("user-1")

    assert applied == ["r1", "r2"]


def test_one_failing_ticket_doesnt_stop_the_others(monkeypatch):
    applied = []

    def apply(ticket):
        if ticket.row_id == "r1":
            raise RuntimeError("table down")
        applied.append(ticket.row_id)

    monkeypatch.setattr(module, "list_unsettled_tickets", lambda user_id: TICKETS)
    monkeypatch.setattr(module, "apply_ticket_status", apply)

    module.sync_ticket_notices("user-1")

    assert applied == ["r2"]


def test_a_failing_list_is_logged_and_never_raised(monkeypatch, caplog):
    def fail(user_id):
        raise RuntimeError("table down")

    monkeypatch.setattr(module, "list_unsettled_tickets", fail)

    module.sync_ticket_notices("user-1")

    assert "Could not check the help tickets" in caplog.text
