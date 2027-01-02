import time
from datetime import UTC, datetime
from typing import Any

from app.constants.stats import SITE_TOTALS_CACHE_SECONDS
from app.schemas.site_stats import SiteStats
from app.services.stats.build_site_change import build_site_change
from app.services.stats.day_key import day_key, previous_day_key
from app.services.stats.get_site_totals import get_site_totals
from app.services.stats.read_recent_snapshots import read_recent_snapshots
from app.services.stats.save_snapshot import save_snapshot
from app.services.stats.snapshot_from_totals import snapshot_from_totals

_cache: dict[str, Any] = {"value": None, "day": "", "expires_at": 0.0}


def get_site_stats(now: datetime | None = None) -> SiteStats:
    """The public totals and their growth over the last full day.

    Cached in memory, so visitors don't reach the database. The first read of a new day
    also saves that day's snapshot (the start-of-day totals).
    """
    moment = now or datetime.now(UTC)
    today = day_key(moment)
    cached = _cache["value"]
    if cached is not None and _cache["day"] == today and time.monotonic() < _cache["expires_at"]:
        return cached

    totals = get_site_totals()
    snapshots = read_recent_snapshots()
    if today not in snapshots:
        snapshots[today] = snapshot_from_totals(today, totals)
        save_snapshot(snapshots[today])

    yesterday = previous_day_key(moment)
    change = build_site_change(snapshots.get(today), snapshots.get(yesterday), yesterday)
    stats = SiteStats(**totals.model_dump(), change=change)
    _cache.update(value=stats, day=today, expires_at=time.monotonic() + SITE_TOTALS_CACHE_SECONDS)
    return stats
