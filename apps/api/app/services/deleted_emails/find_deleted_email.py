from appwrite.query import Query

from app.core.config import settings
from app.schemas.deleted_email_row import DeletedEmailRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.appwrite.parse_optional_datetime import parse_optional_datetime
from app.types.deleted_email_record import DeletedEmailRecord


def find_deleted_email(email_hash: str) -> DeletedEmailRecord | None:
    """The record of a deleted account's email (the row ID is the hash), or None."""
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_deleted_emails_table_id,
        queries=[Query.equal("$id", email_hash), Query.limit(1)],
        model_type=DeletedEmailRow,
    )
    if not result.rows:
        return None
    row = result.rows[0].data
    next_credits_at = parse_optional_datetime(row.nextCreditsAt)
    if next_credits_at is None:
        return None
    return DeletedEmailRecord(email_hash, next_credits_at, row.deletionCount)
