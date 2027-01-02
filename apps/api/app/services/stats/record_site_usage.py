import logging

from app.constants.site_counters import GLOBAL_ROW_ID, ZERO_COUNTERS
from app.core.config import settings
from app.services.stats.add_to_counter import add_to_counter
from app.types.evaluation_savings import EvaluationSavings

logger = logging.getLogger(__name__)


def record_site_usage(savings: EvaluationSavings, new_user: bool) -> None:
    """Add one evaluation to the public totals. Never raises: the verdict matters more."""
    amounts = (
        ("users", 1 if new_user else 0),
        ("evaluations", 1),
        ("minutes", savings.minutes),
        ("cash", savings.cash),
    )
    for column, value in amounts:
        try:
            add_to_counter(
                settings.appwrite_site_counters_table_id, GLOBAL_ROW_ID, column, value, ZERO_COUNTERS
            )
        except Exception:
            logger.exception("Could not update the site counter %s", column)
