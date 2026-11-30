from datetime import datetime, timedelta

from app.exceptions.account_event_refused_error import AccountEventRefusedError
from app.services.account.get_password_update import get_password_update
from app.services.notifications.notify_user import notify_user
from app.types.authenticated_user import AuthenticatedUser

RECENT_PASSWORD_CHANGE = timedelta(minutes=10)


def report_account_event(user: AuthenticatedUser, event: str, now: datetime) -> bool:
    """Announce an account change the browser reported, after checking it really happened."""
    if event == "email_verified":
        if not user.email_verified:
            raise AccountEventRefusedError("Your email isn't verified yet.")
        return notify_user(user.id, "email_verified", None, f"email-verified:{user.id}")

    if event == "password_changed":
        changed = get_password_update(user.id)
        if changed is None or now - changed > RECENT_PASSWORD_CHANGE:
            raise AccountEventRefusedError("No recent password change was found.")
        return notify_user(
            user.id, "password_changed", None, f"password-changed:{user.id}:{changed.isoformat()}"
        )

    raise AccountEventRefusedError("Unknown account event.", 422)
