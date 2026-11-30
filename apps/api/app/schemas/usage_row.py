from pydantic import BaseModel


class UsageRow(BaseModel):
    """Shape of a row in the usage_stats table, used by the Appwrite SDK for typed access."""

    evaluationCount: int = 0
    wordsTotal: int = 0
    minutesTotal: float = 0.0
    cashTotal: float = 0.0
