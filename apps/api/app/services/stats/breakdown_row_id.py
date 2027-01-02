from hashlib import sha1


def breakdown_row_id(kind: str, name: str) -> str:
    """A safe, stable row id. Hosts have dots and can be long, and Appwrite ids are strict."""
    return f"{kind[0]}_{sha1(name.encode()).hexdigest()[:20]}"
