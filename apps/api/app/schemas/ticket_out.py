from pydantic import BaseModel, Field


class TicketOut(BaseModel):
    reference: str
    help_type: str
    category: str
    urgency: str
    subject: str
    message: str
    status: str = Field(description="open, answered, or closed")
    reply: str | None = Field(description="Support's answer, when there is one")
    screenshot_name: str | None
    created_at: str | None
