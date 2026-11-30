import secrets

from app.constants.help import REFERENCE_ALPHABET, REFERENCE_LENGTH, REFERENCE_PREFIX


def generate_ticket_reference() -> str:
    code = "".join(secrets.choice(REFERENCE_ALPHABET) for _ in range(REFERENCE_LENGTH))
    return f"{REFERENCE_PREFIX}{code}"
