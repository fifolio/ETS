import pytest
from appwrite.exception import AppwriteException

from app.services.stats import add_to_counter as module


class FakeTables:
    def __init__(self, missing=False, create_conflict=False):
        self.calls = []
        self.missing = missing
        self.create_conflict = create_conflict

    def _change(self, name, **kw):
        if self.missing and not any(c[0] == "create_row" for c in self.calls):
            self.calls.append((name + "_failed",))
            raise AppwriteException("missing", 404)
        self.calls.append((name, kw["column"], kw["value"]))

    def increment_row_column(self, **kw):
        self._change("increment", **kw)

    def decrement_row_column(self, **kw):
        self._change("decrement", **kw)

    def create_row(self, **kw):
        self.calls.append(("create_row", kw["data"]))
        if self.create_conflict:
            raise AppwriteException("exists", 409)


def use(monkeypatch, tables):
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)


def test_adds_with_an_increment(monkeypatch):
    tables = FakeTables()
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "minutes", 2.5, {})
    assert tables.calls == [("increment", "minutes", 2.5)]


def test_subtracts_with_a_decrement_of_the_positive_amount(monkeypatch):
    tables = FakeTables()
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "evaluations", -4, {})
    assert tables.calls == [("decrement", "evaluations", 4)]


def test_creates_a_missing_row_then_adds(monkeypatch):
    tables = FakeTables(missing=True)
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "count", 1, {"count": 0})
    assert [c[0] for c in tables.calls] == ["increment_failed", "create_row", "increment"]


def test_a_lost_create_race_still_adds(monkeypatch):
    tables = FakeTables(missing=True, create_conflict=True)
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "count", 1, {})
    assert tables.calls[-1] == ("increment", "count", 1)


def test_never_creates_a_row_just_to_subtract(monkeypatch):
    tables = FakeTables(missing=True)
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "count", -1, {})
    assert [c[0] for c in tables.calls] == ["decrement_failed"]


def test_other_errors_are_raised(monkeypatch):
    class Broken(FakeTables):
        def increment_row_column(self, **kw):
            raise AppwriteException("boom", 500)

    use(monkeypatch, Broken())
    with pytest.raises(AppwriteException):
        module.add_to_counter("t", "r", "count", 1, {})


def test_zero_does_nothing(monkeypatch):
    tables = FakeTables()
    use(monkeypatch, tables)
    module.add_to_counter("t", "r", "cash", 0, {})
    assert tables.calls == []
