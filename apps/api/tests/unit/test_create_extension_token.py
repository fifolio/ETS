from types import SimpleNamespace

from app.services.extension_auth.create_extension_token import create_extension_token


def test_extension_token_is_tied_to_the_current_session(monkeypatch):
    session = SimpleNamespace(id="session-1", userid="user-1")
    calls = {}

    class FakeAccount:
        def __init__(self, client):
            calls["session_client"] = client

        def get_session(self, session_id):
            calls["session_id"] = session_id
            return session

    class FakeUsers:
        def __init__(self, client):
            calls["admin_client"] = client

        def create_jwt(self, user_id, session_id):
            calls["jwt"] = (user_id, session_id)
            return SimpleNamespace(jwt="signed-token")

    monkeypatch.setattr(
        "app.services.extension_auth.create_extension_token.Account", FakeAccount
    )
    monkeypatch.setattr(
        "app.services.extension_auth.create_extension_token.Users", FakeUsers
    )
    monkeypatch.setattr(
        "app.services.extension_auth.create_extension_token.build_session_client",
        lambda secret: ("session", secret),
    )
    monkeypatch.setattr(
        "app.services.extension_auth.create_extension_token.build_admin_client",
        lambda: "admin",
    )

    assert create_extension_token("session-secret") == "signed-token"
    assert calls["session_client"] == ("session", "session-secret")
    assert calls["admin_client"] == "admin"
    assert calls["session_id"] == "current"
    assert calls["jwt"] == ("user-1", "session-1")
