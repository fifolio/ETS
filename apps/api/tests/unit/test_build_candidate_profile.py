from app.services.profile.build_candidate_profile import build_candidate_profile

PREFS = {
    "industryId": "tech",
    "industry": "Technology",
    "jobId": "swe",
    "role": "Software Engineer",
    "hourlyRateUsd": 40,
    "seniority": "senior",
    "yearsOfExperience": 6,
    "currentLocation": "Tunis, Tunisia",
    "desiredLocations": ["Paris", "Remote"],
    "workArrangements": ["remote", "hybrid"],
    "employmentTypes": ["full_time"],
    "willingToRelocate": True,
    "theme": "dark",
    "currency": "TND",
}


def test_picks_the_profile_fields_that_help_judge_fit():
    profile = build_candidate_profile(PREFS)

    assert (profile.role, profile.industry, profile.seniority) == (
        "Software Engineer",
        "Technology",
        "senior",
    )
    assert (profile.years_of_experience, profile.current_location) == ("6", "Tunis, Tunisia")
    assert profile.desired_locations == ["Paris", "Remote"]
    assert profile.work_arrangements == ["remote", "hybrid"]
    assert (profile.employment_types, profile.willing_to_relocate) == (["full time"], True)


def test_money_internal_ids_and_account_settings_are_left_out():
    text = repr(build_candidate_profile(PREFS))

    assert "40" not in text and "tech" not in text.replace("Technology", "") and "dark" not in text


def test_no_preferences_gives_an_empty_profile():
    assert build_candidate_profile(None) == build_candidate_profile({})
    assert build_candidate_profile({}).role is None


def test_unexpected_types_are_ignored():
    profile = build_candidate_profile(
        {"role": ["x"], "desiredLocations": 5, "willingToRelocate": "maybe"}
    )

    assert (profile.role, profile.desired_locations, profile.willing_to_relocate) == (
        None,
        [],
        None,
    )
