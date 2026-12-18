from appwrite.exception import AppwriteException
from fastapi import APIRouter

from app.constants.extension_auth import TOKEN_LIFETIME_SECONDS
from app.routers.extension_auth.options import EXTENSION_AUTH_ROUTER_OPTIONS
from app.schemas.error_response import ErrorResponse
from app.schemas.extension_login_out import ExtensionLoginOut
from app.schemas.extension_login_request import ExtensionLoginRequest
from app.services.extension_auth.login_extension import login_extension
from app.services.extension_auth.to_login_error import to_login_error

router = APIRouter(**EXTENSION_AUTH_ROUTER_OPTIONS)


@router.post(
    "/login",
    response_model=ExtensionLoginOut,
    summary="Log the browser extension in",
    description=(
        "Checks the email and password with Appwrite and returns a session secret, which the "
        "extension keeps, and a short-lived token. The password is never stored or logged."
    ),
    responses={
        401: {"model": ErrorResponse, "description": "Wrong email or password."},
        403: {"model": ErrorResponse, "description": "This account can't log in."},
        429: {"model": ErrorResponse, "description": "Too many attempts."},
    },
)
def login(payload: ExtensionLoginRequest) -> ExtensionLoginOut:
    try:
        session_secret, token = login_extension(payload.email, payload.password)
    except AppwriteException as exc:
        raise to_login_error(exc) from exc
    return ExtensionLoginOut(
        session_secret=session_secret, token=token, expires_in=TOKEN_LIFETIME_SECONDS
    )