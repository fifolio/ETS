import logging
from typing import Any

from appwrite.exception import AppwriteException
from appwrite.id import ID
from appwrite.query import Query

from app.core.config import settings
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.help.generate_ticket_reference import generate_ticket_reference

MAX_ATTEMPTS = 3
logger = logging.getLogger(__name__)


def _reference_exists(reference: str) -> bool:
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_help_tickets_table_id,
        queries=[Query.equal("reference", reference), Query.limit(1)],
    )
    return result.total > 0


def create_ticket_row(reference: str, data: dict[str, Any]) -> str:
    """Create the ticket and return its final reference (a new one if the first was taken)."""
    for attempt in range(MAX_ATTEMPTS):
        try:
            tables = get_tables_db()
            tables.create_row(
                database_id=settings.appwrite_database_id,
                table_id=settings.appwrite_help_tickets_table_id,
                row_id=ID.unique(),
                data={**data, "reference": reference},
            )
            return reference
        except AppwriteException as exc:
            if exc.code != 409:
                raise

            logger.error(
                "Appwrite unique constraint rejected ticket reference %s: %s",
                reference,
                exc.message,
            )

            try:
                reference_taken = _reference_exists(reference)
            except AppwriteException:
                reference_taken = False

            if not reference_taken:
                raise HelpTicketRefusedError(
                    "We couldn't create that ticket because Appwrite rejected a unique value. "
                    "Support for repeated tickets is not configured correctly.",
                    409,
                ) from exc

            if attempt == MAX_ATTEMPTS - 1:
                raise HelpTicketRefusedError(
                    "We couldn't generate a unique ticket reference. Please try again.",
                    409,
                ) from exc

            reference = generate_ticket_reference()
    raise RuntimeError("unreachable")
