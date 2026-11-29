from datetime import datetime, timedelta

from appwrite.query import Query

from app.constants.notifications import NOTIFICATION_RETENTION_DAYS
from app.core.config import settings
from app.schemas.notification_row import NotificationRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def list_old_notification_ids(now: datetime) -> list[str]:
    """Notifications older than the retention period, listed before any is deleted."""
    cutoff = now - timedelta(days=NOTIFICATION_RETENTION_DAYS)
    rows = iter_table_rows(
        settings.appwrite_notifications_table_id,
        NotificationRow,
        [Query.less_than("$createdAt", cutoff.isoformat())],
    )
    return [row.id for row in rows]
