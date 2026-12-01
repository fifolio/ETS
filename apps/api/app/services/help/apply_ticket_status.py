from app.services.help.get_effective_status import get_effective_status
from app.services.help.update_ticket_row import update_ticket_row
from app.services.notifications.notify_user import notify_user
from app.types.ticket_record import TicketRecord

NOTICE_KINDS = {"answered": "ticket_answered", "closed": "ticket_closed"}


def apply_ticket_status(ticket: TicketRecord) -> bool:
    """Tell the user about a status support set in the console. True when something changed.

    Each notice has a key, so a retry never notifies twice. The row is updated last.
    """
    effective = get_effective_status(ticket.status, ticket.reply)
    if effective == ticket.notified_status:
        return False
    kind = NOTICE_KINDS.get(effective)
    if kind:
        notify_user(
            ticket.user_id,
            kind,
            {"reference": ticket.reference},
            f"ticket-{effective}:{ticket.row_id}",
            raise_on_failure=True,
        )
    update_ticket_row(
        ticket.row_id,
        {"status": effective, "notifiedStatus": effective, "isSettled": effective == "closed"},
    )
    return True
