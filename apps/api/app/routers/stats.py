from fastapi import APIRouter, Response

from app.constants.stats import SITE_TOTALS_CACHE_SECONDS
from app.schemas.site_stats import SiteStats
from app.services.stats.get_site_stats import get_site_stats

router = APIRouter(tags=["stats"])


@router.get(
    "/stats/totals",
    response_model=SiteStats,
    summary="Public totals for the landing page",
    description="Users, evaluations, time saved, and cash saved, added up over everyone, "
    "and how much each grew during the last full day (UTC). Public and cached. "
    "See docs/public-stats.md.",
)
def site_totals(response: Response) -> SiteStats:
    response.headers["Cache-Control"] = f"public, max-age={SITE_TOTALS_CACHE_SECONDS}"
    return get_site_stats()
