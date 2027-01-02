import re

from app.services.stats.breakdown_row_id import breakdown_row_id


def test_is_stable_and_safe_for_appwrite():
    row_id = breakdown_row_id("board", "www.very-long-board-name.example.com")
    assert row_id == breakdown_row_id("board", "www.very-long-board-name.example.com")
    assert re.fullmatch(r"[a-z]_[0-9a-f]{20}", row_id)
    assert len(row_id) <= 36


def test_differs_by_name_and_kind():
    assert breakdown_row_id("board", "bayt.com") != breakdown_row_id("board", "rekrute.com")
    assert breakdown_row_id("board", "x") != breakdown_row_id("industry", "x")
