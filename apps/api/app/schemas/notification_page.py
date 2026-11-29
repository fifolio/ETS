from pydantic import BaseModel, Field

from app.schemas.notification_out import NotificationOut


class NotificationPage(BaseModel):
    items: list[NotificationOut]
    next_cursor: str | None = Field(description="Pass it as ?cursor= to get older notifications")
