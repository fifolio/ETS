from datetime import UTC, datetime

from app.services.deleted_emails.compute_next_credits_at import compute_next_credits_at
from tests.conftest import make_subscription

NOW = datetime(2026, 12, 10, tzinfo=UTC)


def test_an_students_account_would_have_had_credits_30_days_after_the_last_renewal():
    record = make_subscription(plan="students", membership_id=None, period_end=None)

    assert compute_next_credits_at(record, NOW) == datetime(2026, 12, 31, tzinfo=UTC)


def test_a_cancelled_paid_plan_waits_for_its_period_end_when_that_is_later():
    record = make_subscription(period_end=datetime(2027, 1, 15, tzinfo=UTC))

    assert compute_next_credits_at(record, NOW) == datetime(2027, 1, 15, tzinfo=UTC)


def test_a_paid_plan_whose_period_ends_earlier_still_waits_for_the_30_days():
    record = make_subscription(period_end=datetime(2026, 12, 12, tzinfo=UTC))

    assert compute_next_credits_at(record, NOW) == datetime(2026, 12, 31, tzinfo=UTC)


def test_without_a_renewal_date_the_30_days_start_now():
    record = make_subscription(plan="students", credits_renewed_at=None, period_end=None)

    assert compute_next_credits_at(record, NOW) == datetime(2027, 1, 9, tzinfo=UTC)
