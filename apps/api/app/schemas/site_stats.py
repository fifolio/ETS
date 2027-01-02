from pydantic import Field

from app.schemas.site_change import SiteChange
from app.schemas.site_totals import SiteTotals


class SiteStats(SiteTotals):
    """The public totals plus how much they grew during the last full day."""

    change: SiteChange | None = Field(
        default=None,
        description="Null until there are snapshots of two days in a row",
    )
