import pytest

from app.services.job_boards.is_board_in_plan import is_board_in_plan
from app.types.job_board import JobBoard


@pytest.mark.parametrize(
    ("board_plan", "user_plan", "expected"),
    [
        ("students", "students", True),
        ("students", "careershift", True),
        ("students", "urgent", True),
        ("careershift", "students", False),
        ("careershift", "careershift", True),
        ("careershift", "urgent", True),
        ("urgent", "students", False),
        ("urgent", "careershift", False),
        ("urgent", "urgent", True),
        ("platinum", "careershift", False),
        ("students", "platinum", True),
    ],
)
def test_a_board_is_included_from_its_tier_upwards(board_plan, user_plan, expected):
    board = JobBoard("b", "Board", "https://b.example/jobs", board_plan)

    assert is_board_in_plan(board, user_plan) is expected
