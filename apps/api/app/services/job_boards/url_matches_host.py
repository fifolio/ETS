from urllib.parse import urlsplit


def url_matches_host(page_url: str, entry: str) -> bool:
    """True when the page is on the entry's domain or one of its subdomains.

    An entry is "domain" or "domain/path", without a scheme: "seek.com" covers au.seek.com,
    and "europa.eu/eures" covers only the pages under /eures.
    """
    try:
        page = urlsplit(page_url.strip())
        page_host = page.hostname or ""
    except ValueError:
        return False
    if page.scheme not in ("http", "https") or not page_host:
        return False

    cleaned = entry.strip().lower().removeprefix("https://").removeprefix("http://")
    host, _, path = cleaned.partition("/")
    host = host.removeprefix("www.")
    if not host or (page_host != host and not page_host.endswith(f".{host}")):
        return False

    prefix = path.strip("/")
    if not prefix:
        return True
    page_path = page.path.lower()
    return page_path == f"/{prefix}" or page_path.startswith(f"/{prefix}/")
