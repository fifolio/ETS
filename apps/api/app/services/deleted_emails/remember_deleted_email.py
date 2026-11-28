from datetime import datetime

from app.services.account.get_user_email import get_user_email
from app.services.deleted_emails.compute_next_credits_at import compute_next_credits_at
from app.services.deleted_emails.hash_email import hash_email
from app.services.deleted_emails.save_deleted_email import save_deleted_email
from app.services.subscriptions.find_subscription_row import find_subscription_row


def remember_deleted_email(user_id: str, now: datetime) -> None:
    """Keep an email hash before deletion so a re-signup can't get free credits."""
    record = find_subscription_row("$id", user_id)
    if record is None:
        return  # no credits were ever given: nothing to protect
    email = get_user_email(user_id)
    email_hash = hash_email(email) if email else None
    if email_hash is None:
        return
    save_deleted_email(email_hash, compute_next_credits_at(record, now), now)
