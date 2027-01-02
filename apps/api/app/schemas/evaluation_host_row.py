from pydantic import BaseModel


class EvaluationHostRow(BaseModel):
    host: str | None = None
