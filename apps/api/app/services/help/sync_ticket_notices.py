import logging

from app.services.cleanup.apply_to_each import apply_to_each
from app.services.help.apply_ticket_status import apply_ticket_status
from app.services.help.list_unsettled_tickets import list_unsettled_tickets

logger = logging.getLogger(__name__)


def sync_ticket_notices(user_id: str) -> None:
    """Notify about console answers and closures.

    Never raises; it runs inside notification polling.
    """
    try:
        apply_to_each(list_unsettled_tickets(user_id), apply_ticket_status)
    except Exception:
        logger.exception("Could not check the help tickets of user %s", user_id)
