import pytest
from pydantic import ValidationError

from app.schemas.preferences_update import PreferencesUpdate
from app.services.preferences.merge_prefs import merge_prefs

CURRENT = {
    "role": "developer",
    "hourlyRateUsd": 40,
    "jobId": "abc",
    "theme": "light",
    "language": "en",
    "autoEvaluate": False,
}


def test_changes_only_what_is_sent():
    merged = merge_prefs(CURRENT, PreferencesUpdate(auto_evaluate=True))
    assert merged == {**CURRENT, "autoEvaluate": True}


def test_keeps_prefs_it_does_not_manage():
    merged = merge_prefs(CURRENT, PreferencesUpdate(theme="dark", language="fr"))
    assert merged["role"] == "developer"
    assert merged["hourlyRateUsd"] == 40
    assert merged["jobId"] == "abc"
    assert merged["theme"] == "dark"
    assert merged["language"] == "fr"


def test_false_is_a_value_not_a_missing_field():
    merged = merge_prefs({**CURRENT, "autoEvaluate": True}, PreferencesUpdate(auto_evaluate=False))
    assert merged["autoEvaluate"] is False


def test_an_empty_update_changes_nothing_and_the_original_is_untouched():
    original = dict(CURRENT)
    assert merge_prefs(CURRENT, PreferencesUpdate()) == original
    merge_prefs(CURRENT, PreferencesUpdate(theme="dark"))
    assert CURRENT == original


@pytest.mark.parametrize("value", ["true", 1, "yes"])
def test_automatic_mode_needs_a_real_boolean(value):
    with pytest.raises(ValidationError):
        PreferencesUpdate(auto_evaluate=value)


def test_refuses_unknown_fields_and_themes():
    with pytest.raises(ValidationError):
        PreferencesUpdate(hourlyRateUsd=1)
    with pytest.raises(ValidationError):
        PreferencesUpdate(theme="blue")
