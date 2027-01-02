import logging

from appwrite.exception import AppwriteException

from app.core.config import settings
from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.services.appwrite.get_tables_db import get_tables_db

logger = logging.getLogger(__name__)


def save_snapshot(snapshot: SiteSnapshotRow) -> None:
    """Write the day's snapshot once. Never raises: the totals matter more than the history."""
    try:
        get_tables_db().create_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_snapshots_table_id,
            row_id=snapshot.day,
            data=snapshot.model_dump(),
        )
    except AppwriteException as exc:
        if exc.code != 409:  # 409: another request already wrote today's snapshot
            logger.exception("Could not save the site snapshot")
    except Exception:
        logger.exception("Could not save the site snapshot")
