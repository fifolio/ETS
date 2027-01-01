from app.core.config import settings
from app.schemas.evaluation_summary_out import EvaluationSummaryOut
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.evaluations.find_evaluation_row import find_evaluation_row
from app.services.evaluations.to_evaluation_summary import to_evaluation_summary
from app.types.evaluation_filters import EvaluationAction


def set_evaluation_action(
    user_id: str, evaluation_id: str, action: EvaluationAction | None
) -> EvaluationSummaryOut | None:
    """Mark an evaluation as applied or skipped, or clear the mark. None when it isn't theirs."""
    row = find_evaluation_row(user_id, evaluation_id)
    if row is None:
        return None
    get_tables_db().update_row(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_evaluations_table_id,
        row_id=evaluation_id,
        data={"action": action},
    )
    row.data.action = action
    return to_evaluation_summary(row)
