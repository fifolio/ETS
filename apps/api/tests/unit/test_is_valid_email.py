import pytest

from app.services.help.is_valid_email import is_valid_email


@pytest.mark.parametrize(
    ("value", "valid"),
    [
        ("jane@example.com", True),
        ("jane.doe+help@mail.example.co", True),
        ("a@b.c", True),
        ("", False),
        ("jane", False),
        ("jane@example", False),
        ("jane doe@example.com", False),
        ("x" * 250 + "@example.com", False),
    ],
)
def test_accepts_real_looking_addresses_only(value, valid):
    assert is_valid_email(value) is valid
