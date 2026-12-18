from langchain_core.exceptions import OutputParserException

from app.constants.match_result import (
    MAX_INSIGHTS,
    MAX_RED_FLAGS,
    MAX_SKILLS,
    RESULT_SCHEMA_VERSION,
)
from app.schemas.match_draft import MatchDraft
from app.schemas.match_result import MatchResult
from app.services.matching.verdict_for_score import verdict_for_score


def finalize_match(draft: MatchDraft | None) -> MatchResult:
    """Turn the model's draft into the result: derive the verdict, trim the lists."""
    if not isinstance(draft, MatchDraft):
        # Counts as bad model output, so the fallback model gets a turn.
        raise OutputParserException("The model did not return a usable answer")
    return MatchResult(
        schema_version=RESULT_SCHEMA_VERSION,
        verdict=verdict_for_score(draft.score),
        score=draft.score,
        summary=draft.summary.strip(),
        matching_skills=draft.matching_skills[:MAX_SKILLS],
        missing_skills=draft.missing_skills[:MAX_SKILLS],
        red_flags=draft.red_flags[:MAX_RED_FLAGS],
        fit=draft.fit,
        strengths=draft.strengths[:MAX_INSIGHTS],
        gaps=draft.gaps[:MAX_INSIGHTS],
    )