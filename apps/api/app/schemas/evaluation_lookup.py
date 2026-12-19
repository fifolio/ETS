from pydantic import BaseModel, Field

from app.schemas.analyze_response import AnalyzeResponse


class EvaluationLookup(BaseModel):
    found: bool = Field(description="True when this user already evaluated this page")
    result: AnalyzeResponse | None = Field(
        default=None, description="The stored result, with already_evaluated set to true"
    )