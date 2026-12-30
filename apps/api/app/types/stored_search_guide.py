from dataclasses import dataclass

from app.schemas.search_guide_draft import SearchGuideDraft


@dataclass
class StoredSearchGuide:
    row_id: str
    fingerprint: str
    guide: SearchGuideDraft | None  # None when the stored JSON no longer fits the schema
    generated_count: int
    generated_at: str
