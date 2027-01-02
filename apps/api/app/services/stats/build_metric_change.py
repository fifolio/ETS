from app.schemas.metric_change import MetricChange


def build_metric_change(now: float, before: float, decimals: int = 1) -> MetricChange:
    """How much a total grew, and the percent of what it was. No percent from a zero start."""
    amount = now - before
    percent = round(amount / before * 100, 1) if before > 0 else None
    return MetricChange(amount=round(amount, decimals), percent=percent)
