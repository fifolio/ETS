from typing import Annotated

from fastapi import Depends

from app.dependencies.get_current_user import get_current_user
from app.exceptions.api_error import ApiError
from app.schemas.error_code import ErrorCode
from app.types.authenticated_user import AuthenticatedUser


def require_verified_user(
    user: Annotated[AuthenticatedUser, Depends(get_current_user)],
) -> AuthenticatedUser:
    if not user.email_verified:
        raise ApiError(403, "Verify your email first.", ErrorCode.EMAIL_NOT_VERIFIED)
    return user