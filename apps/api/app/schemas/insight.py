from pydantic import BaseModel, Field


class Insight(BaseModel):
    title: str = Field(description="Three to six words")
    detail: str = Field(description="One short sentence that points to the evidence")