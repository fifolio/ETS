from datetime import datetime

from app.constants.help import ANONYMOUS_USER, USER_AGENT_MAX
from app.schemas.ticket_receipt import TicketReceipt
from app.services.help.check_public_ticket_limits import check_public_ticket_limits
from app.services.help.check_ticket_limits import check_ticket_limits
from app.services.help.clean_ticket_text import clean_ticket_text
from app.services.help.create_ticket_row import create_ticket_row
from app.services.help.delete_ticket_screenshot import delete_ticket_screenshot
from app.services.help.generate_ticket_reference import generate_ticket_reference
from app.services.help.prepare_screenshot import prepare_screenshot
from app.services.help.upload_ticket_screenshot import upload_ticket_screenshot
from app.services.help.validate_ticket_draft import validate_ticket_draft
from app.services.notifications.notify_user import notify_user
from app.types.authenticated_user import AuthenticatedUser
from app.types.screenshot import ScreenshotUpload
from app.types.ticket_draft import TicketDraft


def create_help_ticket(
    user: AuthenticatedUser | None,
    draft: TicketDraft,
    upload: ScreenshotUpload | None,
    now: datetime,
) -> TicketReceipt:
    """Accept a help request from a logged-in user, or from a visitor (user is None)."""
    if draft.honeypot.strip():
        # A bot filled the hidden field: look successful, store nothing.
        return TicketReceipt(reference=generate_ticket_reference(), status="open", email="")

    ticket = validate_ticket_draft(draft, user.email if user else None)
    if user:
        check_ticket_limits(user.id, now)
    else:
        check_public_ticket_limits(ticket.email, now)

    screenshot = prepare_screenshot(upload)
    reference = generate_ticket_reference()
    file_id = upload_ticket_screenshot(screenshot, reference) if screenshot else None
    data = {
        "userId": user.id if user else ANONYMOUS_USER,
        "email": ticket.email,
        "helpType": ticket.help_type,
        "category": ticket.category,
        "urgency": ticket.urgency,
        "subject": ticket.subject,
        "message": ticket.message,
        "status": "open",
        "notifiedStatus": "open",
        "isSettled": False,
        "plan": user.subscription if user else "",
        "userAgent": clean_ticket_text(draft.user_agent)[:USER_AGENT_MAX],
        "attachmentFileId": file_id,
        "attachmentName": screenshot.name if screenshot else None,
    }
    try:
        reference = create_ticket_row(reference, data)
    except Exception:
        if file_id:
            delete_ticket_screenshot(file_id)  # no orphan image for a ticket that wasn't created
        raise

    if user:
        notify_user(
            user.id, "ticket_opened", {"reference": reference}, f"ticket-opened:{reference}"
        )
    return TicketReceipt(reference=reference, status="open", email=ticket.email)
