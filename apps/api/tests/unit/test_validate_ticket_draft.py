import pytest

from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.validate_ticket_draft import validate_ticket_draft
from app.types.ticket_draft import TicketDraft


def draft(**overrides):
    values = {
        "help_type": "problem",
        "category": "evaluate",
        "subject": "A wrong score",
        "message": "The score for my last evaluation doesn't match the job.",
        "urgency": "normal",
        "contact_email": None,
        "honeypot": "",
        "user_agent": "",
    }
    return TicketDraft(**{**values, **overrides})


def test_a_valid_problem_is_cleaned_and_uses_the_account_email():
    ticket = validate_ticket_draft(draft(subject="  A  wrong\nscore "), "Jane@Example.com")

    assert (ticket.help_type, ticket.category, ticket.subject) == (
        "problem",
        "evaluate",
        "A wrong score",
    )
    assert ticket.email == "jane@example.com"


def test_a_typed_contact_email_replaces_the_account_email():
    assert (
        validate_ticket_draft(draft(contact_email=" Other@Mail.com "), "jane@example.com").email
        == "other@mail.com"
    )


def test_a_request_is_never_urgent():
    ticket = validate_ticket_draft(
        draft(help_type="request", category="question", urgency="high"), "jane@example.com"
    )

    assert ticket.urgency == "normal"


def test_a_problem_keeps_its_urgency():
    assert validate_ticket_draft(draft(urgency="high"), "jane@example.com").urgency == "high"


@pytest.mark.parametrize(
    "overrides",
    [
        {"help_type": "complaint"},
        {"help_type": "problem", "category": "question"},
        {"category": "nonsense"},
        {"urgency": "now"},
    ],
)
def test_an_unknown_choice_or_a_category_of_the_other_type_is_refused(overrides):
    with pytest.raises(HelpTicketRefusedError):
        validate_ticket_draft(draft(**overrides), "jane@example.com")


@pytest.mark.parametrize("subject", ["ab", "x" * 121, "   "])
def test_a_subject_that_is_too_short_or_too_long_is_refused(subject):
    with pytest.raises(HelpTicketRefusedError):
        validate_ticket_draft(draft(subject=subject), "jane@example.com")


@pytest.mark.parametrize("message", ["too short", "x" * 5001])
def test_a_message_that_is_too_short_or_too_long_is_refused(message):
    with pytest.raises(HelpTicketRefusedError):
        validate_ticket_draft(draft(message=message), "jane@example.com")


@pytest.mark.parametrize("contact", [None, "", "nope"])
def test_a_visitor_must_give_a_valid_email(contact):
    with pytest.raises(HelpTicketRefusedError) as error:
        validate_ticket_draft(draft(contact_email=contact), None)

    assert "email" in error.value.message.lower()


def test_the_message_keeps_its_paragraphs():
    ticket = validate_ticket_draft(
        draft(message="First paragraph of the problem.\n\nSecond paragraph."), "a@b.co"
    )

    assert ticket.message == "First paragraph of the problem.\n\nSecond paragraph."
