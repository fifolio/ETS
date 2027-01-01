from datetime import datetime, timedelta

from appwrite.query import Query

from app.constants.billing import HISTORY_PAGE_SIZE
from app.constants.evaluation_history import PERIOD_DAYS
from app.types.evaluation_filters import ActionFilter, PeriodFilter, VerdictFilter


def build_evaluation_history_queries(
    user_id: str,
    page: int,
    verdict: VerdictFilter,
    action: ActionFilter,
    period: PeriodFilter,
    board: str | None,
    search: str | None,
    now: datetime,
) -> list[str]:
    """This user's evaluations, newest first, one page, with the chosen filters."""
    queries = [
        Query.equal("userId", user_id),
        Query.order_desc("$createdAt"),
        Query.limit(HISTORY_PAGE_SIZE),
        Query.offset((page - 1) * HISTORY_PAGE_SIZE),
    ]
    if verdict != "all":
        queries.append(Query.equal("verdict", verdict))
    if action == "none":
        queries.append(Query.is_null("action"))
    elif action != "all":
        queries.append(Query.equal("action", action))
    if period != "all":
        since = now - timedelta(days=PERIOD_DAYS[period])
        queries.append(Query.greater_than_equal("$createdAt", since.isoformat()))
    if board:
        queries.append(Query.equal("host", board))
    if search:
        queries.append(Query.search("jobTitle", search))
    return queries
