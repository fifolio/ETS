from datetime import datetime


def format_notification_date(value: datetime) -> str:
    return f"{value:%b} {value.day}, {value.year}"
