from typing import Any

from app.constants.notifications import MAX_NOTIFICATION_MESSAGE_LENGTH, NOTIFICATION_KINDS
from app.services.notifications.clean_notification_value import clean_notification_value


class _Details(dict):
    def __missing__(self, key: str) -> str:
        return ""  # a missing detail is left out instead of failing


def format_notification_message(kind: str, details: dict[str, Any]) -> str | None:
    """The message for an event, or None for a kind we don't know."""
    spec = NOTIFICATION_KINDS.get(kind)
    if spec is None:
        return None
    values = _Details({key: clean_notification_value(value) for key, value in details.items()})
    # Only OUR template is formatted: the values are data, so braces in them stay text.
    message = " ".join(spec.template.format_map(values).split())
    return message[:MAX_NOTIFICATION_MESSAGE_LENGTH]
