def read_bool_pref(value: object) -> bool | None:
    """True or false when the preference clearly says so, otherwise None (not set)."""
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        lowered = value.strip().lower()
        if lowered in ("true", "yes", "1"):
            return True
        if lowered in ("false", "no", "0"):
            return False
    return None
