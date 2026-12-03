from app.constants.help import (
    HELP_CATEGORIES,
    MESSAGE_MAX,
    MESSAGE_MIN,
    SUBJECT_MAX,
    SUBJECT_MIN,
    URGENCIES,
)
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.clean_ticket_text import clean_ticket_text
from app.services.help.is_valid_email import is_valid_email
from app.types.ticket_draft import TicketDraft
from app.types.valid_ticket import ValidTicket


def validate_ticket_draft(draft: TicketDraft, account_email: str | None) -> ValidTicket:
    """Check and clean the form. The contact email is the typed one, else the account's."""
    if draft.help_type not in HELP_CATEGORIES:
        raise HelpTicketRefusedError("Choose what kind of help you need.")
    if draft.category not in HELP_CATEGORIES[draft.help_type]:
        raise HelpTicketRefusedError("Choose what your request is about.")
    if draft.urgency not in {value for value, _, _ in URGENCIES}:
        raise HelpTicketRefusedError("Choose how urgent it is.")

    subject = clean_ticket_text(draft.subject)
    if not SUBJECT_MIN <= len(subject) <= SUBJECT_MAX:
        raise HelpTicketRefusedError(
            f"The subject must be {SUBJECT_MIN} to {SUBJECT_MAX} characters."
        )
    message = clean_ticket_text(draft.message, multiline=True)
    if not MESSAGE_MIN <= len(message) <= MESSAGE_MAX:
        raise HelpTicketRefusedError(
            f"Please describe it in {MESSAGE_MIN} to {MESSAGE_MAX} characters, so we can help you."
        )

    email = ((draft.contact_email or "").strip() or account_email or "").lower()
    if not is_valid_email(email):
        raise HelpTicketRefusedError("Enter an email address we can reply to.")

    urgency = draft.urgency if draft.help_type == "problem" else "normal"
    return ValidTicket(draft.help_type, draft.category, subject, message, urgency, email)
