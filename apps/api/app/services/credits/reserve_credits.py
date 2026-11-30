import logging
from datetime import UTC, datetime

from app.constants.credits import CREDITS_PER_EVALUATION, MAX_SPEND_ATTEMPTS
from app.services.credits.apply_spend_steps import apply_spend_steps
from app.services.credits.plan_spend import plan_spend
from app.services.credits.read_credit_balance import get_credit_balance
from app.services.credits.write_ledger import write_ledger
from app.services.notifications.notify_credit_level import notify_credit_level

logger = logging.getLogger(__name__)


def reserve_credits(
    user_id: str, amount: int = CREDITS_PER_EVALUATION, reason: str = "Job evaluation"
) -> list[tuple[str, int]] | None:
    """Spend credits monthly allowance first, then welcome bonus, then purchased.

    Return what was taken, or None if not enough.
    Each column is decremented atomically with a minimum of 0, so simultaneous requests can
    never spend the same credit twice. If another request changed the balance in between,
    the balance is read again and we retry. Keep the result: it is what refund_credits needs.
    """
    for _ in range(MAX_SPEND_ATTEMPTS):
        balance = get_credit_balance(user_id)
        steps = plan_spend(balance, amount) if balance is not None else None
        if steps is None:
            return None
        if apply_spend_steps(user_id, steps):
            for kind, taken in steps:
                try:
                    write_ledger(user_id, -taken, kind, reason)
                except Exception:
                    logger.exception("Could not write the credit history")
            notify_credit_level(user_id, balance.total - amount, datetime.now(UTC))
            return steps
    return None
