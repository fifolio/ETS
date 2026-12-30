from pydantic import BaseModel


class SearchGuideRow(BaseModel):
    """Shape of a row in the search_guides table (only what we read back)."""

    userId: str
    fingerprint: str
    guide: str
    generatedCount: int
    generatedAt: str
