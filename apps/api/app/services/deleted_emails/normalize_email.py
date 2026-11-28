from app.constants.deleted_emails import GMAIL_DOMAINS


def normalize_email(email: str) -> str:
    """The same person's addresses become one: no case, no +tag, and no dots at Gmail."""
    cleaned = email.strip().lower()
    if "@" not in cleaned:
        return cleaned
    local, _, domain = cleaned.rpartition("@")
    base = local.split("+", 1)[0] or local
    if domain in GMAIL_DOMAINS:
        base = base.replace(".", "") or base
        domain = "gmail.com"
    return f"{base}@{domain}"
