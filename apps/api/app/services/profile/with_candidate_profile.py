from collections.abc import Mapping
from typing import Any

from app.prompts.candidate_profile_prompt import CV_HEADER
from app.services.profile.build_candidate_profile import build_candidate_profile
from app.services.profile.format_candidate_profile import format_candidate_profile


def with_candidate_profile(cv_text: str, prefs: Mapping[str, Any] | None) -> str:
    """The CV text for the model, with the candidate's preferences in front when there are any."""
    block = format_candidate_profile(build_candidate_profile(prefs))
    if not block:
        return cv_text
    return f"{block}\n\n{CV_HEADER}\n{cv_text}"
