from pydantic import BaseModel, Field


class TicketReceipt(BaseModel):
    reference: str = Field(description="Quote it when you contact us, for example HT-7K3M9Q")
    status: str
    email: str = Field(description="The address we will reply to")
