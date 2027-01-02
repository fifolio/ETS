from collections import Counter

from app.services.stats import read_user_share as module


def test_a_read_failure_gives_an_empty_share_instead_of_an_error(monkeypatch):
    def boom(*a, **k):
        raise RuntimeError("appwrite is down")

    monkeypatch.setattr(module, "read_usage_row", boom)
    monkeypatch.setattr(module, "tally_user_boards", boom)
    share = module.read_user_share("u1")
    assert share.usage is None and share.boards == Counter()
