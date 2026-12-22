from app.constants.account import PLAN_LABELS
from app.services.appwrite.get_users import get_users


def add_user_label(user_id: str, current_labels: list[str], label: str) -> None:
    """Add a label, keeping the existing ones (Appwrite replaces the whole list)."""
    other_labels = [item for item in current_labels if item not in PLAN_LABELS]
    if label not in PLAN_LABELS:
        other_labels.append(label)
    labels = list(
        dict.fromkeys([*other_labels, *(item for item in current_labels if item in PLAN_LABELS)])
    )
    if label in PLAN_LABELS:
        labels = list(dict.fromkeys([*labels, label]))
    get_users().update_labels(user_id=user_id, labels=labels)
