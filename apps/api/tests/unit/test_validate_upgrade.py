import pytest

from app.services.plans.validate_upgrade import validate_upgrade


@pytest.mark.parametrize(
    ("current", "target"),
    [("students", "careershift"), ("students", "urgent"), ("careershift", "urgent")],
)
def test_moving_up_is_allowed(current, target):
    assert validate_upgrade(current, target) is None


@pytest.mark.parametrize(
    ("current", "target", "message"),
    [
        ("careershift", "careershift", "already"),
        ("urgent", "careershift", "above"),
        ("urgent", "students", "free"),
        ("students", "platinum", "Unknown"),
    ],
)
def test_everything_else_is_refused_with_a_reason(current, target, message):
    assert message in validate_upgrade(current, target)
