from app.schemas.evaluation_summary_out import EvaluationSummaryOut
from app.schemas.page_info import PageInfo


class EvaluationHistoryPage(PageInfo):
    items: list[EvaluationSummaryOut]
