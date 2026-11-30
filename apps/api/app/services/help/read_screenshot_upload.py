from fastapi import UploadFile

from app.constants.help import SCREENSHOT_MAX_BYTES
from app.types.screenshot import ScreenshotUpload


def read_screenshot_upload(file: UploadFile | None) -> ScreenshotUpload | None:
    """Reads at most one byte over the limit, so a huge file is refused without loading it all."""
    if file is None or not file.filename:
        return None
    return ScreenshotUpload(file.filename, file.file.read(SCREENSHOT_MAX_BYTES + 1))
