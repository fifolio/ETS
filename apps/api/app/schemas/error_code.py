from enum import StrEnum


class ErrorCode(StrEnum):
    EMAIL_NOT_VERIFIED = "email_not_verified"
    CV_MISSING = "cv_missing"
    EXTENSION_REMOVED = "extension_removed"
    JOB_BOARD_NOT_ENABLED = "job_board_not_enabled"
    OUT_OF_CREDITS = "out_of_credits"
    AI_UNAVAILABLE = "ai_unavailable"
    AI_FAILED = "ai_failed"