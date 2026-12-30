from datetime import UTC, datetime

from appwrite.id import ID

from app.core.config import settings
from app.schemas.search_guide_draft import SearchGuideDraft
from app.services.appwrite.get_tables_db import get_tables_db


def save_search_guide(
    user_id: str,
    fingerprint: str,
    guide: SearchGuideDraft,
    generated_count: int,
    row_id: str | None = None,
) -> str:
    """Create the user's row, or replace it when row_id is given. Returns the saved time."""
    generated_at = datetime.now(UTC).isoformat()
    data = {
        "userId": user_id,
        "fingerprint": fingerprint,
        "guide": guide.model_dump_json(),
        "generatedCount": generated_count,
        "generatedAt": generated_at,
    }
    tables = get_tables_db()
    if row_id:
        tables.update_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_search_guides_table_id,
            row_id=row_id,
            data=data,
        )
    else:
        tables.create_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_search_guides_table_id,
            row_id=ID.unique(),
            data=data,
        )
    return generated_at
