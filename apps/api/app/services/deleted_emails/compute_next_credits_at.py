from datetime import datetime, timedelta

from app.constants.subscriptions import EXPLORE_RENEWAL_DAYS
from app.types.subscription_record import SubscriptionRecord


def compute_next_credits_at(record: SubscriptionRecord, now: datetime) -> datetime:
    """When this account's credits would next have come: deleting can't bring them sooner."""
    renewed = record.credits_renewed_at or now
    next_at = renewed + timedelta(days=EXPLORE_RENEWAL_DAYS)
    if record.plan != "explore" and record.period_end and record.period_end > next_at:
        next_at = record.period_end  # a cancelled paid plan runs until its period ends
    return next_at
