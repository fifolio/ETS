from app.schemas.fit_level import FitLevel
from app.schemas.match_result import MatchResult
from app.schemas.verdict import Verdict

SAVED_BEFORE_V2 = (
    '{"verdict":"smash","score":84,"summary":"Strong fit.",'
    '"matching_skills":["React"],"missing_skills":[],"red_flags":[]}'
)


def test_a_result_saved_before_version_2_still_loads():
    result = MatchResult.model_validate_json(SAVED_BEFORE_V2)

    assert (result.schema_version, result.verdict, result.score) == (1, Verdict.SMASH, 84)
    assert result.strengths == [] and result.gaps == []
    assert result.fit.seniority == FitLevel.UNKNOWN


def test_a_full_result_survives_saving_and_loading():
    result = MatchResult.model_validate_json(SAVED_BEFORE_V2).model_copy(
        update={"schema_version": 2}
    )

    assert MatchResult.model_validate_json(result.model_dump_json()) == result
