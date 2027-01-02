from itertools import islice

from appwrite.query import Query

from app.constants.site_stats import SNAPSHOT_LOOKBACK_ROWS
from app.core.config import settings
from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def read_recent_snapshots() -> dict[str, SiteSnapshotRow]:
    """The newest snapshots by day. Rows are written in day order, so $createdAt sorts them."""
    rows = iter_table_rows(
        settings.appwrite_snapshots_table_id,
        SiteSnapshotRow,
        [Query.order_desc("$createdAt")],
    )
    return {row.data.day: row.data for row in islice(rows, SNAPSHOT_LOOKBACK_ROWS)}
