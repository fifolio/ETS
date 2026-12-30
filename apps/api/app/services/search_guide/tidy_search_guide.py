from app.constants.search_guide import (
    MAX_ALTERNATIVE_TITLES,
    MAX_EXTRA_KEYWORDS,
    MAX_LOCATIONS,
    MAX_TIPS,
)
from app.schemas.search_guide_draft import SearchGuideDraft


def _clean(items: list[str], limit: int, skip: set[str] | None = None) -> list[str]:
    """Trim, drop empty and repeated entries (ignoring case), and keep the first `limit`."""
    seen = set(skip or ())
    result: list[str] = []
    for item in items:
        text = " ".join(item.split())
        key = text.lower()
        if text and key not in seen:
            seen.add(key)
            result.append(text)
    return result[:limit]


def _unique(items: list) -> list:
    return list(dict.fromkeys(items))


def tidy_search_guide(draft: SearchGuideDraft) -> SearchGuideDraft:
    """Enforce the limits the model may ignore. Raises ValueError when there is no main title."""
    main_title = " ".join(draft.main_title.split())
    if not main_title:
        raise ValueError("The search guide has no main title")
    return SearchGuideDraft(
        main_title=main_title,
        alternative_titles=_clean(draft.alternative_titles, MAX_ALTERNATIVE_TITLES, {main_title.lower()}),
        extra_keywords=_clean(draft.extra_keywords, MAX_EXTRA_KEYWORDS),
        keyword_language=" ".join(draft.keyword_language.split()),
        work_arrangements=_unique(draft.work_arrangements),
        locations=_clean(draft.locations, MAX_LOCATIONS),
        experience_levels=_unique(draft.experience_levels),
        employment_types=_unique(draft.employment_types),
        tips=_clean(draft.tips, MAX_TIPS),
    )
