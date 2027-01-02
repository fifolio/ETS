from collections import Counter
from dataclasses import dataclass, field

from app.schemas.usage_row import UsageRow


@dataclass(frozen=True)
class UserShare:
    """What one user added to the public counters, read just before their data is deleted."""

    usage: UsageRow | None = None
    boards: Counter[str] = field(default_factory=Counter)
