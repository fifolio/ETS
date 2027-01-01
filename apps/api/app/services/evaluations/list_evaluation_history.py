from datetime import datetime

from app.constants.billing import HISTORY_PAGE_SIZE
from app.core.config import settings
from app.schemas.evaluation_history_page import EvaluationHistoryPage
from app.schemas.evaluation_history_row import EvaluationHistoryRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.evaluations.build_evaluation_history_queries import (
    build_evaluation_history_queries,
)
from app.services.evaluations.to_evaluation_summary import to_evaluation_summary
from app.services.pagination.build_page_info import build_page_info
from app.types.evaluation_filters import ActionFilter, PeriodFilter, VerdictFilter


def list_evaluation_history(
    user_id: str,
    page: int,
    verdict: VerdictFilter,
    action: ActionFilter,
    period: PeriodFilter,
    board: str | None,
    search: str | None,
    now: datetime,
) -> EvaluationHistoryPage:
    result = get_tables_db().list_rows(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_evaluations_table_id,
        queries=build_evaluation_history_queries(
            user_id, page, verdict, action, period, board, search, now
        ),
        model_type=EvaluationHistoryRow,
    )
    info = build_page_info(page, HISTORY_PAGE_SIZE, result.total)
    return EvaluationHistoryPage(
        items=[to_evaluation_summary(row) for row in result.rows], **info.model_dump()
    )
