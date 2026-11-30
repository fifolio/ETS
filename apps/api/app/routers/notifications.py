from datetime import UTC, datetime

from fastapi import APIRouter, HTTPException, Query

from app.exceptions.account_event_refused_error import AccountEventRefusedError
from app.schemas.account_event_out import AccountEventOut
from app.schemas.account_event_request import AccountEventRequest
from app.schemas.error_response import ErrorResponse
from app.schemas.marked_read_out import MarkedReadOut
from app.schemas.notification_page import NotificationPage
from app.schemas.unread_count_out import UnreadCountOut
from app.services.help.sync_ticket_notices import sync_ticket_notices
from app.services.notifications.count_unread_notifications import count_unread_notifications
from app.services.notifications.list_notifications import list_notifications
from app.services.notifications.mark_all_notifications_read import mark_all_notifications_read
from app.services.notifications.report_account_event import report_account_event
from app.types.current_user import CurrentUser

# CurrentUser, not VerifiedUser: the verification status itself is something we tell about.
router = APIRouter(
    prefix="/notifications",
    tags=["notifications"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)


@router.get("", response_model=NotificationPage, summary="Your latest notifications, newest first")
def notifications(
    user: CurrentUser,
    cursor: str | None = Query(None, max_length=64, pattern=r"^[A-Za-z0-9._-]+$"),
) -> NotificationPage:
    sync_ticket_notices(user.id)
    return list_notifications(user.id, cursor)


@router.get(
    "/unread-count", response_model=UnreadCountOut, summary="How many notifications are unread"
)
def unread_count(user: CurrentUser) -> UnreadCountOut:
    sync_ticket_notices(user.id)
    return UnreadCountOut(unread_count=count_unread_notifications(user.id))


@router.post("/read-all", response_model=MarkedReadOut, summary="Mark every notification as read")
def read_all(user: CurrentUser) -> MarkedReadOut:
    return MarkedReadOut(marked=mark_all_notifications_read(user.id))


@router.post(
    "/account-event",
    response_model=AccountEventOut,
    summary="Announce a change you just made to your account",
    description="Only an email that really is verified, /"
    "or a password that really changed in the last 10 minutes, is announced.",
    responses={409: {"model": ErrorResponse, "description": "The change can't be confirmed."}},
)
def account_event(payload: AccountEventRequest, user: CurrentUser) -> AccountEventOut:
    try:
        return AccountEventOut(created=report_account_event(user, payload.event, datetime.now(UTC)))
    except AccountEventRefusedError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc
