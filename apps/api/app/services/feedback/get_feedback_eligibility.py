from datetime import datetime

from app.constants.account import FEEDBACK_DONE_LABEL
from app.core.config import settings
from app.schemas.feedback_eligibility import FeedbackEligibility
from app.services.feedback.count_evaluations_up_to import count_evaluations_up_to
from app.services.feedback.is_trial_over import is_trial_over
from app.types.authenticated_user import AuthenticatedUser


def get_feedback_eligibility(user: AuthenticatedUser, now: datetime) -> FeedbackEligibility:
    already_submitted = FEEDBACK_DONE_LABEL in user.labels
    trial_over = is_trial_over(user.registered_at, now)
    enough_evaluations = (
        count_evaluations_up_to(user.id, settings.feedback_min_evaluations)
        >= settings.feedback_min_evaluations
    )
    return FeedbackEligibility(
        eligible=trial_over and enough_evaluations and not already_submitted,
        trial_over=trial_over,
        enough_evaluations=enough_evaluations,
        already_submitted=already_submitted,
    )
