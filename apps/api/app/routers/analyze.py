import logging
from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, Header, HTTPException

from app.chains.analyze import analyze
from app.schemas.analyze_request import AnalyzeRequest
from app.schemas.analyze_response import AnalyzeResponse
from app.schemas.error_response import ErrorResponse
from app.services.credits.ensure_credit_account import ensure_credit_account
from app.services.credits.refund_credits import refund_credits
from app.services.credits.reserve_credits import reserve_credits
from app.services.cv.get_cv import get_cv
from app.services.evaluations.find_previous_evaluation import find_previous_evaluation
from app.services.extensions.find_extension_id import find_extension_id
from app.services.extensions.record_extension_use import record_extension_use
from app.services.job_boards.is_job_url_allowed import is_job_url_allowed
from app.services.notifications.notify_user import notify_user
from app.services.profile.with_candidate_profile import with_candidate_profile
from app.services.usage.record_evaluation import record_evaluation
from app.types.verified_user import VerifiedUser

logger = logging.getLogger(__name__)

router = APIRouter(
    tags=["analyze"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        402: {"model": ErrorResponse, "description": "Out of credits."},
        403: {
            "model": ErrorResponse,
            "description": "Email not verified, extension removed, or job board not enabled.",
        },
        404: {"model": ErrorResponse, "description": "The user hasn't uploaded a CV yet."},
        422: {"description": "Invalid input: the job text is missing, too short, or too long."},
        502: {"model": ErrorResponse, "description": "The AI model or storage failed."},
        503: {"model": ErrorResponse, "description": "The service is unavailable."},
    },
)


@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
    response_description="Verdict, score, and reasons for the match.",
    summary="Smash or pass a job post",
    description=(
        "Compares the logged-in user's stored CV with a job post. If this user already evaluated "
        "the same page, the stored result is returned with already_evaluated set to true, and "
        "nothing is counted again."
    ),
)
def analyze_job(
    payload: AnalyzeRequest,
    user: VerifiedUser,
    install_id: Annotated[str | None, Header(alias="X-ETS-Install-Id", max_length=64)] = None,
) -> AnalyzeResponse:

    cv = get_cv(user.id)
    if cv is None:
        raise HTTPException(status_code=404, detail="Upload your CV before evaluating a job.")

    if install_id and find_extension_id(user.id, install_id) is None:
        raise HTTPException(
            status_code=403,
            detail="This extension was removed from your account. Log in again.",
        )

    if not is_job_url_allowed(user, payload.job_url):
        raise HTTPException(
            status_code=403,
            detail="This job board isn't enabled for your account. Check Settings, Job boards.",
        )

    previous = find_previous_evaluation(user.id, payload.job_url)
    if previous is not None:
        record_extension_use(user.id, install_id, counted=False)
        return AnalyzeResponse(**previous.model_dump(), already_evaluated=True)

    ensure_credit_account(user.id, datetime.now(UTC))
    reserved = reserve_credits(user.id)
    if reserved is None:
        raise HTTPException(
            status_code=402,
            detail="You are out of credits. Buy a top-up or upgrade your plan.",
        )

    try:
        result = analyze(with_candidate_profile(cv.text, user.prefs), payload.job_text)
    except RuntimeError as exc:
        refund_credits(user.id, reserved)
        logger.error("AI service is not configured: %s", exc)
        raise HTTPException(status_code=503, detail="The AI service is unavailable.") from exc
    except Exception as exc:
        refund_credits(user.id, reserved)
        logger.exception("Analysis failed")
        raise HTTPException(
            status_code=502, detail="The AI model failed to respond. Please try again."
        ) from exc

    record_evaluation(
        user, result, payload.job_url, payload.job_title, payload.job_text, install_id
    )
    verdict = getattr(result, "verdict", "")
    notify_user(
        user.id,
        "evaluation_completed",
        {"job": payload.job_title or "a job post", "verdict": verdict},
    )
    return AnalyzeResponse(**result.model_dump())
