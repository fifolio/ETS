import app.services.notifications.notify_user as module


def install(monkeypatch, result=True, error=None):
    created = []

    def create(*args):
        if error:
            raise error
        created.append(args)
        return result

    monkeypatch.setattr(module, "create_notification_row", create)
    return created


def test_creates_the_notification_with_its_message_importance_and_key(monkeypatch):
    created = install(monkeypatch)

    module.notify_user(
        "user-1", "payment_confirmed", {"credits": 40, "amount": "$5.00"}, "payment:pay_1"
    )

    assert created == [
        (
            "user-1",
            "payment_confirmed",
            "success",
            "Payment of $5.00 confirmed: 40 credits added.",
            "payment:pay_1",
        )
    ]


def test_a_notification_without_details_or_a_key_works(monkeypatch):
    created = install(monkeypatch)

    module.notify_user("user-1", "cv_uploaded")

    assert created == [("user-1", "cv_uploaded", "success", "Your CV was uploaded.", None)]


def test_an_unknown_kind_creates_nothing_and_is_logged(monkeypatch, caplog):
    created = install(monkeypatch)

    module.notify_user("user-1", "nope")

    assert created == [] and "Unknown notification kind" in caplog.text


def test_a_repeated_key_is_not_an_error(monkeypatch):
    install(monkeypatch, result=False)

    module.notify_user("user-1", "cv_uploaded", None, "key-1")


def test_a_failure_is_logged_and_never_raised(monkeypatch, caplog):
    install(monkeypatch, error=RuntimeError("table down"))

    module.notify_user("user-1", "cv_uploaded")

    assert "Could not create the cv_uploaded notification" in caplog.text
