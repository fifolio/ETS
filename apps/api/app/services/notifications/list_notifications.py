from appwrite.query import Query

from app.constants.notifications import NOTIFICATION_PAGE_SIZE
from app.core.config import settings
from app.schemas.notification_out import NotificationOut
from app.schemas.notification_page import NotificationPage
from app.schemas.notification_row import NotificationRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.appwrite.read_created_at import read_created_at


def list_notifications(user_id: str, cursor: str | None) -> NotificationPage:
    """The user's notifications, newest first: 10 at a time, older ones after the cursor."""
    queries = [
        Query.equal("userId", user_id),
        Query.order_desc("$createdAt"),
        Query.limit(NOTIFICATION_PAGE_SIZE + 1),  # one extra row tells us there is more
    ]
    if cursor:
        queries.append(Query.cursor_after(cursor))
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_notifications_table_id,
        queries=queries,
        model_type=NotificationRow,
    )
    rows = result.rows[:NOTIFICATION_PAGE_SIZE]
    items = [
        NotificationOut(
            id=row.id,
            kind=row.data.kind,
            message=row.data.message,
            importance=row.data.importance,
            is_read=row.data.isRead,
            created_at=read_created_at(row),
        )
        for row in rows
    ]
    has_more = len(result.rows) > NOTIFICATION_PAGE_SIZE
    return NotificationPage(items=items, next_cursor=rows[-1].id if has_more and rows else None)
