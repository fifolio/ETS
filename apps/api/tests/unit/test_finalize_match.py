import pytest
from langchain_core.exceptions import OutputParserException

from app.constants.match_result import MAX_INSIGHTS, RESULT_SCHEMA_VERSION
from app.schemas.insight import Insight
from app.schemas.match_draft import MatchDraft
from app.schemas.verdict import Verdict
from app.services.matching.finalize_match import finalize_match


def test_the_verdict_comes_from_the_score():
    assert finalize_match(MatchDraft(score=59, summary="Close.")).verdict == Verdict.PASS
    assert finalize_match(MatchDraft(score=75, summary="Good.")).verdict == Verdict.SMASH


def test_the_result_carries_the_current_schema_version():
    assert (
        finalize_match(MatchDraft(score=70, summary="Good.")).schema_version
        == RESULT_SCHEMA_VERSION
    )


def test_long_lists_are_trimmed():
    many = [Insight(title=f"t{i}", detail="d") for i in range(10)]

    result = finalize_match(MatchDraft(score=70, summary="Good.", strengths=many, gaps=many))

    assert len(result.strengths) == MAX_INSIGHTS
    assert len(result.gaps) == MAX_INSIGHTS


def test_a_missing_answer_counts_as_bad_model_output():
    with pytest.raises(OutputParserException):
        finalize_match(None)
