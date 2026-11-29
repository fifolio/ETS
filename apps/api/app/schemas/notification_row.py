from pydantic import BaseModel


class NotificationRow(BaseModel):
    userId: str = ""
    kind: str = ""
    message: str = ""
    importance: str = "info"
    isRead: bool = False
    dedupeKey: str | None = None
