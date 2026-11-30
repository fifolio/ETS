def get_effective_status(status: str, reply: str | None) -> str:
    """An answer you only wrote (without changing the status) still counts as answered."""
    if status == "open" and reply and reply.strip():
        return "answered"
    return status if status in ("open", "answered", "closed") else "open"
