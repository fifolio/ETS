from app.constants.help import MESSAGE_MAX, MESSAGE_MIN, SUBJECT_MAX, SUBJECT_MIN
from app.schemas.page_report_request import PageReportRequest
from app.services.page_report.build_page_report_draft import build_page_report_draft

ADDRESS = "https://www.bayt.com/en/tn/jobs/dev-123/"


def make(**changes):
    data = {"board_id": "bayt", "page_url": ADDRESS, "error": "cannot-read"}
    return PageReportRequest(**{**data, **changes})


def test_makes_a_problem_ticket_about_the_extension():
    draft = build_page_report_draft(make(), ADDRESS, "Chrome")
    assert (draft.help_type, draft.category, draft.urgency) == ("problem", "extension", "normal")
    assert draft.contact_email is None and draft.honeypot == "" and draft.user_agent == "Chrome"


def test_the_text_fits_the_help_form_rules():
    draft = build_page_report_draft(make(extension_version="0.1.0"), ADDRESS, "")
    assert SUBJECT_MIN <= len(draft.subject) <= SUBJECT_MAX
    assert MESSAGE_MIN <= len(draft.message) <= MESSAGE_MAX


def test_the_message_says_what_was_tried():
    message = build_page_report_draft(make(reloaded=True), ADDRESS, "").message
    assert "Job board: bayt" in message and f"Page: {ADDRESS}" in message
    assert "after reloading the page: yes" in message
    assert "after opening another job first: no" in message


def test_an_unknown_version_is_said_so():
    assert "Extension version: unknown" in build_page_report_draft(make(), ADDRESS, "").message
