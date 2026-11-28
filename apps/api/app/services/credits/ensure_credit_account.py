from datetime import datetime, timedelta

from app.constants.credits import WELCOME_CREDITS
from app.constants.plans import PLANS
from app.constants.subscriptions import EXPLORE_RENEWAL_DAYS
from app.services.credits.add_credits import add_credits
from app.services.credits.find_returning_user import find_returning_user
from app.services.subscriptions.create_subscription_row import create_subscription_row
from app.services.subscriptions.has_subscription import has_subscription


def ensure_credit_account(user_id: str, now: datetime) -> None:
    """First visit: the welcome bonus and Explore credits (each once, by key), then the row.

    An email that deleted an account before never gets a second welcome bonus, and its
    monthly credits only start at the date they would next have come. The grants come first,
    so a failure leaves no row and the next call tries again.
    """
    if has_subscription(user_id):
        return
    explore = PLANS[0]  # the lowest plan
    returning = find_returning_user(user_id)

    if returning is None:
        add_credits(user_id, "promotional", WELCOME_CREDITS, "Welcome bonus", f"welcome:{user_id}")
    if returning is None or returning.next_credits_at <= now:
        add_credits(
            user_id,
            "subscription",
            explore.subscription_credits,
            "Explore credits",
            f"explore-init:{user_id}",
        )
        create_subscription_row(user_id, explore.id, now)
        return

    # Blocked until the next period: the monthly maintenance gives the credits on that date.
    renewed_at = returning.next_credits_at - timedelta(days=EXPLORE_RENEWAL_DAYS)
    create_subscription_row(user_id, explore.id, now, renewed_at)
