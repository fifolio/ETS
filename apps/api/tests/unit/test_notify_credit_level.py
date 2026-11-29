from datetime import UTC, datetime

import app.services.notifications.notify_credit_level as module

NOW = datetime(2026, 12, 15, tzinfo=UTC)


def install(monkeypatch):
    sent = []
    monkeypatch.setattr(module, "notify_user", lambda *args: sent.append(args))
    return sent


def test_running_out_of_credits_is_announced_once_a_month(monkeypatch):
    sent = install(monkeypatch)

    module.notify_credit_level("user-1", 0, NOW)

    assert sent == [("user-1", "credits_out", None, "credits-out:user-1:2026-12")]


def test_getting_low_is_announced_with_the_number_left(monkeypatch):
    sent = install(monkeypatch)

    module.notify_credit_level("user-1", 3, NOW)

    assert sent == [("user-1", "credits_low", {"remaining": 3}, "credits-low:user-1:2026-12")]


def test_plenty_of_credits_say_nothing(monkeypatch):
    sent = install(monkeypatch)

    module.notify_credit_level("user-1", 4, NOW)

    assert sent == []


def test_each_month_has_its_own_key(monkeypatch):
    sent = install(monkeypatch)

    module.notify_credit_level("user-1", 2, NOW)
    module.notify_credit_level("user-1", 2, datetime(2027, 1, 2, tzinfo=UTC))

    assert sent[0][3] != sent[1][3]
