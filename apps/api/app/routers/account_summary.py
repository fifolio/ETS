from typing import Annotated

from fastapi import APIRouter, Depends, Query

from app.dependencies.get_current_user import get_current_user
from app.schemas.account_summary_out import AccountSummaryOut
from app.schemas.error_response import ErrorResponse
from app.services.account.build_account_summary import build_account_summary
from app.types.authenticated_user import AuthenticatedUser

router = APIRouter(
    tags=["account"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)


@router.get(
    "/account/summary",
    response_model=AccountSummaryOut,
    summary="A quick look at the account: status, credits and savings",
    description=(
        "For the extension dialog. Works for an unverified user too: the credit and savings "
        "fields are then null. tz_offset_minutes is the browser's getTimezoneOffset(), used to "
        "decide where 'today' starts."
    ),
)
def account_summary(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
    tz_offset_minutes: int = Query(0, ge=-840, le=840),
) -> AccountSummaryOut:
    return build_account_summary(user, tz_offset_minutes)
