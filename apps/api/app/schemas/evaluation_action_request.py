from pydantic import BaseModel, ConfigDict, Field

from app.types.evaluation_filters import EvaluationAction


class EvaluationActionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    action: EvaluationAction | None = Field(
        description="applied or skipped; null clears the mark"
    )
