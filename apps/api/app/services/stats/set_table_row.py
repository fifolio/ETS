from typing import Any

from appwrite.exception import AppwriteException

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db


def set_table_row(table_id: str, row_id: str, data: dict[str, Any]) -> None:
    """Write absolute values: update the row, or create it when it doesn't exist yet."""
    tables = get_tables_db()
    ids = {"database_id": settings.appwrite_database_id, "table_id": table_id, "row_id": row_id}
    try:
        tables.update_row(**ids, data=data)
    except AppwriteException as exc:
        if exc.code != 404:
            raise
        tables.create_row(**ids, data=data)
