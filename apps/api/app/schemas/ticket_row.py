from pydantic import BaseModel


class TicketRow(BaseModel):
    userId: str = ""
    reference: str = ""
    email: str = ""
    helpType: str = ""
    category: str = ""
    urgency: str = "normal"
    subject: str = ""
    message: str = ""
    status: str = "open"
    staffReply: str | None = None
    notifiedStatus: str = "open"
    isSettled: bool = False
    attachmentFileId: str | None = None
    attachmentName: str | None = None
