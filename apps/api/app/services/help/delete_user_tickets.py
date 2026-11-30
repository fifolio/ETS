from appwrite.query import Query

from app.core.config import settings
from app.schemas.ticket_row import TicketRow
from app.services.appwrite.delete_row_by_id import delete_row_by_id
from app.services.appwrite.iter_table_rows import iter_table_rows
from app.services.cleanup.apply_to_each import apply_to_each
from app.services.help.delete_ticket_screenshot import delete_ticket_screenshot


def delete_user_tickets(user_id: str) -> None:
    """Delete the user's tickets and screenshots.

    Raises when one fails, so the deletion can be retried.
    """
    rows = list(
        iter_table_rows(
            settings.appwrite_help_tickets_table_id, TicketRow, [Query.equal("userId", user_id)]
        )
    )

    def remove(row) -> None:
        if row.data.attachmentFileId:
            delete_ticket_screenshot(row.data.attachmentFileId)
        delete_row_by_id(settings.appwrite_help_tickets_table_id, row.id)

    _done, failed = apply_to_each(rows, remove)
    if failed:
        raise RuntimeError(f"Could not delete {failed} help ticket(s)")
