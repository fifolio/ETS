from pydantic import BaseModel


class SiteSnapshotRow(BaseModel):
    """The site's totals at the start of a day (UTC). One row per day, its id is the day."""

    day: str
    users: int = 0
    evaluations: int = 0
    minutes: float = 0.0
    cash: float = 0.0
