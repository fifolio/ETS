from typing import Any

from appwrite.exception import AppwriteException

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db


def _apply(tables: Any, ids: dict[str, str], column: str, value: float) -> None:
    if value > 0:
        tables.increment_row_column(**ids, column=column, value=value)
    else:
        tables.decrement_row_column(**ids, column=column, value=-value)


def add_to_counter(
    table_id: str, row_id: str, column: str, value: float, defaults: dict[str, Any]
) -> None:
    """Add `value` to a column atomically, or subtract it when negative.

    A missing row is created from `defaults` first. Nothing is subtracted from a missing row.
    """
    if not value:
        return
    tables = get_tables_db()
    ids = {"database_id": settings.appwrite_database_id, "table_id": table_id, "row_id": row_id}
    try:
        _apply(tables, ids, column, value)
    except AppwriteException as exc:
        if exc.code != 404:
            raise
        if value < 0:
            return
        try:
            tables.create_row(**ids, data=defaults)
        except AppwriteException as create_exc:
            if create_exc.code != 409:  # another request created it first
                raise
        _apply(tables, ids, column, value)
