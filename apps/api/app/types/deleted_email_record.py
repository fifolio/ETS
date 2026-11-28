from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class DeletedEmailRecord:
    email_hash: str
    next_credits_at: datetime  # when that account's credits would next have come
    deletion_count: int
