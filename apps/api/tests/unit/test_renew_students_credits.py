from datetime import UTC, datetime

import app.services.subscriptions.renew_students_credits as module
from tests.conftest import make_subscription

NOW = datetime(2027, 1, 15, 12, 0, tzinfo=UTC)


def test_resets_the_students_credits_for_the_day_and_remembers_when(monkeypatch):
    calls = []
    monkeypatch.setattr(module, "apply_plan_credits", lambda *args: calls.append(("credits", args)))
    monkeypatch.setattr(
        module, "update_subscription_row", lambda user_id, data: calls.append(("row", data))
    )

    module.renew_students_credits(make_subscription(plan="students"), NOW)

    assert calls == [
        ("credits", ("user-1", "students", "students:2027-01-15")),
        ("row", {"creditsRenewedAt": NOW.isoformat()}),
    ]


def test_the_user_is_told_the_monthly_credits_were_reset(monkeypatch):
    sent = []
    monkeypatch.setattr(module, "apply_plan_credits", lambda *args: None)
    monkeypatch.setattr(module, "update_subscription_row", lambda user_id, data: None)
    monkeypatch.setattr(module, "notify_user", lambda *args: sent.append(args))

    module.renew_students_credits(make_subscription(plan="students"), NOW)

    assert sent == [
        ("user-1", "credits_renewed", {"credits": 15}, "credits-renewed:user-1:2027-01-15")
    ]
