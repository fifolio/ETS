from typing import Literal

from pydantic import BaseModel, Field

from app.schemas.search_guide_draft import SearchGuideDraft

SearchGuideStatus = Literal["needs_cv", "needs_profile", "ready", "stale"]


class SearchGuideOut(BaseModel):
    status: SearchGuideStatus = Field(
        description=(
            "needs_cv: no CV yet. needs_profile: no target role yet. ready: the guide matches "
            "the CV and preferences. stale: the CV or preferences changed since the guide was made."
        )
    )
    guide: SearchGuideDraft | None = None
    update_cost: int = Field(description="Credits an update costs. The first guide is free.")
    generated_at: str | None = None
