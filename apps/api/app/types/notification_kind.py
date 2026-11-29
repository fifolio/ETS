from dataclasses import dataclass


@dataclass(frozen=True)
class NotificationKind:
    importance: str  # info, success, or warning
    template: str  # filled with the details of the event; plain text, never a link
