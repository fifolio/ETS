from typing import Annotated

from fastapi import Form

from app.types.ticket_draft import TicketDraft


class TicketForm:
    """The help form fields.

    Limits are generous; the exact rules are checked by the service.
    """

    def __init__(
        self,
        help_type: Annotated[str, Form(alias="type", max_length=20)],
        category: Annotated[str, Form(max_length=40)],
        subject: Annotated[str, Form(max_length=1000)],
        message: Annotated[str, Form(max_length=20000)],
        urgency: Annotated[str, Form(max_length=20)] = "normal",
        contact_email: Annotated[str, Form(max_length=500)] = "",
        website: Annotated[str, Form(max_length=500)] = "",  # a hidden field only bots fill in
    ):
        self.help_type = help_type
        self.category = category
        self.subject = subject
        self.message = message
        self.urgency = urgency
        self.contact_email = contact_email
        self.website = website

    def to_draft(self, user_agent: str) -> TicketDraft:
        return TicketDraft(
            self.help_type,
            self.category,
            self.subject,
            self.message,
            self.urgency,
            self.contact_email or None,
            self.website,
            user_agent,
        )
