from pydantic import BaseModel, Field


class ErrorResponse(BaseModel):
    detail: str = Field(description="Human-readable error message")
    code: str | None = Field(
        default=None,
        description=(
            "Machine-readable reason, for clients that must tell apart errors with the same status"
        ),
    )
