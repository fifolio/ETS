from appwrite.query import Query

from app.core.config import settings
from app.schemas.usage_row import UsageRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.types.usage_stats import UsageStats


def get_usage_stats(user_id: str) -> UsageStats:
    """The user's running totals. A user who never evaluated has zeros."""
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_usage_table_id,
        queries=[Query.equal("$id", user_id), Query.limit(1)],
        model_type=UsageRow,
    )
    if not result.rows:
        return UsageStats(evaluations=0, words=0, minutes=0, cash=0)
    row = result.rows[0].data
    return UsageStats(
        evaluations=row.evaluationCount,
        words=row.wordsTotal,
        minutes=row.minutesTotal,
        cash=row.cashTotal,
    )
