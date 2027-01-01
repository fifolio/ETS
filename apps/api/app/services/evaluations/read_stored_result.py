import logging

from app.schemas.match_result import MatchResult

logger = logging.getLogger(__name__)


def read_stored_result(result_json: str | None) -> MatchResult | None:
    """The stored result, or None when it is missing or can't be read."""
    if not result_json:
        return None
    try:
        return MatchResult.model_validate_json(result_json)
    except ValueError:
        logger.warning("The stored result of an evaluation could not be read")
        return None
