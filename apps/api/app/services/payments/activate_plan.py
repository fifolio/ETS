import logging
from datetime import datetime, timedelta

from app.services.account.set_user_plan import set_user_plan
from app.services.credits.apply_plan_credits import apply_plan_credits
from app.services.job_boards.list_active_job_boards import list_active_job_boards
from app.services.job_boards.select_boards_for_plan import select_boards_for_plan
from app.services.notifications.notify_user import notify_user
from app.services.payments.cancel_replaced_membership import cancel_replaced_membership
from app.services.plans.find_plan import find_plan
from app.services.subscriptions.find_subscription_row import find_subscription_row
from app.services.subscriptions.update_subscription_row import update_subscription_row
from app.types.payment_notice import PaymentNotice

# A new plan remains provisional until the provider confirms the first payment.
PROVISIONAL_PERIOD_DAYS = 30
logger = logging.getLogger(__name__)


def activate_plan(notice: PaymentNotice, plan_id: str, now: datetime) -> None:
    """Move the user to the plan they paid for (first payment, renewal, or upgrade).

    Safe to repeat for the same payment.
    """
    current = find_subscription_row("$id", notice.user_id)
    period_start = notice.paid_at or now
    update_subscription_row(
        notice.user_id,
        {
            "plan": plan_id,
            "status": "active",
            "provider": notice.provider,
            "providerSubscriptionId": notice.membership_id,
            "providerCustomerId": notice.customer_id,
            "cancelAtPeriodEnd": False,
            "currentPeriodEnd": (
                period_start + timedelta(days=PROVISIONAL_PERIOD_DAYS)
            ).isoformat(),
            "creditsRenewedAt": now.isoformat(),
            "renewalReminderSentAt": None,
        },
    )
    set_user_plan(notice.user_id, plan_id)
    apply_plan_credits(notice.user_id, plan_id, notice.payment_id)
    if (
        current is not None
        and current.membership_id
        and notice.membership_id
        and current.membership_id != notice.membership_id
    ):
        cancel_replaced_membership(current.membership_id)  # an upgrade: don't bill both
    plan = find_plan(plan_id)
    if plan is not None:
        renewed = current is not None and current.plan == plan_id
        notify_user(
            notice.user_id,
            "plan_renewed" if renewed else "plan_activated",
            {"plan": plan.name, "credits": plan.subscription_credits},
            f"payment:{notice.payment_id}",
        )
        previous_plan = current.plan if current is not None else "students"
        try:
            boards = list_active_job_boards()
            previous_ids = {board.id for board in select_boards_for_plan(boards, previous_plan)}
            newly_enabled = [
                board.name
                for board in select_boards_for_plan(boards, plan_id)
                if board.id not in previous_ids
            ]
        except Exception:
            logger.exception(
                "Could not determine newly enabled job boards for user %s", notice.user_id
            )
            newly_enabled = []
        if newly_enabled:
            notify_user(
                notice.user_id,
                "job_boards_enabled",
                {"plan": plan.name, "boards": ", ".join(newly_enabled)},
                f"job-boards-enabled:{notice.payment_id}",
            )
