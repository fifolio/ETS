from typing import Any

from appwrite.exception import AppwriteException
from appwrite.id import ID

from app.core.config import settings
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.help.generate_ticket_reference import generate_ticket_reference

MAX_ATTEMPTS = 3


def create_ticket_row(reference: str, data: dict[str, Any]) -> str:
    """Create the ticket and return its final reference (a new one if the first was taken)."""
    for attempt in range(MAX_ATTEMPTS):
        try:
            get_tables_db().create_row(
                database_id=settings.appwrite_database_id,
                table_id=settings.appwrite_help_tickets_table_id,
                row_id=ID.unique(),
                data={**data, "reference": reference},
            )
            return reference
        except AppwriteException as exc:
            if exc.code != 409 or attempt == MAX_ATTEMPTS - 1:  # 409: the unique reference index
                raise
            reference = generate_ticket_reference()
    raise RuntimeError("unreachable")
