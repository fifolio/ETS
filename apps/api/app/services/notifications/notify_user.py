import logging
from typing import Any

from app.constants.notifications import NOTIFICATION_KINDS
from app.services.notifications.create_notification_row import create_notification_row
from app.services.notifications.format_notification_message import format_notification_message

logger = logging.getLogger(__name__)


def notify_user(
    user_id: str,
    kind: str,
    details: dict[str, Any] | None = None,
    dedupe_key: str | None = None,
    *,
    raise_on_failure: bool = False,
) -> bool:
    """Tell the user something happened. Returns True when a notification was created.

    By default, this is best effort and never raises. When `raise_on_failure` is true, failures
    propagate so callers can retry them. The same dedupe key never notifies twice.
    """
    try:
        message = format_notification_message(kind, details or {})
        if message is None:
            if raise_on_failure:
                raise ValueError(f"Unknown notification kind: {kind}")
            logger.error("Unknown notification kind: %s", kind)
            return False
        return create_notification_row(
            user_id, kind, NOTIFICATION_KINDS[kind].importance, message, dedupe_key
        )
    except Exception:
        if raise_on_failure:
            raise
        logger.exception("Could not create the %s notification for user %s", kind, user_id)
        return False
