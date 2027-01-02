from datetime import UTC, datetime

from app.services.stats.day_key import day_key, previous_day_key


def test_the_utc_day():
    assert day_key(datetime(2026, 12, 31, 23, 59, tzinfo=UTC)) == "2026-12-31"


def test_the_day_before_crosses_the_year():
    assert previous_day_key(datetime(2027, 1, 1, 0, 5, tzinfo=UTC)) == "2026-12-31"
