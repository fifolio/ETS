from collections.abc import Mapping
from typing import Any

from app.services.profile.clean_profile_list import clean_profile_list
from app.services.profile.clean_profile_text import clean_profile_text
from app.services.profile.read_bool_pref import read_bool_pref
from app.types.candidate_profile import CandidateProfile


def build_candidate_profile(prefs: Mapping[str, Any] | None) -> CandidateProfile:
    """Pick the preferences that help judge fit from the user's stored preferences."""
    data = prefs if isinstance(prefs, Mapping) else {}
    seniority = clean_profile_text(data.get("seniority"))
    return CandidateProfile(
        role=clean_profile_text(data.get("role")),
        industry=clean_profile_text(data.get("industry")),
        seniority=seniority.replace("_", " ") if seniority else None,
        years_of_experience=clean_profile_text(data.get("yearsOfExperience")),
        current_location=clean_profile_text(data.get("currentLocation")),
        desired_locations=clean_profile_list(data.get("desiredLocations")),
        work_arrangements=[
            item.replace("_", " ") for item in clean_profile_list(data.get("workArrangements"))
        ],
        employment_types=[
            item.replace("_", " ") for item in clean_profile_list(data.get("employmentTypes"))
        ],
        willing_to_relocate=read_bool_pref(data.get("willingToRelocate")),
    )
