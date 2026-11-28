import re

import app.services.deleted_emails.hash_email as module
from app.core.config import settings


def with_secret(monkeypatch, value="secret-1"):
    monkeypatch.setattr(settings, "email_hash_secret", value)


def test_equivalent_addresses_give_the_same_hash(monkeypatch):
    with_secret(monkeypatch)

    assert module.hash_email("john.doe+jobs@Gmail.com") == module.hash_email(
        "  JOHNDOE@googlemail.com "
    )


def test_different_addresses_give_different_hashes(monkeypatch):
    with_secret(monkeypatch)

    assert module.hash_email("a@example.com") != module.hash_email("b@example.com")


def test_the_hash_is_32_hex_characters_and_repeatable(monkeypatch):
    with_secret(monkeypatch)

    first = module.hash_email("a@example.com")

    assert re.fullmatch(r"[0-9a-f]{32}", first) and first == module.hash_email("a@example.com")


def test_another_secret_gives_another_hash(monkeypatch):
    with_secret(monkeypatch, "secret-1")
    first = module.hash_email("a@example.com")
    with_secret(monkeypatch, "secret-2")

    assert module.hash_email("a@example.com") != first


def test_without_a_secret_there_is_no_hash_and_the_problem_is_logged(monkeypatch, caplog):
    with_secret(monkeypatch, "")

    assert module.hash_email("a@example.com") is None
    assert "EMAIL_HASH_SECRET is not set" in caplog.text
