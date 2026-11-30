from dataclasses import dataclass


@dataclass(frozen=True)
class ValidTicket:
    help_type: str
    category: str
    subject: str
    message: str
    urgency: str
    email: str
