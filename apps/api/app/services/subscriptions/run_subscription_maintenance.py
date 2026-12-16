from datetime import datetime

from app.core.config import settings
from app.schemas.maintenance_result import MaintenanceResult
from app.services.appwrite.delete_row_by_id import delete_row_by_id
from app.services.cleanup.apply_to_each import apply_to_each
from app.services.notifications.list_old_notification_ids import list_old_notification_ids
from app.services.payments.end_subscription import end_subscription
from app.services.subscriptions.list_due_students_renewals import list_due_students_renewals
from app.services.subscriptions.list_expired_paid_subscriptions import (
    list_expired_paid_subscriptions,
)
from app.services.subscriptions.list_renewal_reminders import list_renewal_reminders
from app.services.subscriptions.renew_students_credits import renew_students_credits
from app.services.subscriptions.send_renewal_reminder import send_renewal_reminder


def run_subscription_maintenance(now: datetime, dry_run: bool) -> MaintenanceResult:
    """Students's monthly reset, the expiry safety net, and the renewal reminders."""
    renewals = list_due_students_renewals(now)
    expired = list_expired_paid_subscriptions(now)
    reminders = list_renewal_reminders(now)
    old = list_old_notification_ids(now)

    renewed = ended = reminded = deleted = failed = 0
    if not dry_run:
        renewed, f1 = apply_to_each(renewals, lambda record: renew_students_credits(record, now))
        ended, f2 = apply_to_each(expired, lambda record: end_subscription(record, now))
        reminded, f3 = apply_to_each(reminders, lambda record: send_renewal_reminder(record, now))
        deleted, f4 = apply_to_each(
            old, lambda row_id: delete_row_by_id(settings.appwrite_notifications_table_id, row_id)
        )
        failed = f1 + f2 + f3 + f4
    return MaintenanceResult(
        students_renewals_due=len(renewals),
        expired_due=len(expired),
        reminders_due=len(reminders),
        students_renewed=renewed,
        ended=ended,
        reminded=reminded,
        failed=failed,
        old_notifications_due=len(old),
        old_notifications_deleted=deleted,
        dry_run=dry_run,
    )
