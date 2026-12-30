from fastapi import APIRouter

from app.exceptions.api_error import ApiError
from app.schemas.error_code import ErrorCode
from app.schemas.error_response import ErrorResponse
from app.schemas.search_guide_out import SearchGuideOut
from app.services.cv.get_cv import get_cv
from app.services.preferences.ai_language_name import ai_language_name
from app.services.search_guide.build_search_guide_inputs import build_search_guide_inputs
from app.services.search_guide.decide_search_guide_state import decide_search_guide_state
from app.services.search_guide.make_first_search_guide import make_first_search_guide
from app.services.search_guide.read_search_guide import read_search_guide
from app.services.search_guide.to_search_guide_out import to_search_guide_out
from app.services.search_guide.update_search_guide import update_search_guide
from app.types.verified_user import VerifiedUser

router = APIRouter(
    prefix="/search-guide",
    tags=["search-guide"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        402: {"model": ErrorResponse, "description": "Out of credits."},
        403: {"model": ErrorResponse, "description": "The user's email isn't verified yet."},
        502: {"model": ErrorResponse, "description": "The AI model or storage failed."},
        503: {"model": ErrorResponse, "description": "The service is unavailable."},
    },
)


@router.get(
    "",
    response_model=SearchGuideOut,
    summary="How to search job boards for this user",
    description=(
        "Keywords and filters made from the user's CV and preferences. The first guide is made "
        "here, free, as soon as the CV and a target role exist. After that this only reads: when "
        "the CV or preferences changed, status is stale and the old guide is returned until the "
        "user asks for an update, which costs credits."
    ),
)
def read_guide(user: VerifiedUser) -> SearchGuideOut:
    cv = get_cv(user.id)
    inputs = build_search_guide_inputs(user, cv)
    stored = read_search_guide(user.id)
    state = decide_search_guide_state(cv is not None, inputs.has_role, inputs.fingerprint, stored)
    if state == "missing":
        stored = make_first_search_guide(user.id, inputs, ai_language_name(user.prefs), stored)
        state = "ready"
    return to_search_guide_out(state, stored)


@router.post(
    "/update",
    response_model=SearchGuideOut,
    summary="Update the search guide",
    description=(
        "Makes a new guide from the current CV and preferences. Costs credits, and the credits "
        "are given back if it fails. Nothing is charged when the guide is already up to date."
    ),
    responses={404: {"model": ErrorResponse, "description": "The user hasn't uploaded a CV yet."}},
)
def update_guide(user: VerifiedUser) -> SearchGuideOut:
    cv = get_cv(user.id)
    if cv is None:
        raise ApiError(404, "Upload your CV first.", ErrorCode.CV_MISSING)
    inputs = build_search_guide_inputs(user, cv)
    stored = read_search_guide(user.id)
    state = decide_search_guide_state(True, inputs.has_role, inputs.fingerprint, stored)
    language = ai_language_name(user.prefs)
    if state == "missing":
        stored = make_first_search_guide(user.id, inputs, language, stored)
    elif state == "stale" and stored is not None:
        stored = update_search_guide(user.id, inputs, language, stored)
        state = "ready"
    if state == "missing":
        state = "ready"
    return to_search_guide_out(state, stored)
