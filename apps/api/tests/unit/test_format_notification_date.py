from datetime import UTC, datetime

from app.services.notifications.format_notification_date import format_notification_date


def test_formats_a_date_for_a_message():
    assert format_notification_date(datetime(2026, 12, 31, tzinfo=UTC)) == "Dec 31, 2026"


def test_a_single_digit_day_has_no_leading_zero():
    assert format_notification_date(datetime(2027, 1, 5, tzinfo=UTC)) == "Jan 5, 2027"
