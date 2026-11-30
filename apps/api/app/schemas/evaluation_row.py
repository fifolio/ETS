from pydantic import BaseModel


class EvaluationRow(BaseModel):
    resultJson: str | None = None
