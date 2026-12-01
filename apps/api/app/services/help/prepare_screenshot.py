import re

from app.constants.help import SCREENSHOT_MAX_BYTES
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.detect_screenshot_type import detect_screenshot_type
from app.types.screenshot import Screenshot, ScreenshotUpload

UNSAFE = re.compile(r"[^A-Za-z0-9._-]+")


def prepare_screenshot(upload: ScreenshotUpload | None) -> Screenshot | None:
    """A checked, safely named image, or None when no file was sent."""
    if upload is None or not upload.data:
        return None
    if len(upload.data) > SCREENSHOT_MAX_BYTES:
        raise HelpTicketRefusedError("The attached image is larger than 3 MB.", 413)
    detected = detect_screenshot_type(upload.data)
    if detected is None:
        raise HelpTicketRefusedError("The attached image must be a PNG, JPEG, or WebP image.")
    mime, extension = detected

    base = upload.filename.replace("\\", "/").rsplit("/", 1)[-1]
    stem = UNSAFE.sub("-", base.rsplit(".", 1)[0]).strip(".-")[:60] or "screenshot"
    return Screenshot(f"{stem}.{extension}", mime, upload.data)
