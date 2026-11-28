from datetime import datetime

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.deleted_emails.find_deleted_email import find_deleted_email


def save_deleted_email(email_hash: str, next_credits_at: datetime, now: datetime) -> None:
    """Create or update the record that prevents returning users from getting free credits."""
    existing = find_deleted_email(email_hash)
    if existing is None:
        get_tables_db().create_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_deleted_emails_table_id,
            row_id=email_hash,
            data={
                "nextCreditsAt": next_credits_at.isoformat(),
                "deletedAt": now.isoformat(),
                "deletionCount": 1,
            },
        )
        return

    get_tables_db().update_row(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_deleted_emails_table_id,
        row_id=email_hash,
        data={
            "nextCreditsAt": max(existing.next_credits_at, next_credits_at).isoformat(),
            "deletedAt": now.isoformat(),
            "deletionCount": existing.deletion_count + 1,
        },
    )
