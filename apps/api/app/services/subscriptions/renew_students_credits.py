from datetime import datetime

from app.constants.plans import PLANS
from app.services.credits.apply_plan_credits import apply_plan_credits
from app.services.notifications.notify_user import notify_user
from app.services.subscriptions.update_subscription_row import update_subscription_row
from app.types.subscription_record import SubscriptionRecord


def renew_students_credits(record: SubscriptionRecord, now: datetime) -> None:
    """Reset Students's 15 credits once for the current day key."""
    apply_plan_credits(record.user_id, "students", f"students:{now.date().isoformat()}")
    update_subscription_row(record.user_id, {"creditsRenewedAt": now.isoformat()})
    notify_user(
        record.user_id,
        "credits_renewed",
        {"credits": PLANS[0].subscription_credits},
        f"credits-renewed:{record.user_id}:{now.date().isoformat()}",
    )
