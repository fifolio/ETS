from typing import Any

from app.constants.languages import DEFAULT_LANGUAGE
from app.services.preferences.find_language import find_language
from app.services.preferences.normalize_language import normalize_language


def ai_language_name(prefs: dict[str, Any]) -> str:
    """The English name of the language the AI should write in: the account's choice."""
    language = find_language(normalize_language(prefs.get("language"))) or find_language(
        DEFAULT_LANGUAGE
    )
    return language.name if language else "English"