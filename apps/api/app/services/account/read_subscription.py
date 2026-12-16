from app.constants.account import DEFAULT_SUBSCRIPTION, PLAN_LABELS


def read_subscription(labels: list[str]) -> str:
    """The highest plan found in the user's labels, or the default plan."""
    normalized_labels = [
        "careershift" if label == "nextmove" else "students" if label == "explore" else label
        for label in labels
    ]
    for plan in reversed(PLAN_LABELS):
        if plan in normalized_labels:
            return plan
    return DEFAULT_SUBSCRIPTION
