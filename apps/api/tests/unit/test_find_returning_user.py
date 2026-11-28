import app.services.credits.find_returning_user as module
from app.types.deleted_email_record import DeletedEmailRecord

RECORD = DeletedEmailRecord("h", None, 1)


def install(monkeypatch, email="a@example.com", email_hash="h"):
    asked = []
    monkeypatch.setattr(module, "get_user_email", lambda user_id: email)
    monkeypatch.setattr(module, "hash_email", lambda value: email_hash)
    monkeypatch.setattr(module, "find_deleted_email", lambda value: asked.append(value) or RECORD)
    return asked


def test_looks_up_the_hash_of_the_users_email(monkeypatch):
    asked = install(monkeypatch)

    assert module.find_returning_user("user-1") is RECORD
    assert asked == ["h"]


def test_a_user_without_an_email_is_not_a_returning_user(monkeypatch):
    asked = install(monkeypatch, email=None)

    assert module.find_returning_user("user-1") is None
    assert asked == []


def test_without_a_hash_nobody_is_recognized(monkeypatch):
    asked = install(monkeypatch, email_hash=None)

    assert module.find_returning_user("user-1") is None
    assert asked == []
