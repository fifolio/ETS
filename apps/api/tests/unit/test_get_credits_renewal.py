from datetime import UTC, datetime

from app.services.credits.get_credits_renewal import get_credits_renewal
from tests.conftest import make_subscription


def test_an_students_account_renews_30_days_after_its_last_renewal():
    record = make_subscription(plan="students", membership_id=None, period_end=None)

    assert get_credits_renewal(record) == datetime(2026, 12, 31, tzinfo=UTC)


def test_a_paid_plan_renews_at_its_period_end():
    assert get_credits_renewal(make_subscription()) == datetime(2026, 12, 31, tzinfo=UTC)


def test_an_account_without_a_row_has_no_date():
    assert get_credits_renewal(None) is None


def test_an_students_account_without_a_renewal_date_has_no_date():
    assert get_credits_renewal(make_subscription(plan="students", credits_renewed_at=None)) is None
