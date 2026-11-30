from typing import Literal

from pydantic import BaseModel


class AccountEventRequest(BaseModel):
    event: Literal["email_verified", "password_changed"]
