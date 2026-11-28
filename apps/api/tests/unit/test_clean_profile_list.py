from app.services.profile.clean_profile_list import clean_profile_list


def test_cleans_every_item():
    assert clean_profile_list(["Paris", " Berlin "]) == ["Paris", "Berlin"]


def test_a_comma_separated_text_is_split():
    assert clean_profile_list("Paris, Berlin ,Tunis") == ["Paris", "Berlin", "Tunis"]


def test_duplicates_are_removed_keeping_the_order():
    assert clean_profile_list(["Paris", "Paris", "Berlin"]) == ["Paris", "Berlin"]


def test_unusable_items_are_dropped():
    assert clean_profile_list(["Paris", None, True, ""]) == ["Paris"]


def test_a_long_list_is_cut_to_eight_items():
    assert len(clean_profile_list([f"City {i}" for i in range(12)])) == 8


def test_anything_else_gives_an_empty_list():
    assert clean_profile_list(None) == []
    assert clean_profile_list(5) == []
