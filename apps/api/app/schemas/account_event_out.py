from pydantic import BaseModel, Field


class AccountEventOut(BaseModel):
    created: bool = Field(description="False when this change was already announced")
