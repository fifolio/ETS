from appwrite.query import Query

from app.constants.site_counters import GLOBAL_ROW_ID
from app.core.config import settings
from app.schemas.site_counters_row import SiteCountersRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def read_site_counters() -> SiteCountersRow:
    """The running totals: one row, one read. Zeros until the first evaluation or rebuild."""
    rows = iter_table_rows(
        settings.appwrite_site_counters_table_id,
        SiteCountersRow,
        [Query.equal("$id", GLOBAL_ROW_ID)],
    )
    return next((row.data for row in rows), SiteCountersRow())
