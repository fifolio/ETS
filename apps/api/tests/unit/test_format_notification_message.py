from app.constants.notifications import NOTIFICATION_KINDS
from app.services.notifications.format_notification_message import format_notification_message


def test_fills_the_template_with_the_details():
    message = format_notification_message("payment_confirmed", {"credits": 40, "amount": "$5.00"})

    assert message == "Payment of $5.00 confirmed: 40 credits added."


def test_an_unknown_kind_gives_none():
    assert format_notification_message("nope", {}) is None


def test_a_missing_detail_is_left_out_without_failing():
    assert format_notification_message("credits_low", {}) == "You have credits left."


def test_braces_in_a_value_stay_plain_text():
    message = format_notification_message(
        "evaluation_completed", {"job": "Dev {x} {0}", "verdict": "smash"}
    )

    assert "Dev {x} {0}" in message


def test_line_breaks_are_removed_and_long_values_are_cut():
    message = format_notification_message(
        "evaluation_completed", {"job": "a\nb" + "x" * 200, "verdict": "pass"}
    )

    assert "\n" not in message and "x" * 81 not in message


def test_every_kind_has_a_known_importance_and_a_template_that_formats_without_details():
    for kind, spec in NOTIFICATION_KINDS.items():
        assert spec.importance in ("info", "success", "warning")
        assert format_notification_message(kind, {})
