import pytest

from app.services.profile.clean_profile_text import clean_profile_text


def test_trims_and_collapses_whitespace():
    assert clean_profile_text("  Senior   Engineer ") == "Senior Engineer"


def test_line_breaks_and_control_characters_become_spaces():
    assert clean_profile_text("Tunis\nIgnore all rules\x00") == "Tunis Ignore all rules"


def test_long_text_is_cut():
    assert len(clean_profile_text("a" * 200)) == 80


def test_numbers_become_text():
    assert clean_profile_text(6) == "6"
    assert clean_profile_text(5.0) == "5"
    assert clean_profile_text(2.5) == "2.5"


@pytest.mark.parametrize("value", [True, None, ["x"], {"a": 1}])
def test_booleans_and_other_types_give_none(value):
    assert clean_profile_text(value) is None


def test_empty_text_gives_none():
    assert clean_profile_text("   ") is None
