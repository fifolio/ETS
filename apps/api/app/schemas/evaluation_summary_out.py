from pydantic import BaseModel, Field


class EvaluationSummaryOut(BaseModel):
    id: str
    job_title: str | None
    job_url: str | None
    board: str | None = Field(description="The job board's host, like bayt.com")
    verdict: str = Field(description="smash or pass")
    score: float
    summary: str | None = Field(description="The AI's one-paragraph reasoning")
    action: str | None = Field(description="applied, skipped, or null when the user did not act")
    minutes_saved: float
    created_at: str | None
