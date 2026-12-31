from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, Header, HTTPException

from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.schemas.error_response import ErrorResponse
from app.schemas.page_report_request import PageReportRequest
from app.schemas.ticket_receipt import TicketReceipt
from app.services.page_report.create_page_report import create_page_report
from app.types.current_user import CurrentUser

router = APIRouter(
    prefix="/page-reports",
    tags=["page reports"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        429: {"model": ErrorResponse, "description": "Too many requests: wait for our answer."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)


@router.post(
    "",
    response_model=TicketReceipt,
    status_code=201,
    summary="Report a job page the extension couldn't handle",
    description=(
        "Opens a help ticket with the board, the page address (without query string or hash), "
        "the error and what the user already tried. The `reference` is the ticket code: "
        "the user follows it in the help center."
    ),
)
def report_page(
    payload: PageReportRequest,
    user: CurrentUser,
    user_agent: Annotated[str | None, Header()] = None,
) -> TicketReceipt:
    try:
        return create_page_report(user, payload, user_agent or "", datetime.now(UTC))
    except HelpTicketRefusedError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc
