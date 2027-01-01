from urllib.parse import urlsplit

MAX_HOST_LENGTH = 100


def host_of_url(url: str | None) -> str | None:
    """The job board's host without "www.", like bayt.com. None when there is no usable address."""
    if not url:
        return None
    try:
        host = urlsplit(url.strip()).hostname
    except ValueError:
        return None
    if not host:
        return None
    return host.lower().removeprefix("www.")[:MAX_HOST_LENGTH]
