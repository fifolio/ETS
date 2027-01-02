from appwrite.query import Query

from app.core.config import settings
from app.schemas.usage_row import UsageRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def read_usage_row(user_id: str) -> UsageRow | None:
    """The user's usage totals, or None for a user who never evaluated."""
    rows = iter_table_rows(settings.appwrite_usage_table_id, UsageRow, [Query.equal("$id", user_id)])
    return next((row.data for row in rows), None)
