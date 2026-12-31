from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from app.constants.page_report import BOARD_ID_PATTERN, MAX_PAGE_URL, MAX_VERSION


class PageReportRequest(BaseModel):
    """What the extension sends. Only fixed fields: the ticket text is written by the API."""

    model_config = ConfigDict(extra="forbid")

    board_id: str = Field(pattern=BOARD_ID_PATTERN, description="The job board id, like bayt")
    page_url: str = Field(
        max_length=MAX_PAGE_URL,
        description="The job page address. Only the host and path are kept.",
    )
    error: Literal["cannot-read", "failed"]
    extension_version: str = Field("", max_length=MAX_VERSION)
    reloaded: bool = Field(False, description="The user reloaded the page and it failed again")
    opened_another_job: bool = Field(
        False, description="The user opened another job and came back, and it failed again"
    )
