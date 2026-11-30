from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db


def count_tickets(queries: list[str]) -> int:
    from appwrite.query import Query

    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_help_tickets_table_id,
        queries=[*queries, Query.limit(1)],
    )
    return result.total
