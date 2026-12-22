from typing import Any

from app.schemas.preferences_update import PreferencesUpdate
from app.services.appwrite.get_users import get_users
from app.services.appwrite.read_user_prefs import read_user_prefs
from app.services.preferences.merge_prefs import merge_prefs


def update_user_preferences(user_id: str, update: PreferencesUpdate) -> dict[str, Any]:
    """Save the changed preferences and return the user's full prefs."""
    users = get_users()
    current = read_user_prefs(users.get_prefs(user_id=user_id))
    merged = merge_prefs(current, update)
    if merged != current:
        users.update_prefs(user_id=user_id, prefs=merged)
    return merged
