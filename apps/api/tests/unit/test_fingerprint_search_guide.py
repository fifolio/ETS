from app.services.search_guide.fingerprint_search_guide import fingerprint_search_guide


def test_same_cv_and_preferences_give_the_same_fingerprint():
    assert fingerprint_search_guide("my cv", "- Target role: Teacher") == fingerprint_search_guide(
        "my cv", "- Target role: Teacher"
    )


def test_surrounding_spaces_do_not_change_it():
    assert fingerprint_search_guide(" my cv\n", "prefs ") == fingerprint_search_guide("my cv", "prefs")


def test_a_new_cv_changes_it():
    assert fingerprint_search_guide("cv one", "prefs") != fingerprint_search_guide("cv two", "prefs")


def test_new_preferences_change_it():
    assert fingerprint_search_guide("cv", "- Target role: Teacher") != fingerprint_search_guide(
        "cv", "- Target role: Engineer"
    )


def test_text_cannot_slide_from_one_part_to_the_other():
    assert fingerprint_search_guide("ab", "c") != fingerprint_search_guide("a", "bc")
