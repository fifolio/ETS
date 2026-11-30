from types import SimpleNamespace

import app.services.help.list_user_tickets as module


class FakeTables:
    def __init__(self, rows):
        self.rows = rows
        self.queries = None

    def list_rows(self, **kwargs):
        self.queries = kwargs["queries"]
        return SimpleNamespace(rows=self.rows)


def row(status="open", reply=None):
    data = SimpleNamespace(
        reference="HT-AAAAAA",
        helpType="problem",
        category="billing",
        urgency="high",
        subject="s",
        message="m",
        status=status,
        staffReply=reply,
        attachmentName="shot.png",
    )
    return SimpleNamespace(id="r", data=data, created_at="2026-12-01T10:00:00+00:00")


def test_maps_the_tickets_and_treats_a_written_answer_as_answered(monkeypatch):
    monkeypatch.setattr(
        module, "get_tables_db", lambda: FakeTables([row(), row(reply="  We fixed it.  ")])
    )

    tickets = module.list_user_tickets("user-1")

    assert [(t.reference, t.status, t.reply) for t in tickets] == [
        ("HT-AAAAAA", "open", None),
        ("HT-AAAAAA", "answered", "We fixed it."),
    ]
    assert (tickets[0].screenshot_name, tickets[0].created_at) == (
        "shot.png",
        "2026-12-01T10:00:00+00:00",
    )


def test_asks_for_this_users_newest_twenty(monkeypatch):
    tables = FakeTables([])
    monkeypatch.setattr(module, "get_tables_db", lambda: tables)

    module.list_user_tickets("user-1")

    joined = " ".join(tables.queries)
    assert "user-1" in joined and "$createdAt" in joined and "20" in joined
