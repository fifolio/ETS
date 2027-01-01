from typing import Any

from app.schemas.evaluation_summary_out import EvaluationSummaryOut
from app.services.appwrite.read_created_at import read_created_at
from app.services.evaluations.host_of_url import host_of_url
from app.services.evaluations.read_stored_result import read_stored_result


def to_evaluation_summary(row: Any) -> EvaluationSummaryOut:
    """One history row for the list. Rows saved before the host column get it from the address."""
    data = row.data
    stored = read_stored_result(data.resultJson)
    return EvaluationSummaryOut(
        id=row.id,
        job_title=data.jobTitle,
        job_url=data.jobUrl,
        board=data.host or host_of_url(data.jobUrl),
        verdict=data.verdict,
        score=data.score,
        summary=stored.summary if stored else None,
        action=data.action,
        minutes_saved=data.minutesSaved,
        created_at=read_created_at(row),
    )
