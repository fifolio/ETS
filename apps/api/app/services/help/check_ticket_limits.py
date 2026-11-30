from datetime import datetime, timedelta

from appwrite.query import Query

from app.constants.help import MAX_OPEN_TICKETS, MAX_TICKETS_PER_DAY
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.count_tickets import count_tickets


def check_ticket_limits(user_id: str, now: datetime) -> None:
    """A logged-in user can't flood support: a few a day, and a few open at once."""
    since = (now - timedelta(days=1)).isoformat()
    if (
        count_tickets([Query.equal("userId", user_id), Query.greater_than("$createdAt", since)])
        >= MAX_TICKETS_PER_DAY
    ):
        raise HelpTicketRefusedError(
            "You have sent several requests today. "
            "Please wait for our answer, or try again tomorrow.",
            429,
        )
    if (
        count_tickets([Query.equal("userId", user_id), Query.not_equal("status", "closed")])
        >= MAX_OPEN_TICKETS
    ):
        raise HelpTicketRefusedError(
            "You already have several open requests. We'll answer them first.", 429
        )
