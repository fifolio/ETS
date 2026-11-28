from app.services.profile.format_candidate_profile import format_candidate_profile
from app.types.candidate_profile import CandidateProfile


def test_an_empty_profile_gives_nothing():
    assert format_candidate_profile(CandidateProfile()) == ""


def test_lists_every_preference_that_is_set_with_the_header_and_the_rules():
    profile = CandidateProfile(
        role="Software Engineer",
        seniority="senior",
        current_location="Tunis",
        desired_locations=["Paris", "Remote"],
        work_arrangements=["remote"],
        employment_types=["full time"],
    )

    text = format_candidate_profile(profile)

    assert text.startswith("=== CANDIDATE PREFERENCES")
    assert "- Target role: Software Engineer" in text
    assert "- Wants to work in: Paris, Remote" in text
    assert "- Employment types: full time" in text
    assert "describe FIT, not skill" in text


def test_preferences_that_are_not_set_are_left_out():
    text = format_candidate_profile(CandidateProfile(role="Designer"))

    assert "Seniority" not in text and "Currently located in" not in text


def test_willingness_to_relocate_is_yes_or_no():
    assert "- Willing to relocate: yes" in format_candidate_profile(
        CandidateProfile(willing_to_relocate=True)
    )
    assert "- Willing to relocate: no" in format_candidate_profile(
        CandidateProfile(willing_to_relocate=False)
    )


def test_a_profile_with_only_not_set_values_gives_nothing():
    assert (
        format_candidate_profile(CandidateProfile(desired_locations=[], willing_to_relocate=None))
        == ""
    )
