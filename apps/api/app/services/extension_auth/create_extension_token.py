from appwrite.services.account import Account
from appwrite.services.users import Users

from app.services.extension_auth.build_clients import build_admin_client, build_session_client


def create_extension_token(session_secret: str) -> str:
    """A fresh JWT for this session. Raises AppwriteException if the session is invalid."""
    session = Account(build_session_client(session_secret)).get_session(session_id="current")
    return Users(build_admin_client()).create_jwt(
        user_id=session.userid, session_id=session.id
    ).jwt