from datetime import datetime

from appwrite.exception import AppwriteException

from app.services.appwrite.get_users import get_users
from app.services.appwrite.parse_optional_datetime import parse_optional_datetime


def get_password_update(user_id: str) -> datetime | None:
    """When Appwrite says the user's password last changed, or None."""
    try:
        user = get_users().get(user_id=user_id)
    except AppwriteException as exc:
        if exc.code == 404:
            return None
        raise
    value = (
        getattr(user, "password_update", None)
        or getattr(user, "passwordUpdate", None)
        or getattr(user, "$updatedAt", None)
        or getattr(user, "updatedAt", None)
    )
    return parse_optional_datetime(value)
