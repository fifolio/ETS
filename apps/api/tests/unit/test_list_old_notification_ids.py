from datetime import UTC, datetime, timedelta
from types import SimpleNamespace

import app.services.notifications.list_old_notification_ids as module

NOW = datetime(2027, 3, 1, tzinfo=UTC)


def test_lists_the_ids_older_than_the_retention_period(monkeypatch):
    seen = {}

    def fake_iter(table_id, model, queries):
        seen["queries"] = " ".join(queries)
        return [SimpleNamespace(id="n1"), SimpleNamespace(id="n2")]

    monkeypatch.setattr(module, "iter_table_rows", fake_iter)

    assert module.list_old_notification_ids(NOW) == ["n1", "n2"]
    assert (NOW - timedelta(days=90)).isoformat() in seen["queries"]
