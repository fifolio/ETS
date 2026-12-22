from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, StrictBool


class PreferencesUpdate(BaseModel):
    """A partial update: only the fields that are sent change."""

    model_config = ConfigDict(extra="forbid")

    # StrictBool on purpose: automatic mode spends credits, so "true" or 1 must be refused.
    auto_evaluate: StrictBool | None = Field(
        default=None,
        description="Evaluate each job page by itself",
    )
    language: str | None = Field(
        default=None,
        max_length=8,
        description="A language code from GET /languages",
    )
    theme: Literal["light", "dark"] | None = None
