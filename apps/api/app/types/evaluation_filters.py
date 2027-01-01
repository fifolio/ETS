from typing import Literal

VerdictFilter = Literal["all", "smash", "pass"]
ActionFilter = Literal["all", "applied", "skipped", "none"]
PeriodFilter = Literal["7d", "30d", "90d", "all"]
EvaluationAction = Literal["applied", "skipped"]
