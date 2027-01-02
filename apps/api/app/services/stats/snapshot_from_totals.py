from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.schemas.site_totals import SiteTotals


def snapshot_from_totals(day: str, totals: SiteTotals) -> SiteSnapshotRow:
    return SiteSnapshotRow(
        day=day,
        users=totals.total_users,
        evaluations=totals.total_evaluations,
        minutes=totals.total_minutes_saved,
        cash=totals.total_cash_saved_usd,
    )
