from fastapi.testclient import TestClient

from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.main import app
from app.schemas.ticket_out import TicketOut
from app.schemas.ticket_receipt import TicketReceipt

client = TestClient(app)
MODULE = "app.routers.help_submit"
FORM = {
    "type": "problem",
    "category": "billing",
    "subject": "Charged twice",
    "message": "I see two payments on my card.",
    "urgency": "high",
}
RECEIPT = TicketReceipt(reference="HT-AAAAAA", status="open", email="jane.doe@example.com")
PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 20


def install(monkeypatch, error=None):
    seen = []

    def fake(user, draft, upload, now):
        if error:
            raise error
        seen.append((user, draft, upload))
        return RECEIPT

    monkeypatch.setattr(f"{MODULE}.create_help_ticket", fake)
    return seen


def test_the_options_are_public():
    response = client.get("/help/options")

    assert response.status_code == 200 and response.json()["types"][0]["value"] == "problem"


def test_opening_a_ticket_needs_a_login():
    assert client.post("/help/tickets", data=FORM).status_code == 401


def test_a_logged_in_user_opens_a_ticket_with_the_form_fields_and_their_browser(
    monkeypatch, logged_in
):
    seen = install(monkeypatch)

    response = client.post("/help/tickets", data=FORM, headers={"User-Agent": "TestBrowser/1.0"})

    assert response.status_code == 201 and response.json() == RECEIPT.model_dump()
    user, draft, upload = seen[0]
    assert user.id == "user-1" and upload is None
    assert (draft.help_type, draft.category, draft.urgency, draft.user_agent) == (
        "problem",
        "billing",
        "high",
        "TestBrowser/1.0",
    )


def test_the_screenshot_and_the_contact_email_are_passed_on(monkeypatch, logged_in):
    seen = install(monkeypatch)

    client.post(
        "/help/tickets",
        data={**FORM, "contact_email": "other@mail.com"},
        files={"screenshot": ("shot.png", PNG, "image/png")},
    )

    _, draft, upload = seen[0]
    assert (
        draft.contact_email == "other@mail.com"
        and upload.filename == "shot.png"
        and upload.data == PNG
    )


def test_a_visitor_opens_a_ticket_without_a_login(monkeypatch):
    seen = install(monkeypatch)

    response = client.post(
        "/help/public-tickets", data={**FORM, "contact_email": "visitor@mail.com"}
    )

    assert response.status_code == 201
    assert seen[0][0] is None and seen[0][1].contact_email == "visitor@mail.com"


def test_the_hidden_field_is_passed_on_so_the_service_can_catch_bots(monkeypatch):
    seen = install(monkeypatch)

    client.post(
        "/help/public-tickets", data={**FORM, "contact_email": "a@b.co", "website": "http://spam"}
    )

    assert seen[0][1].honeypot == "http://spam"


def test_a_refusal_is_returned_with_its_message_and_status(monkeypatch):
    install(monkeypatch, HelpTicketRefusedError("Too many.", 429))

    response = client.post("/help/public-tickets", data={**FORM, "contact_email": "a@b.co"})

    assert response.status_code == 429 and response.json()["detail"] == "Too many."


def test_a_missing_required_field_is_rejected(monkeypatch):
    install(monkeypatch)

    assert client.post("/help/public-tickets", data={"category": "billing"}).status_code == 422


def test_my_tickets_need_a_login():
    assert client.get("/help/tickets").status_code == 401


def test_my_tickets_are_listed_for_the_logged_in_user(monkeypatch, logged_in):
    asked = []
    ticket = TicketOut(
        reference="HT-AAAAAA",
        help_type="problem",
        category="billing",
        urgency="high",
        subject="s",
        message="m",
        status="answered",
        reply="Done.",
        screenshot_name=None,
        created_at=None,
    )
    monkeypatch.setattr(
        "app.routers.help.list_user_tickets", lambda user_id: asked.append(user_id) or [ticket]
    )

    response = client.get("/help/tickets")

    assert response.json() == [ticket.model_dump()] and asked == ["user-1"]
