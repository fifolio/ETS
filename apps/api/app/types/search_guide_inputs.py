from dataclasses import dataclass


@dataclass(frozen=True)
class SearchGuideInputs:
    cv_text: str
    preferences_text: str
    fingerprint: str
    has_role: bool
