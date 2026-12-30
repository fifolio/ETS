from app.schemas.search_guide_draft import SearchGuideDraft
from app.services.search_guide.decide_search_guide_state import decide_search_guide_state
from app.types.stored_search_guide import StoredSearchGuide

GUIDE = SearchGuideDraft(
    main_title="Teacher",
    alternative_titles=[],
    extra_keywords=[],
    keyword_language="English",
    work_arrangements=[],
    locations=[],
    experience_levels=[],
    employment_types=[],
    tips=[],
)


def stored(fingerprint: str = "a", guide: SearchGuideDraft | None = GUIDE) -> StoredSearchGuide:
    return StoredSearchGuide("row", fingerprint, guide, 1, "2026-12-30T00:00:00+00:00")


def test_asks_for_a_cv_first():
    assert decide_search_guide_state(False, True, "a", None) == "needs_cv"


def test_asks_for_a_target_role_next():
    assert decide_search_guide_state(True, False, "a", None) == "needs_profile"


def test_the_first_guide_is_missing_until_it_exists():
    assert decide_search_guide_state(True, True, "a", None) == "missing"


def test_an_unreadable_stored_guide_counts_as_missing():
    assert decide_search_guide_state(True, True, "a", stored(guide=None)) == "missing"


def test_a_guide_made_from_the_same_inputs_is_ready():
    assert decide_search_guide_state(True, True, "a", stored("a")) == "ready"


def test_a_guide_made_from_other_inputs_is_stale():
    assert decide_search_guide_state(True, True, "b", stored("a")) == "stale"
