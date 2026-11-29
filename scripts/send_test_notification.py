import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "apps" / "api"))

from app.constants.notifications import NOTIFICATION_KINDS  # noqa: E402
from app.services.notifications.notify_user import notify_user  # noqa: E402


def main() -> None:
    if len(sys.argv) < 3 or sys.argv[2] not in NOTIFICATION_KINDS:
        sys.exit(
            "Usage: send_test_notification.py <user-id> <kind> [key=value ...]\nKinds: "
            + ", ".join(NOTIFICATION_KINDS)
        )
    details = dict(item.split("=", 1) for item in sys.argv[3:] if "=" in item)
    notify_user(sys.argv[1], sys.argv[2], details)
    print("Done (it is logged when it fails).")


if __name__ == "__main__":
    main()
