from datetime import datetime

from app.schemas.page_report_request import PageReportRequest
from app.schemas.ticket_receipt import TicketReceipt
from app.services.help.create_help_ticket import create_help_ticket
from app.services.page_report.build_page_report_draft import build_page_report_draft
from app.services.page_report.clean_page_address import clean_page_address
from app.types.authenticated_user import AuthenticatedUser


def create_page_report(
    user: AuthenticatedUser, request: PageReportRequest, user_agent: str, now: datetime
) -> TicketReceipt:
    """Open a help ticket for a job page the extension couldn't handle.

    It goes through the normal help rules, so the daily and open-ticket limits apply.
    """
    address = clean_page_address(request.page_url)
    draft = build_page_report_draft(request, address, user_agent)
    return create_help_ticket(user, draft, None, now)
