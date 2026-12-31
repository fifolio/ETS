from app.constants.page_report import (
    PAGE_REPORT_CATEGORY,
    PAGE_REPORT_ERRORS,
    PAGE_REPORT_HELP_TYPE,
)
from app.schemas.page_report_request import PageReportRequest
from app.types.ticket_draft import TicketDraft


def _yes_no(value: bool) -> str:
    return "yes" if value else "no"


def build_page_report_draft(
    request: PageReportRequest, address: str, user_agent: str
) -> TicketDraft:
    """The help ticket for a page report. Every word comes from fixed fields, not from the user."""
    meaning = PAGE_REPORT_ERRORS[request.error]
    message = "\n".join(
        [
            "Automatic page report from the ETS extension.",
            "",
            f"Job board: {request.board_id}",
            f"Page: {address}",
            f"Error: {request.error} ({meaning})",
            f"Extension version: {request.extension_version or 'unknown'}",
            f"Failed again after reloading the page: {_yes_no(request.reloaded)}",
            f"Failed again after opening another job first: {_yes_no(request.opened_another_job)}",
        ]
    )
    return TicketDraft(
        help_type=PAGE_REPORT_HELP_TYPE,
        category=PAGE_REPORT_CATEGORY,
        subject=f"Page report: {request.board_id} ({request.error})",
        message=message,
        urgency="normal",
        contact_email=None,
        honeypot="",
        user_agent=user_agent,
    )
