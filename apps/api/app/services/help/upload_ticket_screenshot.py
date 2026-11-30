from appwrite.id import ID
from appwrite.input_file import InputFile

from app.core.config import settings
from app.services.appwrite.get_storage import get_storage
from app.types.screenshot import Screenshot


def upload_ticket_screenshot(screenshot: Screenshot, reference: str) -> str:
    """Store the image in the private bucket, named after the ticket. Returns the file ID."""
    file_id = ID.unique()
    get_storage().create_file(
        bucket_id=settings.appwrite_help_bucket_id,
        file_id=file_id,
        file=InputFile.from_bytes(
            screenshot.data, f"{reference}-{screenshot.name}", screenshot.mime
        ),
    )
    return file_id
