from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, HTTPException, Path, Query

from app.constants.evaluation_history import MAX_BOARD_LENGTH, MAX_HISTORY_PAGE, MAX_SEARCH_LENGTH
from app.schemas.error_response import ErrorResponse
from app.schemas.evaluation_action_request import EvaluationActionRequest
from app.schemas.evaluation_detail_out import EvaluationDetailOut
from app.schemas.evaluation_history_page import EvaluationHistoryPage
from app.schemas.evaluation_summary_out import EvaluationSummaryOut
from app.services.evaluations.get_evaluation_detail import get_evaluation_detail
from app.services.evaluations.list_evaluation_history import list_evaluation_history
from app.services.evaluations.set_evaluation_action import set_evaluation_action
from app.types.evaluation_filters import ActionFilter, PeriodFilter, VerdictFilter
from app.types.verified_user import VerifiedUser

# "/history", not "/evaluations/{id}": that would catch "/evaluations/lookup".
router = APIRouter(
    prefix="/history",
    tags=["history"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        403: {"model": ErrorResponse, "description": "The user's email isn't verified yet."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)

EvaluationId = Annotated[str, Path(min_length=1, max_length=36, pattern=r"^[A-Za-z0-9._-]+$")]
NOT_FOUND = {404: {"model": ErrorResponse, "description": "This evaluation isn't yours or is gone."}}


@router.get(
    "",
    response_model=EvaluationHistoryPage,
    summary="Your evaluated jobs, newest first, 10 per page",
    description="Read-only: never calls the AI and never uses a credit.",
)
def evaluation_history(
    user: VerifiedUser,
    page: Annotated[int, Query(ge=1, le=MAX_HISTORY_PAGE)] = 1,
    verdict: VerdictFilter = "all",
    action: ActionFilter = "all",
    period: PeriodFilter = "all",
    board: Annotated[
        str | None,
        Query(max_length=MAX_BOARD_LENGTH, pattern=r"^[a-z0-9.-]+$", description="A host like bayt.com"),
    ] = None,
    q: Annotated[str | None, Query(max_length=MAX_SEARCH_LENGTH, description="Words in the title")] = None,
) -> EvaluationHistoryPage:
    return list_evaluation_history(
        user.id, page, verdict, action, period, board, (q or "").strip() or None, datetime.now(UTC)
    )


@router.get(
    "/{evaluation_id}",
    response_model=EvaluationDetailOut,
    summary="One evaluated job with its full reasoning",
    responses=NOT_FOUND,
)
def evaluation_detail(evaluation_id: EvaluationId, user: VerifiedUser) -> EvaluationDetailOut:
    detail = get_evaluation_detail(user.id, evaluation_id)
    if detail is None:
        raise HTTPException(status_code=404, detail="This evaluation was not found.")
    return detail


@router.put(
    "/{evaluation_id}/action",
    response_model=EvaluationSummaryOut,
    summary="Mark a job as applied or skipped, or clear the mark",
    description="Free: no AI call and no credit. It feeds your actioned application rate.",
    responses=NOT_FOUND,
)
def evaluation_action(
    evaluation_id: EvaluationId, payload: EvaluationActionRequest, user: VerifiedUser
) -> EvaluationSummaryOut:
    updated = set_evaluation_action(user.id, evaluation_id, payload.action)
    if updated is None:
        raise HTTPException(status_code=404, detail="This evaluation was not found.")
    return updated
