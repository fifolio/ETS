from datetime import UTC, datetime

import pytest

import app.services.help.check_public_ticket_limits as public_module
import app.services.help.check_ticket_limits as user_module
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError

NOW = datetime(2026, 12, 1, tzinfo=UTC)


def counts(monkeypatch, module, *values):
    queue = list(values)
    seen = []
    monkeypatch.setattr(
        module, "count_tickets", lambda queries: seen.append(" ".join(queries)) or queue.pop(0)
    )
    return seen


def test_a_user_within_both_limits_passes_and_the_queries_are_theirs(monkeypatch):
    seen = counts(monkeypatch, user_module, 2, 4)

    user_module.check_ticket_limits("user-1", NOW)

    assert all("user-1" in query for query in seen)


@pytest.mark.parametrize("values", [(3, 0), (0, 5)])
def test_a_user_over_the_daily_or_the_open_limit_gets_429(monkeypatch, values):
    counts(monkeypatch, user_module, *values)

    with pytest.raises(HelpTicketRefusedError) as error:
        user_module.check_ticket_limits("user-1", NOW)

    assert error.value.status_code == 429


def test_a_visitor_within_the_limits_passes(monkeypatch):
    seen = counts(monkeypatch, public_module, 2, 29)

    public_module.check_public_ticket_limits("a@b.co", NOW)

    assert "a@b.co" in seen[0] and "anonymous" in seen[1]


@pytest.mark.parametrize("values", [(3, 0), (0, 30)])
def test_a_visitor_over_the_email_limit_or_the_global_limit_gets_429(monkeypatch, values):
    counts(monkeypatch, public_module, *values)

    with pytest.raises(HelpTicketRefusedError) as error:
        public_module.check_public_ticket_limits("a@b.co", NOW)

    assert error.value.status_code == 429
