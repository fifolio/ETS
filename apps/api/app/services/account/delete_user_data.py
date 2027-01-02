from app.core.config import settings
from app.services.appwrite.delete_row_by_id import delete_row_by_id
from app.services.appwrite.delete_rows_by_user import delete_rows_by_user
from app.services.cv.delete_cv import delete_cv
from app.services.help.delete_user_tickets import delete_user_tickets
from app.services.stats.read_user_share import read_user_share
from app.services.stats.remove_user_from_site import remove_boards_from_site, remove_usage_from_site
from app.services.usage.delete_usage_row import delete_usage_row


def delete_user_data(user_id: str) -> None:
    """Delete what the user left behind: CV, usage, credits, subscription, evaluations, and more.

    Testimonials and payment records are kept on purpose.

    The user's share comes out of the public counters only after its rows are really deleted,
    so a retry after a failure can't subtract it twice. Counter updates never raise.
    """
    share = read_user_share(user_id)
    delete_cv(user_id)
    delete_usage_row(user_id)
    remove_usage_from_site(share.usage)
    delete_row_by_id(settings.appwrite_credit_balances_table_id, user_id)
    delete_row_by_id(settings.appwrite_subscriptions_table_id, user_id)
    delete_rows_by_user(settings.appwrite_credit_ledger_table_id, user_id)
    delete_rows_by_user(settings.appwrite_evaluations_table_id, user_id)
    remove_boards_from_site(share.boards)
    delete_rows_by_user(settings.appwrite_extensions_table_id, user_id)
    delete_rows_by_user(settings.appwrite_suggestions_table_id, user_id)
    delete_rows_by_user(settings.appwrite_notifications_table_id, user_id)
    delete_user_tickets(user_id)
