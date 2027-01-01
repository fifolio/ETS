from pydantic import BaseModel


class EvaluationHistoryRow(BaseModel):
    """The saved evaluation, as the history reads it. Older rows may lack the newer columns."""

    jobUrl: str | None = None
    jobTitle: str | None = None
    verdict: str = ""
    score: int | float = 0
    resultJson: str | None = None
    minutesSaved: float = 0.0
    host: str | None = None
    matchRatio: float | None = None
    action: str | None = None
    userId: str = ""
