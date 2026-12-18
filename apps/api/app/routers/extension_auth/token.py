from appwrite.exception import AppwriteException
from fastapi import APIRouter, HTTPException

from app.constants.extension_auth import TOKEN_LIFETIME_SECONDS
from app.routers.extension_auth.options import EXTENSION_AUTH_ROUTER_OPTIONS
from app.schemas.error_response import ErrorResponse
from app.schemas.extension_token_out import ExtensionTokenOut
from app.services.extension_auth.create_extension_token import create_extension_token
from app.types.extension_session import ExtensionSessionHeader, require_session_secret

router = APIRouter(**EXTENSION_AUTH_ROUTER_OPTIONS)


@router.post(
    "/token",
    response_model=ExtensionTokenOut,
    summary="Get a fresh token for the extension",
    description="Send the session secret from the login in the X-ETS-Session header.",
    responses={401: {"model": ErrorResponse, "description": "The session ended: log in again."}},
)
def refresh_token(session: ExtensionSessionHeader = None) -> ExtensionTokenOut:
    secret = require_session_secret(session)
    try:
        token = create_extension_token(secret)
    except AppwriteException as exc:
        if exc.code in (400, 401):
            raise HTTPException(status_code=401, detail="Log in again.") from exc
        raise HTTPException(status_code=502, detail="The login service failed.") from exc
    return ExtensionTokenOut(token=token, expires_in=TOKEN_LIFETIME_SECONDS)