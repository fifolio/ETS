from datetime import datetime

from app.services.notifications.format_notification_date import format_notification_date
from app.services.notifications.notify_user import notify_user
from app.services.notifications.send_notification import send_notification
from app.services.plans.find_plan import find_plan
from app.services.subscriptions.update_subscription_row import update_subscription_row
from app.types.subscription_record import SubscriptionRecord


def send_renewal_reminder(record: SubscriptionRecord, now: datetime) -> None:
    kind = "subscription_ending" if record.cancel_at_period_end else "subscription_renewing"
    ends = record.period_end.isoformat() if record.period_end else None
    send_notification(record.user_id, kind, {"plan": record.plan, "period_end": ends})
    if record.period_end:
        plan = find_plan(record.plan)
        notify_user(
            record.user_id,
            kind,
            {
                "plan": plan.name if plan else record.plan,
                "date": format_notification_date(record.period_end),
            },
            f"reminder:{record.user_id}:{record.period_end.date().isoformat()}",
        )
    update_subscription_row(record.user_id, {"renewalReminderSentAt": now.isoformat()})
