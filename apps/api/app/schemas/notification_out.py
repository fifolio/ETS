from pydantic import BaseModel, Field


class NotificationOut(BaseModel):
    id: str
    kind: str = Field(description="Decides the icon, for example payment_confirmed")
    message: str = Field(description="Plain text, no links")
    importance: str = Field(description="info, success, or warning")
    is_read: bool
    created_at: str | None
