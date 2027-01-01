from pydantic import BaseModel


class EvaluationAnalyticsRow(BaseModel):
    """The few columns the analytics read. Older rows may lack the newer ones."""

    score: float = 0.0
    matchRatio: float | None = None
    action: str | None = None
    minutesSaved: float = 0.0
    cashEquivalent: float = 0.0
