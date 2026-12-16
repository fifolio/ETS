import pytest

from app.services.account.read_subscription import read_subscription


@pytest.mark.parametrize(
    ("labels", "expected"),
    [
        ([], "students"),
        (["careershift"], "careershift"),
        (["careershift", "urgent"], "urgent"),
        (["admin", "cvdone"], "students"),
    ],
)
def test_the_plan_is_the_highest_plan_label(labels, expected):
    assert read_subscription(labels) == expected
