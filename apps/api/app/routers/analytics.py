from datetime import UTC, datetime

from fastapi import APIRouter

from app.schemas.analytics_out import AnalyticsOut
from app.schemas.error_response import ErrorResponse
from app.services.analytics.get_analytics import get_analytics
from app.types.evaluation_filters import PeriodFilter
from app.types.verified_user import VerifiedUser

router = APIRouter(
    prefix="/analytics",
    tags=["analytics"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        403: {"model": ErrorResponse, "description": "The user's email isn't verified yet."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)


@router.get(
    "",
    response_model=AnalyticsOut,
    summary="Your five dashboard numbers for a period",
    description=(
        "Jobs analyzed, skill match, actioned application rate, reading time and money saved, "
        "and the average compatibility score. Read-only: no AI and no credit. See docs/analytics.md."
    ),
)
def analytics(user: VerifiedUser, period: PeriodFilter = "30d") -> AnalyticsOut:
    return get_analytics(user, period, datetime.now(UTC))
