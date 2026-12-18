from pydantic import BaseModel, Field

from app.schemas.fit_level import FitLevel


class FitAssessment(BaseModel):
    seniority: FitLevel = Field(
        default=FitLevel.UNKNOWN, description="How the job's seniority matches the candidate"
    )
    location: FitLevel = Field(
        default=FitLevel.UNKNOWN, description="How the job's location matches the candidate"
    )
    work_arrangement: FitLevel = Field(
        default=FitLevel.UNKNOWN, description="Remote, hybrid or on-site against the preference"
    )
    employment_type: FitLevel = Field(
        default=FitLevel.UNKNOWN, description="Full-time, contract and so on against the preference"
    )