import re

from app.constants.candidate_profile import MAX_TEXT_LENGTH

CONTROL_CHARACTERS = re.compile(r"[\x00-\x1f\x7f]+")


def clean_profile_text(value: object) -> str | None:
    """One preference as safe single-line text, or None when there is nothing usable."""
    if isinstance(value, bool) or not isinstance(value, str | int | float):
        return None
    if isinstance(value, float) and value.is_integer():
        value = int(value)
    text = " ".join(CONTROL_CHARACTERS.sub(" ", str(value)).split())
    return text[:MAX_TEXT_LENGTH] or None
