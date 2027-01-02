import logging

from app.constants.site_counters import BOARD_KIND
from app.core.config import settings
from app.services.stats.add_to_counter import add_to_counter
from app.services.stats.breakdown_row_id import breakdown_row_id

logger = logging.getLogger(__name__)


def record_site_board(host: str | None) -> None:
    """Count one more evaluation for a job board. Never raises."""
    if not host:
        return
    try:
        add_to_counter(
            settings.appwrite_site_breakdown_table_id,
            breakdown_row_id(BOARD_KIND, host),
            "count",
            1,
            {"kind": BOARD_KIND, "name": host, "count": 0},
        )
    except Exception:
        logger.exception("Could not count the evaluation for board %s", host)
