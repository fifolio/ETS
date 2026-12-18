from pydantic import BaseModel, Field

from app.schemas.fit_assessment import FitAssessment
from app.schemas.insight import Insight


class MatchDraft(BaseModel):
    """The model's answer. The verdict and the version are added by the code."""

    score: int = Field(ge=0, le=100, description="How well the CV fits the job's real requirements")
    summary: str = Field(description="Two short sentences explaining the result")
    matching_skills: list[str] = Field(default_factory=list)
    missing_skills: list[str] = Field(default_factory=list)
    red_flags: list[str] = Field(default_factory=list)
    fit: FitAssessment = Field(default_factory=FitAssessment)
    strengths: list[Insight] = Field(default_factory=list)
    gaps: list[Insight] = Field(default_factory=list)