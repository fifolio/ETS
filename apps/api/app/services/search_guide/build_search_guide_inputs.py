from app.constants.search_guide import MAX_CV_CHARS
from app.services.profile.build_candidate_profile import build_candidate_profile
from app.services.profile.format_candidate_profile import format_candidate_profile
from app.services.search_guide.fingerprint_search_guide import fingerprint_search_guide
from app.types.authenticated_user import AuthenticatedUser
from app.types.search_guide_inputs import SearchGuideInputs
from app.types.stored_cv import StoredCV


def build_search_guide_inputs(user: AuthenticatedUser, cv: StoredCV | None) -> SearchGuideInputs:
    profile = build_candidate_profile(user.prefs)
    cv_text = (cv.text if cv else "")[:MAX_CV_CHARS]
    preferences_text = format_candidate_profile(profile)
    return SearchGuideInputs(
        cv_text=cv_text,
        preferences_text=preferences_text,
        fingerprint=fingerprint_search_guide(cv_text, preferences_text),
        has_role=bool(profile.role),
    )
