from pydantic import BaseModel, Field


class ExtensionTokenOut(BaseModel):
    token: str = Field(description="Short-lived token for the Authorization: Bearer header")
    expires_in: int = Field(description="Seconds until the token should be replaced")