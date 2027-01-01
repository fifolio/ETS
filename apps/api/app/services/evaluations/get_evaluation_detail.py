from app.schemas.analyze_response import AnalyzeResponse
from app.schemas.evaluation_detail_out import EvaluationDetailOut
from app.services.evaluations.find_evaluation_row import find_evaluation_row
from app.services.evaluations.read_stored_result import read_stored_result
from app.services.evaluations.to_evaluation_summary import to_evaluation_summary


def get_evaluation_detail(user_id: str, evaluation_id: str) -> EvaluationDetailOut | None:
    """One evaluation with its full stored result, or None when it isn't this user's."""
    row = find_evaluation_row(user_id, evaluation_id)
    if row is None:
        return None
    stored = read_stored_result(row.data.resultJson)
    result = AnalyzeResponse(**stored.model_dump(), already_evaluated=True) if stored else None
    return EvaluationDetailOut(**to_evaluation_summary(row).model_dump(), result=result)
