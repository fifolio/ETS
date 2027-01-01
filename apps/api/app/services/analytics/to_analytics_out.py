from app.schemas.analytics_out import AnalyticsOut
from app.types.analytics_totals import AnalyticsTotals


def _percent(part: float, whole: float) -> float | None:
    return round(part / whole * 100, 1) if whole else None


def to_analytics_out(
    totals: AnalyticsTotals,
    period: str,
    cash_saved: float,
    currency: str,
    currency_symbol: str,
) -> AnalyticsOut:
    """The five KPIs. `cash_saved` is already in the user's currency."""
    return AnalyticsOut(
        period=period,
        jobs_analyzed=totals.evaluations,
        skill_match_percent=_percent(totals.ratio_sum, totals.ratio_count),
        actioned_rate_percent=_percent(totals.actioned, totals.evaluations),
        minutes_saved=round(totals.minutes, 1),
        cash_saved=round(cash_saved, 2),
        currency=currency,
        currency_symbol=currency_symbol,
        average_score=round(totals.score_sum / totals.evaluations, 1) if totals.evaluations else None,
        truncated=totals.truncated,
    )
