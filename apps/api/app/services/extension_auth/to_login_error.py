import logging

from appwrite.exception import AppwriteException
from fastapi import HTTPException

logger = logging.getLogger(__name__)


def to_login_error(exc: AppwriteException) -> HTTPException:
    """The API error for a failed login or token request. Never repeats Appwrite's message."""
    if exc.code in (400, 401):
        return HTTPException(status_code=401, detail="Wrong email or password.")
    if exc.code == 403:
        return HTTPException(status_code=403, detail="This account can't log in.")
    if exc.code == 429:
        return HTTPException(status_code=429, detail="Too many attempts. Try again later.")
    logger.error("Appwrite login failed with code %s", exc.code)
    return HTTPException(status_code=502, detail="The login service failed. Please try again.")