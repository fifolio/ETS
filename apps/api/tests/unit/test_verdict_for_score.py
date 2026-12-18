import pytest

from app.schemas.verdict import Verdict
from app.services.matching.verdict_for_score import verdict_for_score


@pytest.mark.parametrize(
    ("score", "expected"),
    [(0, Verdict.PASS), (59, Verdict.PASS), (75, Verdict.SMASH), (100, Verdict.SMASH)],
)
def test_the_verdict_follows_the_score(score, expected):
    assert verdict_for_score(score) == expected