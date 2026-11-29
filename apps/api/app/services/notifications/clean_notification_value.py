import re

from app.constants.notifications import MAX_NOTIFICATION_VALUE_LENGTH

CONTROL_CHARACTERS = re.compile(r"[\x00-\x1f\x7f]+")


def clean_notification_value(value: object) -> str:
    """A detail as safe single-line text of limited length."""
    text = " ".join(CONTROL_CHARACTERS.sub(" ", str(value)).split())
    return text[:MAX_NOTIFICATION_VALUE_LENGTH]
