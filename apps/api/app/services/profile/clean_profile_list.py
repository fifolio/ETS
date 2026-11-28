from app.constants.candidate_profile import MAX_LIST_ITEMS
from app.services.profile.clean_profile_text import clean_profile_text


def clean_profile_list(value: object) -> list[str]:
    """A list preference as clean, unique items. A comma-separated text works too."""
    if isinstance(value, str):
        items = value.split(",")
    elif isinstance(value, list | tuple):
        items = list(value)
    else:
        return []
    cleaned: list[str] = []
    for item in items:
        text = clean_profile_text(item)
        if text and text not in cleaned:
            cleaned.append(text)
    return cleaned[:MAX_LIST_ITEMS]
