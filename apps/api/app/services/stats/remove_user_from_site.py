import logging
from collections import Counter

from app.constants.site_counters import BOARD_KIND, GLOBAL_ROW_ID, ZERO_COUNTERS
from app.core.config import settings
from app.schemas.usage_row import UsageRow
from app.services.stats.add_to_counter import add_to_counter
from app.services.stats.breakdown_row_id import breakdown_row_id

logger = logging.getLogger(__name__)


def remove_usage_from_site(usage: UsageRow | None) -> None:
    """Take a deleted user's share out of the public totals. Never raises."""
    if usage is None:
        return
    amounts = (
        ("users", -1),
        ("evaluations", -usage.evaluationCount),
        ("minutes", -usage.minutesTotal),
        ("cash", -usage.cashTotal),
    )
    for column, value in amounts:
        try:
            add_to_counter(
                settings.appwrite_site_counters_table_id, GLOBAL_ROW_ID, column, value, ZERO_COUNTERS
            )
        except Exception:
            logger.exception("Could not subtract from the site counter %s", column)


def remove_boards_from_site(boards: Counter[str]) -> None:
    """Take a deleted user's evaluations out of the per-board counts. Never raises."""
    for host, count in boards.items():
        try:
            add_to_counter(
                settings.appwrite_site_breakdown_table_id,
                breakdown_row_id(BOARD_KIND, host),
                "count",
                -count,
                {"kind": BOARD_KIND, "name": host, "count": 0},
            )
        except Exception:
            logger.exception("Could not subtract from the board count %s", host)
