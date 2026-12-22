from datetime import UTC, datetime

from app.constants.credits import CREDITS_PER_EVALUATION
from app.schemas.account_summary_out import AccountSummaryOut
from app.services.credits.read_user_credits import read_user_credits
from app.services.currencies.convert_from_usd import convert_from_usd
from app.services.currencies.user_currency import user_currency
from app.services.cv.get_cv import get_cv
from app.services.evaluations.count_evaluations_since import count_evaluations_since
from app.services.plans.plan_allowance import plan_allowance
from app.services.usage.get_usage_stats import get_usage_stats
from app.services.usage.start_of_local_day import start_of_local_day
from app.types.authenticated_user import AuthenticatedUser


def build_account_summary(
    user: AuthenticatedUser, tz_offset_minutes: int, now: datetime | None = None
) -> AccountSummaryOut:
    currency = user_currency(user.prefs)
    summary = AccountSummaryOut(
        email=user.email,
        verified=user.email_verified,
        plan=user.subscription,
        has_cv=get_cv(user.id) is not None,
        credits_allowance=plan_allowance(user.subscription),
        currency=currency.code,
        currency_symbol=currency.symbol,
    )
    if not user.email_verified:
        return summary

    credits = read_user_credits(user.id)
    usage = get_usage_stats(user.id)
    since = start_of_local_day(now or datetime.now(UTC), tz_offset_minutes)
    summary.credits_total = credits.total
    summary.renews_at = credits.renews_at
    summary.credits_used_today = count_evaluations_since(user.id, since) * CREDITS_PER_EVALUATION
    summary.evaluations_total = usage.evaluations
    summary.minutes_saved = usage.minutes
    summary.cash_saved = convert_from_usd(usage.cash, currency.rate_from_usd)
    return summary