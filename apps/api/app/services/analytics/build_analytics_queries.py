from datetime import datetime, timedelta

from appwrite.query import Query

from app.constants.evaluation_history import PERIOD_DAYS
from app.types.evaluation_filters import PeriodFilter

COLUMNS = ["score", "matchRatio", "action", "minutesSaved", "cashEquivalent"]


def build_analytics_queries(user_id: str, period: PeriodFilter, now: datetime) -> list[str]:
    """This user's evaluations in the period, newest first, with only the columns we sum."""
    queries = [
        Query.equal("userId", user_id),
        Query.order_desc("$createdAt"),
        Query.select(COLUMNS),
    ]
    if period != "all":
        since = now - timedelta(days=PERIOD_DAYS[period])
        queries.append(Query.greater_than_equal("$createdAt", since.isoformat()))
    return queries
