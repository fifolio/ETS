from app.constants.match_result import SMASH_MIN_SCORE
from app.schemas.verdict import Verdict


def verdict_for_score(score: int) -> Verdict:
    return Verdict.SMASH if score >= SMASH_MIN_SCORE else Verdict.PASS