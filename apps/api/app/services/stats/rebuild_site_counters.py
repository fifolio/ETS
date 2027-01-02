"""Recompute the public counters from the source tables. Run it by hand when a counter drifts.

    uv run python -m app.services.stats.rebuild_site_counters [--dry]

Best run when the site is quiet: an evaluation saved during the rebuild can be missed.
"""

import argparse

from appwrite.query import Query

from app.constants.site_counters import BOARD_KIND, GLOBAL_ROW_ID
from app.core.config import settings
from app.schemas.site_breakdown_row import SiteBreakdownRow
from app.services.appwrite.iter_table_rows import iter_table_rows
from app.services.stats.breakdown_row_id import breakdown_row_id
from app.services.stats.scan_site_totals import scan_site_totals
from app.services.stats.set_table_row import set_table_row
from app.services.stats.tally_boards import tally_boards


def rebuild_site_counters(dry: bool = False) -> None:
    totals = scan_site_totals()
    boards = tally_boards()
    known = {
        row.data.name
        for row in iter_table_rows(
            settings.appwrite_site_breakdown_table_id,
            SiteBreakdownRow,
            [Query.equal("kind", BOARD_KIND)],
        )
    }
    print(f"counters: {totals.model_dump()}")
    print(f"boards: {dict(boards)} (rows to reset to 0: {sorted(known - set(boards))})")
    if dry:
        print("dry run: nothing written")
        return
    set_table_row(settings.appwrite_site_counters_table_id, GLOBAL_ROW_ID, totals.model_dump())
    for name in known | set(boards):
        set_table_row(
            settings.appwrite_site_breakdown_table_id,
            breakdown_row_id(BOARD_KIND, name),
            {"kind": BOARD_KIND, "name": name, "count": boards.get(name, 0)},
        )
    print("done")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry", action="store_true", help="show what would be written")
    rebuild_site_counters(parser.parse_args().dry)
