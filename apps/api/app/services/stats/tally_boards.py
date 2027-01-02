from collections import Counter

from appwrite.query import Query

from app.core.config import settings
from app.schemas.evaluation_host_row import EvaluationHostRow
from app.services.appwrite.iter_table_rows import iter_table_rows


def tally_boards(queries: list[str] | None = None) -> Counter[str]:
    """How many evaluations each job board has, among the evaluations the queries select."""
    counts: Counter[str] = Counter()
    rows = iter_table_rows(
        settings.appwrite_evaluations_table_id,
        EvaluationHostRow,
        [*(queries or []), Query.select(["host"])],
    )
    for row in rows:
        if row.data.host:
            counts[row.data.host] += 1
    return counts
