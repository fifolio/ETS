from typing import Any

from app.constants.preference_keys import PREF_KEYS
from app.schemas.preferences_update import PreferencesUpdate


def merge_prefs(current: dict[str, Any], update: PreferencesUpdate) -> dict[str, Any]:
    """A copy of `current` with only the fields that were sent changed.

    Appwrite replaces the whole prefs object on save, so everything else (role,
    seniority, job, hourly rate...) must be carried over untouched.
    """
    merged = dict(current)
    for field, key in PREF_KEYS.items():
        value = getattr(update, field)
        if value is not None:
            merged[key] = value
    return merged
