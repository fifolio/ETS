from datetime import UTC, datetime

from app.schemas.site_snapshot_row import SiteSnapshotRow
from app.schemas.site_totals import SiteTotals
from app.services.stats import get_site_stats as module

NOW = datetime(2027, 1, 1, 9, 0, tzinfo=UTC)
TOTALS = SiteTotals(
    total_users=110, total_evaluations=550, total_minutes_saved=660.0,
    total_hours_saved=11.0, total_cash_saved_usd=33.0,
)
YESTERDAY = SiteSnapshotRow(day="2026-12-31", users=100, evaluations=500, minutes=600.0, cash=30.0)


def setup(monkeypatch, snapshots):
    module._cache.update(value=None, day="", expires_at=0.0)
    saved, reads = [], []
    monkeypatch.setattr(module, "get_site_totals", lambda: TOTALS)
    monkeypatch.setattr(module, "read_recent_snapshots", lambda: reads.append(1) or dict(snapshots))
    monkeypatch.setattr(module, "save_snapshot", saved.append)
    return saved, reads


def test_saves_todays_snapshot_and_reports_yesterdays_growth(monkeypatch):
    saved, _ = setup(monkeypatch, {"2026-12-31": YESTERDAY})
    stats = module.get_site_stats(NOW)
    assert [s.day for s in saved] == ["2027-01-01"]
    assert stats.change.day == "2026-12-31"
    assert stats.change.evaluations.amount == 50
    assert stats.total_users == 110


def test_does_not_save_again_when_today_exists(monkeypatch):
    today = SiteSnapshotRow(day="2027-01-01", users=110, evaluations=550, minutes=660.0, cash=33.0)
    saved, _ = setup(monkeypatch, {"2026-12-31": YESTERDAY, "2027-01-01": today})
    module.get_site_stats(NOW)
    assert saved == []


def test_second_call_is_served_from_the_cache(monkeypatch):
    _, reads = setup(monkeypatch, {"2026-12-31": YESTERDAY})
    module.get_site_stats(NOW)
    module.get_site_stats(NOW)
    assert len(reads) == 1


def test_no_change_without_yesterday(monkeypatch):
    setup(monkeypatch, {})
    assert module.get_site_stats(NOW).change is None
