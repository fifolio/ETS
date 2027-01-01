from app.schemas.match_result import MatchResult
from app.services.evaluations.compute_match_ratio import compute_match_ratio


def test_the_share_of_skills_the_user_has():
    result = MatchResult(matching_skills=["python", "sql", "git"], missing_skills=["rust"])
    assert compute_match_ratio(result) == 0.75


def test_all_missing_is_zero():
    assert compute_match_ratio(MatchResult(missing_skills=["a", "b"])) == 0.0


def test_no_skills_listed_is_none_so_the_average_ignores_it():
    assert compute_match_ratio(MatchResult()) is None
