from app.constants.search_guide import SEARCH_GUIDE_UPDATE_CREDITS
from app.schemas.search_guide_out import SearchGuideOut, SearchGuideStatus
from app.types.stored_search_guide import StoredSearchGuide


def to_search_guide_out(status: SearchGuideStatus, stored: StoredSearchGuide | None) -> SearchGuideOut:
    has_guide = status in ("ready", "stale") and stored is not None
    return SearchGuideOut(
        status=status,
        guide=stored.guide if has_guide and stored else None,
        update_cost=SEARCH_GUIDE_UPDATE_CREDITS,
        generated_at=stored.generated_at if has_guide and stored else None,
    )
