from urllib.parse import urlsplit

from app.constants.page_report import MAX_PAGE_PATH
from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError


def clean_page_address(value: str) -> str:
    """The page address without its query string and hash, which can carry personal tokens."""
    try:
        parts = urlsplit(value.strip())
    except ValueError as exc:
        raise HelpTicketRefusedError("The page address isn't valid.") from exc
    if parts.scheme not in ("http", "https") or not parts.hostname:
        raise HelpTicketRefusedError("The page address isn't valid.")
    host = parts.hostname.lower()
    if parts.port:
        host = f"{host}:{parts.port}"
    path = "".join(ch for ch in parts.path if ch.isprintable() and not ch.isspace())
    return f"{parts.scheme}://{host}{path[:MAX_PAGE_PATH]}"
