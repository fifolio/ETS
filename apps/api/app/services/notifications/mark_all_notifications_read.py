from appwrite.query import Query

from app.core.config import settings
from app.schemas.notification_row import NotificationRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.cleanup.apply_to_each import apply_to_each

BATCH = 100
MAX_ROUNDS = 5


def mark_all_notifications_read(user_id: str) -> int:
    """Mark the user's unread notifications as read. Returns how many were marked."""
    tables = get_tables_db()
    marked = 0
    for _ in range(MAX_ROUNDS):
        result = tables.list_rows(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_notifications_table_id,
            queries=[
                Query.equal("userId", user_id),
                Query.equal("isRead", False),
                Query.limit(BATCH),
            ],
            model_type=NotificationRow,
        )
        if not result.rows:
            break
        done, _failed = apply_to_each(
            result.rows,
            lambda row: tables.update_row(
                database_id=settings.appwrite_database_id,
                table_id=settings.appwrite_notifications_table_id,
                row_id=row.id,
                data={"isRead": True},
            ),
        )
        marked += done
        if len(result.rows) < BATCH:
            break
    return marked
