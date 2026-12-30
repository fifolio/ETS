import logging
from datetime import UTC, datetime

from app.constants.search_guide import REFUND_REASON, SEARCH_GUIDE_UPDATE_CREDITS, UPDATE_REASON
from app.exceptions.api_error import ApiError
from app.schemas.error_code import ErrorCode
from app.services.credits.ensure_credit_account import ensure_credit_account
from app.services.credits.refund_credits import refund_credits
from app.services.credits.reserve_credits import reserve_credits
from app.services.search_guide.generate_search_guide import generate_search_guide
from app.services.search_guide.read_search_guide import read_search_guide
from app.services.search_guide.save_search_guide import save_search_guide
from app.types.search_guide_inputs import SearchGuideInputs
from app.types.stored_search_guide import StoredSearchGuide

logger = logging.getLogger(__name__)


def update_search_guide(
    user_id: str, inputs: SearchGuideInputs, language: str, stored: StoredSearchGuide
) -> StoredSearchGuide:
    """A paid update: take the credit first, give it back if the AI call or the save fails."""
    ensure_credit_account(user_id, datetime.now(UTC))
    reserved = reserve_credits(user_id, SEARCH_GUIDE_UPDATE_CREDITS, UPDATE_REASON)
    if reserved is None:
        raise ApiError(
            402,
            "You are out of credits. Buy a top-up or upgrade your plan.",
            ErrorCode.OUT_OF_CREDITS,
        )
    try:
        guide = generate_search_guide(inputs, language)
        save_search_guide(
            user_id, inputs.fingerprint, guide, stored.generated_count + 1, stored.row_id
        )
    except RuntimeError as exc:
        refund_credits(user_id, reserved, REFUND_REASON)
        logger.error("AI service is not configured: %s", exc)
        raise ApiError(503, "The AI service is unavailable.", ErrorCode.AI_UNAVAILABLE) from exc
    except Exception as exc:
        refund_credits(user_id, reserved, REFUND_REASON)
        logger.exception("Search guide update failed")
        raise ApiError(
            502, "The AI model failed to respond. Please try again.", ErrorCode.AI_FAILED
        ) from exc
    saved = read_search_guide(user_id)
    if saved is None:
        refund_credits(user_id, reserved, REFUND_REASON)
        raise ApiError(502, "The search guide could not be saved.", ErrorCode.AI_FAILED)
    return saved
