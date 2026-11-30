from pydantic import Field

from app.schemas.match_result import MatchResult


class AnalyzeResponse(MatchResult):
    already_evaluated: bool = Field(
        default=False,
        description="True when this page was evaluated before: the stored result is returned",
    )
