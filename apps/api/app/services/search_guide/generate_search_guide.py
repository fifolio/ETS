import logging

from app.chains.build_search_guide_chain import build_search_guide_chain
from app.core.config import settings
from app.schemas.search_guide_draft import SearchGuideDraft
from app.services.search_guide.tidy_search_guide import tidy_search_guide
from app.types.search_guide_inputs import SearchGuideInputs

logger = logging.getLogger(__name__)


def generate_search_guide(inputs: SearchGuideInputs, language: str) -> SearchGuideDraft:
    """One AI call. Tries the main model, then the fallback. RuntimeError means not configured."""
    models = [model for model in (settings.groq_model, settings.groq_fallback_model) if model]
    if not models:
        raise RuntimeError("GROQ_MODEL is not set in the root .env file")
    last_error: Exception | None = None
    for model in models:
        try:
            draft = build_search_guide_chain(model).invoke(
                {"language": language, "preferences": inputs.preferences_text, "cv": inputs.cv_text}
            )
            return tidy_search_guide(draft)
        except RuntimeError:
            raise
        except Exception as exc:
            logger.warning("Search guide failed with model %s: %s", model, exc)
            last_error = exc
    raise last_error  # type: ignore[misc]  # models is not empty, so an error was kept
