from datetime import datetime

from app.services.account.set_user_plan import set_user_plan
from app.services.credits.apply_plan_credits import apply_plan_credits
from app.services.notifications.notify_user import notify_user
from app.services.notifications.send_notification import send_notification
from app.services.plans.find_plan import find_plan
from app.services.subscriptions.update_subscription_row import update_subscription_row
from app.types.subscription_record import SubscriptionRecord


def end_subscription(record: SubscriptionRecord, now: datetime) -> str:
    """A paid plan ended: back to Students. The welcome bonus and purchased credits are kept.

    The row is updated last: until then a retry finds the subscription again and repeats
    steps that are safe to repeat.
    """
    if record.plan == "students":
        return "ignored"
    key = f"end:{record.membership_id or record.user_id}"
    apply_plan_credits(
        record.user_id,
        "students",
        key,
    )  # The leftover expires, and Students receives 15 credits.
    set_user_plan(record.user_id, "students")
    update_subscription_row(
        record.user_id,
        {
            "plan": "students",
            "status": "active",
            "providerSubscriptionId": None,
            "cancelAtPeriodEnd": False,
            "currentPeriodEnd": None,
            "renewalReminderSentAt": None,
            "creditsRenewedAt": now.isoformat(),
        },
    )
    send_notification(record.user_id, "subscription_ended", {"plan": record.plan})
    plan = find_plan(record.plan)
    notify_user(
        record.user_id,
        "subscription_ended",
        {"plan": plan.name if plan else record.plan},
        f"end-notice:{record.membership_id or record.user_id}",
    )
    return "ended"
