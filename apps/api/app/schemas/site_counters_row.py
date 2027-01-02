from pydantic import BaseModel


class SiteCountersRow(BaseModel):
    """Running totals over everyone. Users are seekers who evaluated at least once."""

    users: int = 0
    evaluations: int = 0
    minutes: float = 0.0
    cash: float = 0.0
