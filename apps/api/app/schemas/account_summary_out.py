from pydantic import BaseModel, Field


class AccountSummaryOut(BaseModel):
    email: str
    verified: bool
    plan: str = Field(description="students, careershift or urgent")
    has_cv: bool
    credits_allowance: int = Field(description="The plan's monthly credits")
    credits_total: int | None = Field(
        default=None,
        description="Credits left. Null until verified.",
    )
    credits_used_today: int | None = Field(
        default=None,
        description="Credits spent since local midnight",
    )
    renews_at: str | None = None
    evaluations_total: int | None = None
    minutes_saved: float | None = Field(default=None, description="Reading time saved, in minutes")
    currency: str = Field(default="usd", description="The user's currency code")
    currency_symbol: str = Field(default="$", description="The symbol of the user's currency")
    cash_saved: float | None = Field(
        default=None,
        description="Money saved, in the user's currency",
    )
