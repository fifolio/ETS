from app.prompts.candidate_profile_prompt import PREFERENCES_HEADER, PREFERENCES_RULES
from app.types.candidate_profile import CandidateProfile


def format_candidate_profile(profile: CandidateProfile) -> str:
    """The preferences block for the prompt, or "" when no preference is set."""
    relocate = None
    if profile.willing_to_relocate is not None:
        relocate = "yes" if profile.willing_to_relocate else "no"
    rows = [
        ("Target role", profile.role),
        ("Industry", profile.industry),
        ("Seniority", profile.seniority),
        ("Years of experience", profile.years_of_experience),
        ("Currently located in", profile.current_location),
        ("Wants to work in", ", ".join(profile.desired_locations)),
        ("Work arrangements", ", ".join(profile.work_arrangements)),
        ("Employment types", ", ".join(profile.employment_types)),
        ("Willing to relocate", relocate),
    ]
    lines = [f"- {label}: {value}" for label, value in rows if value]
    if not lines:
        return ""
    return "\n".join([PREFERENCES_HEADER, *lines, PREFERENCES_RULES])
