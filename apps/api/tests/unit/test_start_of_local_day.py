from datetime import UTC, datetime

from app.services.usage.start_of_local_day import start_of_local_day


def test_utc_user():
    now = datetime(2026, 12, 22, 13, 29, tzinfo=UTC)
    assert start_of_local_day(now, 0) == datetime(2026, 12, 22, 0, 0, tzinfo=UTC)


def test_tunis_just_after_local_midnight():
    now = datetime(2026, 12, 21, 23, 30, tzinfo=UTC)  # 00:30 on the 22nd in Tunis
    assert start_of_local_day(now, -60) == datetime(2026, 12, 21, 23, 0, tzinfo=UTC)


def test_tunis_late_evening():
    now = datetime(2026, 12, 22, 22, 30, tzinfo=UTC)  # 23:30 on the 22nd in Tunis
    assert start_of_local_day(now, -60) == datetime(2026, 12, 21, 23, 0, tzinfo=UTC)


def test_a_user_west_of_utc():
    now = datetime(2026, 12, 22, 3, 0, tzinfo=UTC)  # 22:00 on the 21st in New York
    assert start_of_local_day(now, 300) == datetime(2026, 12, 21, 5, 0, tzinfo=UTC)
