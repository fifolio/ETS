from pydantic import BaseModel, Field


class PublicJob(BaseModel):
    id: str
    name: str
    localized_names: dict[str, str] = Field(default_factory=dict)
    hourly_rate_usd: float
