from app.schemas.match_result import MatchResult


def compute_match_ratio(result: MatchResult) -> float | None:
    """The share of the job's skills the user has: matching / (matching + missing).

    None when the job lists no skills, so it does not pull the average down.
    """
    matching = len(result.matching_skills)
    total = matching + len(result.missing_skills)
    return round(matching / total, 4) if total else None
