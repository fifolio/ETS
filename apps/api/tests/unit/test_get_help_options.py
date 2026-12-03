from app.constants.help import HELP_TYPES
from app.services.help.get_help_options import get_help_options


def test_the_options_list_both_types_with_their_categories_and_the_urgencies():
    options = get_help_options()

    assert [t.value for t in options.types] == ["problem", "request"]
    assert [t.label_key for t in options.types] == [
        "app.help.type.problem",
        "app.help.type.request",
    ]
    assert "billing" in [c.value for c in options.types[0].categories]
    assert "feature" in [c.value for c in options.types[1].categories]
    assert all(c.label_key for t in options.types for c in t.categories)
    assert [u.value for u in options.urgencies] == ["normal", "high"]
    assert [u.label_key for u in options.urgencies] == [
        "app.help.urgency.normal",
        "app.help.urgency.high",
    ]


def test_the_limits_come_from_the_constants_and_every_category_value_is_unique():
    options = get_help_options()

    assert (
        options.limits.subject_max,
        options.limits.message_min,
        options.limits.screenshot_max_bytes,
    ) == (120, 20, 3145728)
    assert options.limits.screenshot_types == ["image/png", "image/jpeg", "image/webp"]
    values = [c.value for item in HELP_TYPES for c in item.categories]
    assert len(values) == len(set(values))
