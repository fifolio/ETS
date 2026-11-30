from fastapi.testclient import TestClient

from app.dependencies.get_current_user import get_current_user
from app.main import app
from app.schemas.notification_out import NotificationOut
from app.schemas.notification_page import NotificationPage
from app.types.authenticated_user import AuthenticatedUser

client = TestClient(app)
ITEM = NotificationOut(
    id="n1",
    kind="cv_uploaded",
    message="Your CV was uploaded.",
    importance="success",
    is_read=False,
    created_at=None,
)
PAGE = NotificationPage(items=[ITEM], next_cursor="n1")
MODULE = "app.routers.notifications"


def test_returns_the_notifications_of_the_logged_in_user(monkeypatch, logged_in):
    asked = []
    monkeypatch.setattr(
        f"{MODULE}.list_notifications",
        lambda user_id, cursor: asked.append((user_id, cursor)) or PAGE,
    )

    response = client.get("/notifications")

    assert response.status_code == 200 and response.json() == PAGE.model_dump()
    assert asked == [("user-1", None)]


def test_passes_the_cursor_on(monkeypatch, logged_in):
    asked = []
    monkeypatch.setattr(
        f"{MODULE}.list_notifications", lambda user_id, cursor: asked.append(cursor) or PAGE
    )

    client.get("/notifications?cursor=n9")

    assert asked == ["n9"]


def test_a_cursor_with_strange_characters_is_rejected(monkeypatch, logged_in):
    monkeypatch.setattr(f"{MODULE}.list_notifications", lambda user_id, cursor: PAGE)

    assert client.get("/notifications?cursor=a%20b%7Cc").status_code == 422


def test_returns_the_unread_count(monkeypatch, logged_in):
    monkeypatch.setattr(f"{MODULE}.count_unread_notifications", lambda user_id: 4)

    assert client.get("/notifications/unread-count").json() == {"unread_count": 4}


def test_marks_everything_read(monkeypatch, logged_in):
    asked = []
    monkeypatch.setattr(
        f"{MODULE}.mark_all_notifications_read", lambda user_id: asked.append(user_id) or 3
    )

    response = client.post("/notifications/read-all")

    assert response.json() == {"marked": 3} and asked == ["user-1"]


def test_a_user_who_hasnt_verified_their_email_can_read_notifications_too(monkeypatch, logged_in):
    monkeypatch.setattr(f"{MODULE}.list_notifications", lambda user_id, cursor: PAGE)
    unverified = AuthenticatedUser("user-2", "Jane Doe", "jane.doe@example.com", False)
    app.dependency_overrides[get_current_user] = lambda: unverified

    assert client.get("/notifications").status_code == 200


def test_notifications_need_a_login():
    assert client.get("/notifications").status_code == 401


def test_an_account_event_is_announced(monkeypatch, logged_in):
    asked = []
    monkeypatch.setattr(
        f"{MODULE}.report_account_event", lambda user, event, now: asked.append(event) or True
    )

    response = client.post("/notifications/account-event", json={"event": "password_changed"})

    assert response.status_code == 200 and response.json() == {"created": True}
    assert asked == ["password_changed"]


def test_an_account_event_that_cant_be_confirmed_returns_409(monkeypatch, logged_in):
    from app.exceptions.account_event_refused_error import AccountEventRefusedError

    def refuse(user, event, now):
        raise AccountEventRefusedError("No recent password change was found.")

    monkeypatch.setattr(f"{MODULE}.report_account_event", refuse)

    assert (
        client.post("/notifications/account-event", json={"event": "password_changed"}).status_code
        == 409
    )


def test_an_unknown_account_event_is_rejected(logged_in):
    assert (
        client.post(
            "/notifications/account-event", json={"event": "deleted_everything"}
        ).status_code
        == 422
    )


def test_reading_the_notifications_checks_the_help_tickets_first(monkeypatch, logged_in):
    checked = []
    monkeypatch.setattr(f"{MODULE}.sync_ticket_notices", lambda user_id: checked.append(user_id))
    monkeypatch.setattr(f"{MODULE}.list_notifications", lambda user_id, cursor: PAGE)

    client.get("/notifications")

    assert checked == ["user-1"]


def test_the_unread_count_checks_the_help_tickets_first(monkeypatch, logged_in):
    checked = []
    monkeypatch.setattr(f"{MODULE}.sync_ticket_notices", lambda user_id: checked.append(user_id))
    monkeypatch.setattr(f"{MODULE}.count_unread_notifications", lambda user_id: 0)

    client.get("/notifications/unread-count")

    assert checked == ["user-1"]
