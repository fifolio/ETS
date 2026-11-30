from datetime import UTC, datetime

from fastapi import HTTPException, UploadFile

from app.dependencies.ticket_form import TicketForm
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.schemas.ticket_receipt import TicketReceipt
from app.services.help.create_help_ticket import create_help_ticket
from app.services.help.read_screenshot_upload import read_screenshot_upload
from app.types.authenticated_user import AuthenticatedUser


def submit_help_ticket(
    user: AuthenticatedUser | None,
    form: TicketForm,
    screenshot: UploadFile | None,
    user_agent: str | None,
) -> TicketReceipt:
    try:
        return create_help_ticket(
            user,
            form.to_draft(user_agent or ""),
            read_screenshot_upload(screenshot),
            datetime.now(UTC),
        )
    except HelpTicketRefusedError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc
