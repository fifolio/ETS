from app.schemas.site_totals import SiteTotals
from app.services.stats.build_site_totals import build_site_totals
from app.services.stats.read_site_counters import read_site_counters


def compute_site_totals() -> SiteTotals:
    """The public totals. They come from the counters row, so the cost doesn't grow with users."""
    counters = read_site_counters()
    return build_site_totals(counters.users, counters.evaluations, counters.minutes, counters.cash)
