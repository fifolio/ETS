from dataclasses import dataclass


@dataclass(frozen=True)
class TicketDraft:
    """What the form sent, before any checking."""

    help_type: str
    category: str
    subject: str
    message: str
    urgency: str
    contact_email: str | None
    honeypot: str
    user_agent: str
