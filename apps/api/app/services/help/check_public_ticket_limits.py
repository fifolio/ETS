from datetime import datetime, timedelta

from appwrite.query import Query

from app.constants.help import ANONYMOUS_USER, MAX_PUBLIC_PER_DAY, MAX_PUBLIC_PER_EMAIL_PER_DAY
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.count_tickets import count_tickets


def check_public_ticket_limits(email: str, now: datetime) -> None:
    """Visitors: a few a day per email, and a cap on all visitors together."""
    since = (now - timedelta(days=1)).isoformat()
    per_email = count_tickets(
        [Query.equal("email", email), Query.greater_than("$createdAt", since)]
    )
    if per_email >= MAX_PUBLIC_PER_EMAIL_PER_DAY:
        raise HelpTicketRefusedError(
            "This email has sent several requests today. Please wait for our answer.", 429
        )
    everyone = count_tickets(
        [Query.equal("userId", ANONYMOUS_USER), Query.greater_than("$createdAt", since)]
    )
    if everyone >= MAX_PUBLIC_PER_DAY:
        raise HelpTicketRefusedError("Support is very busy right now. Please try again later.", 429)
