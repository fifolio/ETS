from datetime import datetime, timedelta

from app.constants.subscriptions import STUDENTS_RENEWAL_DAYS
from app.types.subscription_record import SubscriptionRecord


def get_credits_renewal(record: SubscriptionRecord | None) -> datetime | None:
    """Return renewal time: Students every 30 days, paid plans at their period end."""
    if record is None:
        return None
    if record.plan == "students":
        if record.credits_renewed_at is None:
            return None
        return record.credits_renewed_at + timedelta(days=STUDENTS_RENEWAL_DAYS)
    return record.period_end
