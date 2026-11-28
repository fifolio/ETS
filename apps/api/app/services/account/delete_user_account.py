from datetime import UTC, datetime

from app.services.account.delete_appwrite_user import delete_appwrite_user
from app.services.account.delete_user_data import delete_user_data
from app.services.deleted_emails.remember_deleted_email import remember_deleted_email


def delete_user_account(user_id: str) -> None:
    """Delete the user's data first, so a failure leaves the account in place to retry."""
    remember_deleted_email(user_id, datetime.now(UTC))  # before anything is deleted
    delete_user_data(user_id)
    delete_appwrite_user(user_id)
