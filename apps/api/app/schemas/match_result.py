from pydantic import BaseModel, ConfigDict, Field

from app.schemas.fit_assessment import FitAssessment
from app.schemas.insight import Insight
from app.schemas.verdict import Verdict


class MatchResult(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "schema_version": 2,
                    "verdict": "smash",
                    "score": 84,
                    "summary": (
                        "Strong fit: your React and TypeScript experience matches the core "
                        "requirements. Only testing experience is missing."
                    ),
                    "matching_skills": ["React", "TypeScript", "Tailwind CSS"],
                    "missing_skills": ["Vitest"],
                    "red_flags": [],
                    "fit": {
                        "seniority": "good",
                        "location": "good",
                        "work_arrangement": "partial",
                        "employment_type": "good",
                    },
                    "strengths": [
                        {
                            "title": "Core stack matches",
                            "detail": "Your CV shows three years of React with TypeScript.",
                        }
                    ],
                    "gaps": [
                        {
                            "title": "No testing experience",
                            "detail": (
                                "The post asks for Vitest and your CV doesn't mention testing."
                            ),
                        }
                    ],
                }
            ]
        }
    )

    schema_version: int = Field(
        default=1,
        description="1 for results saved before the details existed, 2 for the full result",
    )
    verdict: Verdict = Field(default=Verdict.PASS, description="smash if the job is worth applying to, otherwise pass")
    score: int = Field(default=0, ge=0, le=100, description="How well the CV fits the job's real requirements")
    summary: str = Field(default="", description="Two short sentences explaining the verdict")
    matching_skills: list[str] = Field(default_factory=list, description="Skills the CV has that the job needs")
    missing_skills: list[str] = Field(default_factory=list, description="Important requirements the CV lacks")
    red_flags: list[str] = Field(default_factory=list, description="Unrealistic or suspicious things in the job post")
    fit: FitAssessment = Field(
        default_factory=FitAssessment, description="How the job fits the candidate's preferences"
    )
    strengths: list[Insight] = Field(default_factory=list, description="Why the candidate fits")
    gaps: list[Insight] = Field(default_factory=list, description="The real obstacles")
