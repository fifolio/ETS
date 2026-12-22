from fastapi import APIRouter, HTTPException

from app.schemas.error_response import ErrorResponse
from app.schemas.preferences_out import PreferencesOut
from app.schemas.preferences_update import PreferencesUpdate
from app.services.preferences.build_preferences import build_preferences
from app.services.preferences.find_language import find_language
from app.services.preferences.update_user_preferences import update_user_preferences
from app.types.verified_user import VerifiedUser

router = APIRouter(
    tags=["preferences"],
    responses={
        401: {"model": ErrorResponse, "description": "Missing or invalid token."},
        403: {"model": ErrorResponse, "description": "The user's email isn't verified yet."},
    },
)


@router.get(
    "/preferences",
    response_model=PreferencesOut,
    summary="The logged-in user's theme and language, ready to use",
    description=(
        "For the extension. Unknown values are replaced by the defaults, and a language that "
        "isn't translated yet is reported as English in effective_language."
    ),
)
def read_preferences(user: VerifiedUser) -> PreferencesOut:
    return build_preferences(user.prefs)


@router.patch(
    "/preferences",
    response_model=PreferencesOut,
    summary="Change the evaluation mode, language or theme",
    description=(
        "Only the fields you send change; every other preference is kept. "
        "Returns the preferences as GET /preferences does."
    ),
    responses={
        422: {
            "model": ErrorResponse,
            "description": "An unknown field, language or value.",
        }
    },
)
def update_preferences(user: VerifiedUser, body: PreferencesUpdate) -> PreferencesOut:
    if body.language is not None and find_language(body.language) is None:
        raise HTTPException(status_code=422, detail="Unknown language.")
    return build_preferences(update_user_preferences(user.id, body))
