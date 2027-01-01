from appwrite.id import ID

from app.core.config import settings
from app.schemas.match_result import MatchResult
from app.services.appwrite.get_tables_db import get_tables_db
from app.services.evaluations.compute_match_ratio import compute_match_ratio
from app.services.evaluations.host_of_url import host_of_url
from app.types.evaluation_savings import EvaluationSavings


def save_evaluation(
    user_id: str,
    result: MatchResult,
    job_url: str | None,
    job_title: str | None,
    word_count: int,
    savings: EvaluationSavings,
    url_hash: str | None,
) -> None:
    get_tables_db().create_row(
        database_id=settings.appwrite_database_id,
        table_id=settings.appwrite_evaluations_table_id,
        row_id=ID.unique(),
        data={
            "userId": user_id,
            "jobUrl": job_url,
            "jobTitle": job_title,
            "verdict": result.verdict.value,
            "score": result.score,
            "resultJson": result.model_dump_json(),
            "wordCount": word_count,
            "minutesSaved": savings.minutes,
            "cashEquivalent": savings.cash,
            "urlHash": url_hash,
            "host": host_of_url(job_url),
            "matchRatio": compute_match_ratio(result),
        },
    )
