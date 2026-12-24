from typing import Any

from app.constants.languages import DEFAULT_LANGUAGE
from app.services.preferences.find_language import find_language
from app.services.preferences.normalize_language import normalize_language


def ai_language_name(prefs: dict[str, Any]) -> str:
    """The language the AI should write in, named in English and in the language itself."""
    language = find_language(normalize_language(prefs.get("language"))) or find_language(
        DEFAULT_LANGUAGE
    )
    if language is None:
        return "English"
    if language.native_name == language.name:
        return language.name
    return f"{language.name} ({language.native_name})"