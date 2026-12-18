from pydantic import Field

from app.schemas.extension_token_out import ExtensionTokenOut


class ExtensionLoginOut(ExtensionTokenOut):
    session_secret: str = Field(
        description="Keep it private. Send it in the X-ETS-Session header to get new tokens"
    )