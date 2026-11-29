from appwrite.exception import AppwriteException
from appwrite.id import ID

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db


def create_notification_row(
    user_id: str, kind: str, importance: str, message: str, dedupe_key: str | None
) -> bool:
    """Store a notification. False when its key was already used (a repeat of the same event)."""
    try:
        get_tables_db().create_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_notifications_table_id,
            row_id=ID.unique(),
            data={
                "userId": user_id,
                "kind": kind,
                "message": message,
                "importance": importance,
                "isRead": False,
                "dedupeKey": dedupe_key,
            },
        )
    except AppwriteException as exc:
        if exc.code == 409:  # the unique index on dedupeKey
            return False
        raise
    return True
