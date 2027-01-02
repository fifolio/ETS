from app.core.config import settings
from app.schemas.site_counters_row import SiteCountersRow
from app.schemas.usage_row import UsageRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def scan_site_totals() -> SiteCountersRow:
    """Add up the whole usage table. Slow on purpose: only the rebuild script uses it."""
    users = evaluations = 0
    minutes = cash = 0.0
    for row in iter_table_rows(settings.appwrite_usage_table_id, UsageRow):
        users += 1
        evaluations += row.data.evaluationCount
        minutes += row.data.minutesTotal
        cash += row.data.cashTotal
    return SiteCountersRow(users=users, evaluations=evaluations, minutes=minutes, cash=cash)
