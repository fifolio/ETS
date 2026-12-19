from fastapi import Request
from fastapi.responses import JSONResponse

from app.exceptions.api_error import ApiError


async def api_error_handler(request: Request, exc: ApiError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "code": exc.code.value},
        headers=exc.headers,
    )