from typing import Annotated

from fastapi import APIRouter, Depends, Header, UploadFile

from app.dependencies.ticket_form import TicketForm
from app.routers.help_submit import submit_help_ticket
from app.schemas.error_response import ErrorResponse
from app.schemas.help_options_out import HelpOptionsOut
from app.schemas.ticket_out import TicketOut
from app.schemas.ticket_receipt import TicketReceipt
from app.services.help.get_help_options import get_help_options
from app.services.help.list_user_tickets import list_user_tickets
from app.types.current_user import CurrentUser

router = APIRouter(
    prefix="/help",
    tags=["help"],
    responses={502: {"model": ErrorResponse, "description": "The storage service failed."}},
)

REFUSED = {
    413: {"model": ErrorResponse, "description": "The attached image is larger than 3 MB."},
    422: {"model": ErrorResponse, "description": "The form or attached image isn't valid."},
    429: {"model": ErrorResponse, "description": "Too many requests: wait for our answer."},
}


@router.get(
    "/options", response_model=HelpOptionsOut, summary="The choices and limits of the help form"
)
def help_options() -> HelpOptionsOut:
    return get_help_options()


@router.post(
    "/tickets",
    response_model=TicketReceipt,
    status_code=201,
    summary="Open a help request (logged in)",
    description=(
        "Send the form as multipart data, with an optional image attachment `screenshot` "
        "(PNG, JPEG, or WebP, "
        "up to 3 MB). The reply goes to `contact_email`, or to your account email."
    ),
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        **REFUSED,
    },
)
def create_ticket(
    user: CurrentUser,
    form: Annotated[TicketForm, Depends()],
    screenshot: UploadFile | None = None,
    user_agent: Annotated[str | None, Header()] = None,
) -> TicketReceipt:
    return submit_help_ticket(user, form, screenshot, user_agent)


@router.post(
    "/public-tickets",
    response_model=TicketReceipt,
    status_code=201,
    summary="Open a help request without logging in",
    description="For people who can't log in. `contact_email` is required: we reply there.",
    responses=REFUSED,
)
def create_public_ticket(
    form: Annotated[TicketForm, Depends()],
    screenshot: UploadFile | None = None,
    user_agent: Annotated[str | None, Header()] = None,
) -> TicketReceipt:
    return submit_help_ticket(None, form, screenshot, user_agent)


@router.get(
    "/tickets",
    response_model=list[TicketOut],
    summary="Your help requests and support's answers",
    responses={401: {"model": ErrorResponse, "description": "Missing or invalid token."}},
)
def my_tickets(user: CurrentUser) -> list[TicketOut]:
    return list_user_tickets(user.id)
