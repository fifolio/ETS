from app.constants.credits import CREDITS_PER_EVALUATION
from app.constants.time_saved import MINUTES_SAVED_PER_EVALUATION
from app.schemas.time_saved_config_out import TimeSavedConfigOut


def get_time_saved_config() -> TimeSavedConfigOut:
    return TimeSavedConfigOut(
        minutes_per_evaluation=MINUTES_SAVED_PER_EVALUATION,
        credits_per_evaluation=CREDITS_PER_EVALUATION,
    )
