from types import SimpleNamespace

import app.services.account.set_user_plan as module


class FakeUsers:
    def __init__(self, labels):
        self.labels = labels
        self.updates = []

    def get(self, user_id):
        return SimpleNamespace(labels=self.labels)

    def update_labels(self, user_id, labels):
        self.updates.append((user_id, labels))


def test_sets_the_plan_label_and_keeps_the_other_labels(monkeypatch):
    users = FakeUsers(["cvdone", "feedbackdone"])
    monkeypatch.setattr(module, "get_users", lambda: users)

    module.set_user_plan("user-1", "careershift")

    assert users.updates == [("user-1", ["cvdone", "feedbackdone", "careershift"])]


def test_going_back_to_students_removes_the_plan_label(monkeypatch):
    users = FakeUsers(["urgent", "cvdone"])
    monkeypatch.setattr(module, "get_users", lambda: users)

    module.set_user_plan("user-1", "students")

    assert users.updates == [("user-1", ["cvdone"])]
