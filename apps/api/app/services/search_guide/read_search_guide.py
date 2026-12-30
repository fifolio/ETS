from appwrite.query import Query
from pydantic import ValidationError

from app.core.config import settings
from app.schemas.search_guide_draft import SearchGuideDraft
from app.schemas.search_guide_row import SearchGuideRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.types.stored_search_guide import StoredSearchGuide


def read_search_guide(user_id: str) -> StoredSearchGuide | None:
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_search_guides_table_id,
        queries=[Query.equal("userId", user_id), Query.limit(1)],
        model_type=SearchGuideRow,
    )
    if not result.rows:
        return None
    row = result.rows[0]
    try:
        guide: SearchGuideDraft | None = SearchGuideDraft.model_validate_json(row.data.guide)
    except ValidationError:
        guide = None  # an older shape: treated as missing, and replaced on the next save
    return StoredSearchGuide(
        row_id=row.id,
        fingerprint=row.data.fingerprint,
        guide=guide,
        generated_count=row.data.generatedCount,
        generated_at=row.data.generatedAt,
    )
