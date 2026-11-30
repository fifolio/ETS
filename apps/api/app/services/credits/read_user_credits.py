from datetime import UTC, datetime

from app.constants.credits import CREDITS_PER_EVALUATION
from app.schemas.credits_out import CreditsOut
from app.services.credits.ensure_credit_account import ensure_credit_account
from app.services.credits.get_credits_renewal import get_credits_renewal
from app.services.credits.read_credit_balance import get_credit_balance
from app.services.subscriptions.find_subscription_row import find_subscription_row
from app.types.credit_balance import CreditBalance


def read_user_credits(user_id: str) -> CreditsOut:
    ensure_credit_account(user_id, datetime.now(UTC))
    balance = get_credit_balance(user_id) or CreditBalance(0, 0, 0)
    renewal = get_credits_renewal(find_subscription_row("$id", user_id))
    return CreditsOut(
        subscription=balance.subscription,
        promotional=balance.promotional,
        purchased=balance.purchased,
        total=balance.total,
        credits_per_evaluation=CREDITS_PER_EVALUATION,
        renews_at=renewal.isoformat() if renewal else None,
    )
