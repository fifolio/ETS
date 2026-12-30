import hashlib


def fingerprint_search_guide(cv_text: str, preferences_text: str) -> str:
    """A short code for the CV and preferences a guide was made from. It changes when either does."""
    digest = hashlib.sha256()
    digest.update(cv_text.strip().encode("utf-8"))
    digest.update(b"\x00")
    digest.update(preferences_text.strip().encode("utf-8"))
    return digest.hexdigest()
