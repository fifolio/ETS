from collections.abc import Iterable
from typing import Any

from app.types.analytics_totals import AnalyticsTotals


def summarize_evaluations(rows: Iterable[Any], truncated: bool = False) -> AnalyticsTotals:
    """Add up the rows. A job with no skills listed (no match ratio) is left out of that average."""
    evaluations = actioned = ratio_count = 0
    score_sum = ratio_sum = minutes = cash = 0.0
    for row in rows:
        data = row.data
        evaluations += 1
        score_sum += data.score
        minutes += data.minutesSaved
        cash += data.cashEquivalent
        if data.action:
            actioned += 1
        if data.matchRatio is not None:
            ratio_sum += data.matchRatio
            ratio_count += 1
    return AnalyticsTotals(
        evaluations=evaluations,
        score_sum=score_sum,
        ratio_sum=ratio_sum,
        ratio_count=ratio_count,
        actioned=actioned,
        minutes=minutes,
        cash_usd=cash,
        truncated=truncated,
    )
