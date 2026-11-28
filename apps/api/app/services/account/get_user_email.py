from appwrite.exception import AppwriteException

from app.services.appwrite.get_users import get_users


def get_user_email(user_id: str) -> str | None:
    try:
        user = get_users().get(user_id=user_id)
    except AppwriteException as exc:
        if exc.code == 404:
            return None
        raise
    email = getattr(user, "email", None)
    return email if isinstance(email, str) and email else None
