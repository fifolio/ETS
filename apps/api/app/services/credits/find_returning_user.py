from app.services.account.get_user_email import get_user_email
from app.services.deleted_emails.find_deleted_email import find_deleted_email
from app.services.deleted_emails.hash_email import hash_email
from app.types.deleted_email_record import DeletedEmailRecord


def find_returning_user(user_id: str) -> DeletedEmailRecord | None:
    """A record when this account's email belongs to an account that was deleted before."""
    email = get_user_email(user_id)
    email_hash = hash_email(email) if email else None
    return find_deleted_email(email_hash) if email_hash else None
