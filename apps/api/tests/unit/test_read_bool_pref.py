from app.services.profile.read_bool_pref import read_bool_pref


def test_a_real_boolean_is_kept():
    assert read_bool_pref(True) is True
    assert read_bool_pref(False) is False


def test_yes_like_text_is_true():
    assert read_bool_pref("Yes") is True
    assert read_bool_pref("true") is True


def test_no_like_text_is_false():
    assert read_bool_pref("no") is False
    assert read_bool_pref(" FALSE ") is False


def test_anything_else_means_not_set():
    assert read_bool_pref(None) is None
    assert read_bool_pref("maybe") is None
    assert read_bool_pref(5) is None
