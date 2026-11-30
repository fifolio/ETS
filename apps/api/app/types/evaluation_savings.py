from dataclasses import dataclass


@dataclass(frozen=True)
class EvaluationSavings:
    minutes: float
    cash: float
