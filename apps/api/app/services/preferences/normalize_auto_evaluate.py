def normalize_auto_evaluate(value: object) -> bool:
    """Only a real True turns automatic evaluation on: anything else means manual.

    Strict on purpose: automatic mode spends credits, so a stray "true" string or 1
    must never enable it.
    """
    return value is True