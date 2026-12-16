from datetime import UTC, datetime

import pytest

import app.services.help.create_help_ticket as module
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.types.authenticated_user import AuthenticatedUser
from app.types.screenshot import ScreenshotUpload
from app.types.ticket_draft import TicketDraft

NOW = datetime(2026, 12, 1, tzinfo=UTC)
USER = AuthenticatedUser("user-1", "Jane Doe", "jane@example.com", True, {}, [], "careershift")
PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 20


def draft(**overrides):
    values = {
        "help_type": "problem",
        "category": "billing",
        "subject": "I was charged twice",
        "message": "I see two payments on my card for the same top-up.",
        "urgency": "high",
        "contact_email": None,
        "honeypot": "",
        "user_agent": "Mozilla/5.0",
    }
    return TicketDraft(**{**values, **overrides})


@pytest.fixture
def env(monkeypatch):
    calls = []
    monkeypatch.setattr(module, "generate_ticket_reference", lambda: "HT-AAAAAA")
    monkeypatch.setattr(
        module, "check_ticket_limits", lambda user_id, now: calls.append(("limits", user_id))
    )
    monkeypatch.setattr(
        module,
        "check_public_ticket_limits",
        lambda email, now: calls.append(("public-limits", email)),
    )
    monkeypatch.setattr(
        module,
        "upload_ticket_screenshot",
        lambda shot, ref: calls.append(("upload", shot.name, ref)) or "file-1",
    )
    monkeypatch.setattr(
        module, "delete_ticket_screenshot", lambda file_id: calls.append(("delete-file", file_id))
    )
    monkeypatch.setattr(
        module, "create_ticket_row", lambda ref, data: calls.append(("row", data)) or ref
    )
    monkeypatch.setattr(module, "notify_user", lambda *args: calls.append(("notify", args)))
    return calls


def row_of(calls):
    return next(call[1] for call in calls if call[0] == "row")


def test_a_logged_in_user_gets_a_ticket_with_their_account_context_and_a_notification(env):
    receipt = module.create_help_ticket(USER, draft(), None, NOW)

    assert (receipt.reference, receipt.status, receipt.email) == (
        "HT-AAAAAA",
        "open",
        "jane@example.com",
    )
    row = row_of(env)
    assert (row["userId"], row["plan"], row["urgency"], row["userAgent"]) == (
        "user-1",
        "careershift",
        "high",
        "Mozilla/5.0",
    )
    assert (row["status"], row["notifiedStatus"], row["isSettled"]) == ("open", "open", False)
    assert ("limits", "user-1") in env
    assert (
        "notify",
        ("user-1", "ticket_opened", {"reference": "HT-AAAAAA"}, "ticket-opened:HT-AAAAAA"),
    ) in env


def test_a_visitor_gets_an_anonymous_ticket_without_a_notification(env):
    receipt = module.create_help_ticket(None, draft(contact_email="visitor@mail.com"), None, NOW)

    assert receipt.email == "visitor@mail.com"
    assert (row_of(env)["userId"], row_of(env)["plan"]) == ("anonymous", "")
    assert ("public-limits", "visitor@mail.com") in env
    assert not any(call[0] == "notify" for call in env)


def test_a_bot_that_fills_the_hidden_field_looks_successful_and_stores_nothing(env):
    receipt = module.create_help_ticket(USER, draft(honeypot="http://spam.example"), None, NOW)

    assert receipt.reference == "HT-AAAAAA" and env == []


def test_an_invalid_form_is_refused_before_anything_else_happens(env):
    with pytest.raises(HelpTicketRefusedError):
        module.create_help_ticket(USER, draft(message="short"), ScreenshotUpload("a.png", PNG), NOW)

    assert env == []


def test_a_limit_stops_the_request_before_the_upload_and_the_row(env, monkeypatch):
    def refuse(user_id, now):
        raise HelpTicketRefusedError("Too many.", 429)

    monkeypatch.setattr(module, "check_ticket_limits", refuse)

    with pytest.raises(HelpTicketRefusedError):
        module.create_help_ticket(USER, draft(), ScreenshotUpload("a.png", PNG), NOW)

    assert env == []


def test_a_screenshot_is_uploaded_and_its_id_and_name_are_stored(env):
    module.create_help_ticket(USER, draft(), ScreenshotUpload("my error.png", PNG), NOW)

    assert ("upload", "my-error.png", "HT-AAAAAA") in env
    row = row_of(env)
    assert (row["attachmentFileId"], row["attachmentName"]) == ("file-1", "my-error.png")


def test_a_failing_row_removes_the_uploaded_image_and_raises(env, monkeypatch):
    def fail(ref, data):
        raise RuntimeError("table down")

    monkeypatch.setattr(module, "create_ticket_row", fail)

    with pytest.raises(RuntimeError):
        module.create_help_ticket(USER, draft(), ScreenshotUpload("a.png", PNG), NOW)

    assert ("delete-file", "file-1") in env and not any(call[0] == "notify" for call in env)


def test_the_browser_description_is_cleaned_and_cut(env):
    module.create_help_ticket(USER, draft(user_agent="Agent\n" + "x" * 500), None, NOW)

    assert len(row_of(env)["userAgent"]) == 200 and "\n" not in row_of(env)["userAgent"]
