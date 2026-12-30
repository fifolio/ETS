import pytest

from app.schemas.search_guide_draft import SearchGuideDraft
from app.services.search_guide.tidy_search_guide import tidy_search_guide


def make_draft(**changes) -> SearchGuideDraft:
    values = {
        "main_title": "English Teacher",
        "alternative_titles": ["ESL Teacher", "english teacher", "  Language   Instructor "],
        "extra_keywords": ["TEFL", "tefl", "Curriculum design", ""],
        "keyword_language": " English ",
        "work_arrangements": ["remote", "remote", "hybrid"],
        "locations": ["Tunis", "Sousse"],
        "experience_levels": ["mid", "senior", "mid"],
        "employment_types": ["full_time", "full_time"],
        "tips": ["Search in French too.", "Save the search."],
    }
    values.update(changes)
    return SearchGuideDraft(**values)


def test_drops_repeats_empty_entries_and_extra_spaces():
    tidy = tidy_search_guide(make_draft())
    assert tidy.alternative_titles == ["ESL Teacher", "Language Instructor"]
    assert tidy.extra_keywords == ["TEFL", "Curriculum design"]
    assert tidy.keyword_language == "English"
    assert tidy.work_arrangements == ["remote", "hybrid"]
    assert tidy.experience_levels == ["mid", "senior"]
    assert tidy.employment_types == ["full_time"]


def test_keeps_only_the_first_five_alternative_titles():
    titles = [f"Title {number}" for number in range(9)]
    assert len(tidy_search_guide(make_draft(alternative_titles=titles)).alternative_titles) == 5


def test_keeps_only_the_first_eight_keywords_five_locations_and_four_tips():
    draft = make_draft(
        extra_keywords=[f"skill {n}" for n in range(12)],
        locations=[f"place {n}" for n in range(9)],
        tips=[f"tip {n}" for n in range(8)],
    )
    tidy = tidy_search_guide(draft)
    assert (len(tidy.extra_keywords), len(tidy.locations), len(tidy.tips)) == (8, 5, 4)


def test_refuses_a_guide_without_a_main_title():
    with pytest.raises(ValueError):
        tidy_search_guide(make_draft(main_title="   "))
