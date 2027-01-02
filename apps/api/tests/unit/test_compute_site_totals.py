import app.services.stats.compute_site_totals as module
from app.schemas.site_counters_row import SiteCountersRow


def test_maps_site_counters_to_public_totals(monkeypatch):
    monkeypatch.setattr(
        module, "read_site_counters", lambda: SiteCountersRow(users=2, evaluations=15, minutes=67.5, cash=56.25)
    )

    totals = module.compute_site_totals()

    assert (
        totals.total_users,
        totals.total_evaluations,
        totals.total_minutes_saved,
        totals.total_hours_saved,
        totals.total_cash_saved_usd,
    ) == (2, 15, 67.5, 1.1, 56.25)


def test_empty_site_counters_give_zeros(monkeypatch):
    monkeypatch.setattr(module, "read_site_counters", SiteCountersRow)

    totals = module.compute_site_totals()

    assert (totals.total_users, totals.total_evaluations, totals.total_hours_saved) == (0, 0, 0.0)
