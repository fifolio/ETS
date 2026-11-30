import pytest

from app.services.help.get_effective_status import get_effective_status


@pytest.mark.parametrize(
    ("status", "reply", "expected"),
    [
        ("open", None, "open"),
        ("open", "  ", "open"),
        ("open", "Here is the answer.", "answered"),
        ("closed", "Here is the answer.", "closed"),
        ("answered", None, "answered"),
        ("weird", None, "open"),
    ],
)
def test_a_written_answer_counts_even_when_the_status_wasnt_changed(status, reply, expected):
    assert get_effective_status(status, reply) == expected
