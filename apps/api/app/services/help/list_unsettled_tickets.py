from appwrite.query import Query

from app.constants.help import MAX_TICKETS_LISTED
from app.core.config import settings
from app.schemas.ticket_row import TicketRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.types.ticket_record import TicketRecord


def list_unsettled_tickets(user_id: str) -> list[TicketRecord]:
    """The user's tickets that aren't closed and noticed yet: usually none, so this is cheap."""
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_help_tickets_table_id,
        queries=[
            Query.equal("userId", user_id),
            Query.equal("isSettled", False),
            Query.limit(MAX_TICKETS_LISTED),
        ],
        model_type=TicketRow,
    )
    return [
        TicketRecord(
            row.id,
            row.data.userId,
            row.data.reference,
            row.data.status,
            row.data.notifiedStatus,
            row.data.staffReply,
        )
        for row in result.rows
    ]
