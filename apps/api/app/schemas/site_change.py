from pydantic import BaseModel, Field

from app.schemas.metric_change import MetricChange


class SiteChange(BaseModel):
    day: str = Field(description="The last full day (UTC) the growth is measured over, like 2026-12-31")
    users: MetricChange
    evaluations: MetricChange
    hours_saved: MetricChange
    cash_saved_usd: MetricChange
