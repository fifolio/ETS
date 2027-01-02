from pydantic import BaseModel


class SiteBreakdownRow(BaseModel):
    """How many evaluations one job board (later: one industry) has."""

    kind: str = ""
    name: str = ""
    count: int = 0
