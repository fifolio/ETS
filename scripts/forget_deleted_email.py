import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "apps" / "api"))

from app.core.config import settings  # noqa: E402
from app.services.appwrite.delete_row_by_id import delete_row_by_id  # noqa: E402
from app.services.deleted_emails.hash_email import hash_email  # noqa: E402


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: forget_deleted_email.py <email>")
    email_hash = hash_email(sys.argv[1])
    if email_hash is None:
        sys.exit("EMAIL_HASH_SECRET is not set.")
    delete_row_by_id(settings.appwrite_deleted_emails_table_id, email_hash)
    print(f"Forgotten (row ID {email_hash}), if it was there.")


if __name__ == "__main__":
    main()