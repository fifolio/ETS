from datetime import datetime
from itertools import islice

from app.constants.analytics import MAX_ANALYTICS_ROWS
from app.core.config import settings
from app.schemas.evaluation_analytics_row import EvaluationAnalyticsRow
from app.services.analytics.build_analytics_queries import build_analytics_queries
from app.services.analytics.summarize_evaluations import summarize_evaluations
from app.services.appwrite.iter_table_rows import iter_table_rows
from app.types.analytics_totals import AnalyticsTotals
from app.types.evaluation_filters import PeriodFilter


def read_period_totals(user_id: str, period: PeriodFilter, now: datetime) -> AnalyticsTotals:
    """Read the user's evaluations in the period and add them up. Read-only: no AI, no credit."""
    rows = iter_table_rows(
        settings.appwrite_evaluations_table_id,
        EvaluationAnalyticsRow,
        build_analytics_queries(user_id, period, now),
    )
    read = list(islice(rows, MAX_ANALYTICS_ROWS + 1))  # one extra row tells us there is more
    truncated = len(read) > MAX_ANALYTICS_ROWS
    return summarize_evaluations(read[:MAX_ANALYTICS_ROWS], truncated)
