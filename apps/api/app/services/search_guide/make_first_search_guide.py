import logging

from app.exceptions.api_error import ApiError
from app.schemas.error_code import ErrorCode
from app.services.search_guide.generate_search_guide import generate_search_guide
from app.services.search_guide.read_search_guide import read_search_guide
from app.services.search_guide.save_search_guide import save_search_guide
from app.types.search_guide_inputs import SearchGuideInputs
from app.types.stored_search_guide import StoredSearchGuide

logger = logging.getLogger(__name__)


def make_first_search_guide(
    user_id: str, inputs: SearchGuideInputs, language: str, existing: StoredSearchGuide | None
) -> StoredSearchGuide:
    """The free guide: nothing is charged. Replaces an unreadable older row when there is one."""
    try:
        guide = generate_search_guide(inputs, language)
    except RuntimeError as exc:
        logger.error("AI service is not configured: %s", exc)
        raise ApiError(503, "The AI service is unavailable.", ErrorCode.AI_UNAVAILABLE) from exc
    except Exception as exc:
        logger.exception("Search guide failed")
        raise ApiError(
            502, "The AI model failed to respond. Please try again.", ErrorCode.AI_FAILED
        ) from exc

    count = (existing.generated_count if existing else 0) + 1
    try:
        save_search_guide(user_id, inputs.fingerprint, guide, count, existing.row_id if existing else None)
    except Exception:
        # Two requests can race to create the first row; the unique index lets one win.
        winner = read_search_guide(user_id)
        if winner is None or winner.guide is None:
            raise
        return winner
    saved = read_search_guide(user_id)
    if saved is None:
        raise ApiError(502, "The search guide could not be saved.", ErrorCode.AI_FAILED)
    return saved
