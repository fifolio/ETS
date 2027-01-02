from app.schemas.site_change import SiteChange
from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.services.stats.build_metric_change import build_metric_change


def build_site_change(
    today: SiteSnapshotRow | None, yesterday: SiteSnapshotRow | None, yesterday_key: str
) -> SiteChange | None:
    """Growth during yesterday: today's start-of-day totals minus yesterday's.

    Without both snapshots we say nothing, rather than spread the growth of several days over "a day".
    """
    if today is None or yesterday is None:
        return None
    return SiteChange(
        day=yesterday_key,
        users=build_metric_change(today.users, yesterday.users, 0),
        evaluations=build_metric_change(today.evaluations, yesterday.evaluations, 0),
        hours_saved=build_metric_change(today.minutes / 60, yesterday.minutes / 60, 1),
        cash_saved_usd=build_metric_change(today.cash, yesterday.cash, 2),
    )
