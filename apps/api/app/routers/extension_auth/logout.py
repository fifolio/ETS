import logging

from appwrite.exception import AppwriteException
from fastapi import APIRouter

from app.routers.extension_auth.options import EXTENSION_AUTH_ROUTER_OPTIONS
from app.services.extension_auth.delete_extension_session import delete_extension_session
from app.types.extension_session import ExtensionSessionHeader, require_session_secret

logger = logging.getLogger(__name__)
router = APIRouter(**EXTENSION_AUTH_ROUTER_OPTIONS)


@router.post(
    "/logout",
    status_code=204,
    summary="Log the extension out",
    description="Ends the session. Succeeds even if the session had already ended.",
)
def logout(session: ExtensionSessionHeader = None) -> None:
    secret = require_session_secret(session)
    try:
        delete_extension_session(secret)
    except AppwriteException:
        logger.info("The extension session was already gone")