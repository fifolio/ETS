import pytest

from app.services.deleted_emails.normalize_email import normalize_email


@pytest.mark.parametrize(
    ("email", "expected"),
    [
        ("  John.Doe+Jobs@Gmail.COM ", "johndoe@gmail.com"),
        ("John.Doe+x@example.com", "john.doe@example.com"),
        ("someone@googlemail.com", "someone@gmail.com"),
        ("+tag@gmail.com", "+tag@gmail.com"),
        ("A.B@Outlook.com", "a.b@outlook.com"),
        ("no-at-sign", "no-at-sign"),
    ],
)
def test_the_same_persons_addresses_become_one(email, expected):
    assert normalize_email(email) == expected
