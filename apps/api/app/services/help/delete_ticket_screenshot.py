from appwrite.exception import AppwriteException

from app.core.config import settings
from app.services.appwrite.get_storage import get_storage


def delete_ticket_screenshot(file_id: str) -> None:
    """Remove a stored image. One that is already gone is fine."""
    try:
        get_storage().delete_file(bucket_id=settings.appwrite_help_bucket_id, file_id=file_id)
    except AppwriteException as exc:
        if exc.code != 404:
            raise
