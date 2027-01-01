from typing import Any

from appwrite.exception import AppwriteException

from app.core.config import settings
from app.schemas.evaluation_history_row import EvaluationHistoryRow
from app.services.appwrite.get_tables_db import get_tables_db


def find_evaluation_row(user_id: str, evaluation_id: str) -> Any | None:
    """The user's evaluation row, or None when it doesn't exist or belongs to someone else."""
    try:
        row = get_tables_db().get_row(
            database_id=settings.appwrite_database_id,
            table_id=settings.appwrite_evaluations_table_id,
            row_id=evaluation_id,
            model_type=EvaluationHistoryRow,
        )
    except AppwriteException as exc:
        if exc.code == 404:
            return None
        raise
    return row if row.data.userId == user_id else None
