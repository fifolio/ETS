from datetime import datetime

from appwrite.query import Query

from app.core.config import settings
from app.schemas.evaluation_row import EvaluationRow
from app.services.appwrite.get_tables_db import get_tables_db


def count_evaluations_since(user_id: str, since: datetime) -> int:
    """How many evaluations the user has saved since `since`."""
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_evaluations_table_id,
        queries=[
            Query.equal("userId", user_id),
            Query.greater_than_equal("$createdAt", since.isoformat()),
            Query.limit(1),
        ],
        model_type=EvaluationRow,
    )
    return result.total
