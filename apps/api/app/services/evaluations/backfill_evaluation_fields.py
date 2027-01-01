"""One-off: fill `host` and `matchRatio` on evaluations saved before those columns existed.

Run from apps/api:
    uv run python -m app.services.evaluations.backfill_evaluation_fields --dry
    uv run python -m app.services.evaluations.backfill_evaluation_fields

It is safe to run again: it only touches rows that still lack a value.
"""

import sys

from appwrite.query import Query

from app.core.config import settings
from app.schemas.evaluation_history_row import EvaluationHistoryRow
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.appwrite.iter_table_rows import iter_table_rows
from app.services.evaluations.compute_match_ratio import compute_match_ratio
from app.services.evaluations.host_of_url import host_of_url
from app.services.evaluations.read_stored_result import read_stored_result


def _missing_fields(row) -> dict:
    data = row.data
    changes: dict = {}
    if data.host is None and (host := host_of_url(data.jobUrl)):
        changes["host"] = host
    if data.matchRatio is None and (stored := read_stored_result(data.resultJson)):
        if (ratio := compute_match_ratio(stored)) is not None:
            changes["matchRatio"] = ratio
    return changes


def main(dry: bool) -> None:
    tables = get_tables_db()
    updated = skipped = 0
    # Rows without a host are the ones saved before the columns; the others are left alone.
    for row in iter_table_rows(
        settings.appwrite_evaluations_table_id,
        EvaluationHistoryRow,
        [Query.is_null("host")],
    ):
        changes = _missing_fields(row)
        if not changes:
            skipped += 1
            continue
        if not dry:
            tables.update_row(
                database_id=settings.appwrite_database_id,
                table_id=settings.appwrite_evaluations_table_id,
                row_id=row.id,
                data=changes,
            )
        updated += 1
    print(f"{'Would update' if dry else 'Updated'} {updated} evaluations; left {skipped} as they were.")


if __name__ == "__main__":
    main("--dry" in sys.argv)
