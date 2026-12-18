from typing import Annotated

from fastapi import Header, HTTPException

from app.constants.extension_auth import SESSION_HEADER

ExtensionSessionHeader = Annotated[str | None, Header(alias=SESSION_HEADER, max_length=512)]


def require_session_secret(value: str | None) -> str:
    if not value:
        raise HTTPException(status_code=401, detail="Log in again.")
    return value