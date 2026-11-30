from pydantic import BaseModel, Field


class TimeSavedConfigOut(BaseModel):
    minutes_per_evaluation: float = Field(description="Average reading time one evaluation saves")
    credits_per_evaluation: int = Field(description="Credits one evaluation costs")
