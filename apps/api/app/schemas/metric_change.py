from pydantic import BaseModel, Field


class MetricChange(BaseModel):
    amount: float = Field(description="How much the total grew during the last full day")
    percent: float | None = Field(description="That growth as a percent of the total before. Null when that total was 0.")
