from pydantic import BaseModel


class DeletedEmailRow(BaseModel):
    nextCreditsAt: str | None = None
    deletedAt: str | None = None
    deletionCount: int = 1
