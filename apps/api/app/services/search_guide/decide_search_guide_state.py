from typing import Literal

from app.types.stored_search_guide import StoredSearchGuide

SearchGuideDecision = Literal["needs_cv", "needs_profile", "missing", "ready", "stale"]


def decide_search_guide_state(
    has_cv: bool,
    has_role: bool,
    fingerprint: str,
    stored: StoredSearchGuide | None,
) -> SearchGuideDecision:
    """What to do for this user. "missing" means no usable guide yet, so the first one is free."""
    if not has_cv:
        return "needs_cv"
    if not has_role:
        return "needs_profile"
    if stored is None or stored.guide is None:
        return "missing"
    return "ready" if stored.fingerprint == fingerprint else "stale"
