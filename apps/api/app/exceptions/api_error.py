from fastapi import HTTPException

from app.schemas.error_code import ErrorCode


class ApiError(HTTPException):
    """An HTTP error that also carries a machine-readable code."""

    def __init__(self, status_code: int, detail: str, code: ErrorCode) -> None:
        super().__init__(status_code=status_code, detail=detail)
        self.code = code