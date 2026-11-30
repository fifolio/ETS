from dataclasses import dataclass


@dataclass(frozen=True)
class FeedbackMetrics:
    evaluations: int
    words: int
    minutes_saved: float
