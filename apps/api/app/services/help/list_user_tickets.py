from appwrite.query import Query

from app.constants.help import MAX_TICKETS_LISTED
from app.core.config import settings
from app.schemas.ticket_out import TicketOut
from app.schemas.ticket_row import TicketRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.appwrite.read_created_at import read_created_at
from app.services.help.get_effective_status import get_effective_status


def list_user_tickets(user_id: str) -> list[TicketOut]:
    """The user's latest tickets, newest first, with support's answers."""
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_help_tickets_table_id,
        queries=[
            Query.equal("userId", user_id),
            Query.order_desc("$createdAt"),
            Query.limit(MAX_TICKETS_LISTED),
        ],
        model_type=TicketRow,
    )
    return [
        TicketOut(
            reference=row.data.reference,
            help_type=row.data.helpType,
            category=row.data.category,
            urgency=row.data.urgency,
            subject=row.data.subject,
            message=row.data.message,
            status=get_effective_status(row.data.status, row.data.staffReply),
            reply=(row.data.staffReply or "").strip() or None,
            screenshot_name=row.data.attachmentName,
            created_at=read_created_at(row),
        )
        for row in result.rows
    ]
