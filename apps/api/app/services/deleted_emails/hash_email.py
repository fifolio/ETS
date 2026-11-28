import hashlib
import hmac
import logging

from app.constants.deleted_emails import EMAIL_HASH_LENGTH
from app.core.config import settings
from app.services.deleted_emails.normalize_email import normalize_email

logger = logging.getLogger(__name__)


def hash_email(email: str) -> str | None:
    """A keyed, one-way hash of the normalized email. None when the secret isn't set."""
    if not settings.email_hash_secret:
        logger.error("EMAIL_HASH_SECRET is not set: returning emails can't be recognized")
        return None
    digest = hmac.new(
        settings.email_hash_secret.encode("utf-8"),
        normalize_email(email).encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    return digest[:EMAIL_HASH_LENGTH]
