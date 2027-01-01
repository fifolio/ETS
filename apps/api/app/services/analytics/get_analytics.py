from datetime import datetime

from app.schemas.analytics_out import AnalyticsOut
from app.services.analytics.read_period_totals import read_period_totals
from app.services.analytics.to_analytics_out import to_analytics_out
from app.services.currencies.convert_from_usd import convert_from_usd
from app.services.currencies.user_currency import user_currency
from app.types.authenticated_user import AuthenticatedUser
from app.types.evaluation_filters import PeriodFilter


def get_analytics(user: AuthenticatedUser, period: PeriodFilter, now: datetime) -> AnalyticsOut:
    totals = read_period_totals(user.id, period, now)
    currency = user_currency(user.prefs)
    cash = convert_from_usd(totals.cash_usd, currency.rate_from_usd)
    return to_analytics_out(totals, period, cash, currency.code, currency.symbol)
