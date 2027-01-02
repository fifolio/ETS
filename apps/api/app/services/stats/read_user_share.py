import logging
from collections import Counter

from app.services.stats.tally_user_boards import tally_user_boards
from app.services.usage.read_usage_row import read_usage_row
from app.types.user_share import UserShare

logger = logging.getLogger(__name__)


def read_user_share(user_id: str) -> UserShare:
    """Never raises: deleting an account must not fail because a counter could not be read."""
    try:
        usage = read_usage_row(user_id)
    except Exception:
        logger.exception("Could not read the usage of the user being deleted")
        usage = None
    try:
        boards = tally_user_boards(user_id)
    except Exception:
        logger.exception("Could not tally the boards of the user being deleted")
        boards = Counter()
    return UserShare(usage=usage, boards=boards)
