from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.services.stats.build_site_change import build_site_change


def snap(day, users, evaluations, minutes, cash):
    return SiteSnapshotRow(day=day, users=users, evaluations=evaluations, minutes=minutes, cash=cash)


def test_growth_during_yesterday():
    today = snap("2027-01-01", 110, 550, 660.0, 33.0)
    yesterday = snap("2026-12-31", 100, 500, 600.0, 30.0)
    change = build_site_change(today, yesterday, "2026-12-31")
    assert change.day == "2026-12-31"
    assert (change.users.amount, change.users.percent) == (10, 10.0)
    assert (change.evaluations.amount, change.evaluations.percent) == (50, 10.0)
    assert (change.hours_saved.amount, change.hours_saved.percent) == (1.0, 10.0)
    assert (change.cash_saved_usd.amount, change.cash_saved_usd.percent) == (3.0, 10.0)


def test_nothing_without_both_days():
    only_today = snap("2027-01-01", 1, 1, 1.0, 1.0)
    assert build_site_change(only_today, None, "2026-12-31") is None
    assert build_site_change(None, only_today, "2026-12-31") is None
