from appwrite.exception import AppwriteException

from app.services.stats.record_site_usage import record_site_usage
from app.services.usage.create_usage_row import create_usage_row
from app.services.usage.increment_usage import increment_usage
from app.types.evaluation_savings import EvaluationSavings


def record_evaluation_usage(user_id: str, words: int, savings: EvaluationSavings) -> None:
    """Count an evaluation and create the user's usage row on the first evaluation.

    The public totals follow: a first evaluation also adds a seeker.
    """
    new_user = False
    try:
        increment_usage(user_id, words, savings)
    except AppwriteException as exc:
        if exc.code != 404:
            raise
        try:
            create_usage_row(user_id, words, savings)
            new_user = True
        except AppwriteException as create_exc:
            if create_exc.code != 409:
                raise
            increment_usage(user_id, words, savings)  # another request created the row first
    record_site_usage(savings, new_user)
