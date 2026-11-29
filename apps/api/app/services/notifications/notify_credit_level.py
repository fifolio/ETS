from datetime import datetime

from app.constants.notifications import LOW_CREDITS_THRESHOLD
from app.services.notifications.notify_user import notify_user


def notify_credit_level(user_id: str, remaining: int, now: datetime) -> None:
    """Warn when credits get low or run out, at most once a month for each."""
    month = f"{now:%Y-%m}"
    if remaining <= 0:
        notify_user(user_id, "credits_out", None, f"credits-out:{user_id}:{month}")
    elif remaining <= LOW_CREDITS_THRESHOLD:
        notify_user(
            user_id, "credits_low", {"remaining": remaining}, f"credits-low:{user_id}:{month}"
        )
