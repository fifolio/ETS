from typing import Annotated

from fastapi import APIRouter, Query

from app.schemas.analyze_response import AnalyzeResponse
from app.schemas.error_response import ErrorResponse
from app.schemas.evaluation_lookup import EvaluationLookup
from app.services.evaluations.find_evaluation_result import find_evaluation_result
from app.services.evaluations.hash_job_url import hash_job_url
from app.types.verified_user import VerifiedUser

router = APIRouter(
    prefix="/evaluations",
    tags=["evaluations"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        403: {"model": ErrorResponse, "description": "The user's email isn't verified yet."},
        502: {"model": ErrorResponse, "description": "The storage service failed."},
    },
)


@router.get(
    "/lookup",
    response_model=EvaluationLookup,
    summary="The stored result of a job page, if this user evaluated it",
    description=(
        "Read-only: never calls the AI and never uses a credit. The address is matched the same "
        "way as in /analyze (tracking parameters and a trailing slash are ignored)."
    ),
)
def lookup_evaluation(
    url: Annotated[
        str,
        Query(min_length=1, max_length=2000, description="Address of the job page"),
    ],
    user: VerifiedUser,
) -> EvaluationLookup:
    stored = find_evaluation_result(user.id, hash_job_url(url))
    if stored is None:
        return EvaluationLookup(found=False)
    return EvaluationLookup(
        found=True, result=AnalyzeResponse(**stored.model_dump(), already_evaluated=True)
    )
