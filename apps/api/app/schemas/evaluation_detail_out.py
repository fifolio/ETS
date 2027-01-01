from pydantic import Field

from app.schemas.analyze_response import AnalyzeResponse
from app.schemas.evaluation_summary_out import EvaluationSummaryOut


class EvaluationDetailOut(EvaluationSummaryOut):
    result: AnalyzeResponse | None = Field(
        default=None, description="The full stored result, or null when it can't be read"
    )
