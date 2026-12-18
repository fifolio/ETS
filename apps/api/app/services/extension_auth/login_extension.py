import logging

from appwrite.exception import AppwriteException
from appwrite.services.account import Account

from app.services.extension_auth.build_clients import build_admin_client
from app.services.extension_auth.create_extension_token import create_extension_token
from app.services.extension_auth.delete_extension_session import delete_extension_session

logger = logging.getLogger(__name__)


def login_extension(email: str, password: str) -> tuple[str, str]:
    """Check the credentials with Appwrite. Returns (session secret, token).

    Raises AppwriteException when the credentials are wrong or Appwrite fails.
    """
    session = Account(build_admin_client()).create_email_password_session(
        email=email, password=password
    )
    try:
        return session.secret, create_extension_token(session.secret)
    except AppwriteException:
        try:
            delete_extension_session(session.secret)  # don't leave an unused session behind
        except AppwriteException:
            logger.warning("Could not clean up the extension session")
        raise