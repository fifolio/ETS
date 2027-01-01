from pydantic import BaseModel, Field


class AnalyticsOut(BaseModel):
    period: str = Field(description="7d, 30d, 90d or all")
    jobs_analyzed: int
    skill_match_percent: float | None = Field(
        description="Average share of a job's skills the user has. Null with no data."
    )
    actioned_rate_percent: float | None = Field(
        description="Share of analyzed jobs the user marked applied or skipped. Null with no jobs."
    )
    minutes_saved: float = Field(description="Reading time saved, in minutes")
    cash_saved: float = Field(description="Money saved, in the user's currency")
    currency: str
    currency_symbol: str
    average_score: float | None = Field(description="Average compatibility score. Null with no jobs.")
    truncated: bool = Field(
        description="True when the user has more evaluations than one call reads: the oldest are left out"
    )
