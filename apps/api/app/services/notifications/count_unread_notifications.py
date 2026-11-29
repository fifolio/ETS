from appwrite.query import Query

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db


def count_unread_notifications(user_id: str) -> int:
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_notifications_table_id,
        queries=[Query.equal("userId", user_id), Query.equal("isRead", False), Query.limit(1)],
    )
    return result.total
