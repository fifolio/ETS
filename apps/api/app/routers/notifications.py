from fastapi import APIRouter, Query

from app.schemas.error_response import ErrorResponse
from app.schemas.marked_read_out import MarkedReadOut
from app.schemas.notification_page import NotificationPage
from app.schemas.unread_count_out import UnreadCountOut
from app.services.notifications.count_unread_notifications import count_unread_notifications
from app.services.notifications.list_notifications import list_notifications
from app.services.notifications.mark_all_notifications_read import mark_all_notifications_read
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
    return list_notifications(user.id, cursor)


@router.get(
    "/unread-count", response_model=UnreadCountOut, summary="How many notifications are unread"
)
def unread_count(user: CurrentUser) -> UnreadCountOut:
    return UnreadCountOut(unread_count=count_unread_notifications(user.id))


@router.post("/read-all", response_model=MarkedReadOut, summary="Mark every notification as read")
def read_all(user: CurrentUser) -> MarkedReadOut:
    return MarkedReadOut(marked=mark_all_notifications_read(user.id))
