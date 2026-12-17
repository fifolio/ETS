import pytest

from app.services.preferences.normalize_auto_evaluate import normalize_auto_evaluate


@pytest.mark.parametrize(
    ("value", "expected"),
    [(True, True), (False, False), (None, False), ("true", False), (1, False)],
)
def test_only_a_real_true_enables_auto_evaluate(value: object, expected: bool) -> None:
    assert normalize_auto_evaluate(value) is expected
