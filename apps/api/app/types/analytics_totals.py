from dataclasses import dataclass


@dataclass(frozen=True)
class AnalyticsTotals:
    """Sums over the evaluations of a period. Cash is in USD, as it is stored."""

    evaluations: int = 0
    score_sum: float = 0.0
    ratio_sum: float = 0.0
    ratio_count: int = 0
    actioned: int = 0
    minutes: float = 0.0
    cash_usd: float = 0.0
    truncated: bool = False
