from datetime import datetime, timedelta


def day_key(moment: datetime) -> str:
    """The UTC day of a moment, like 2026-12-31. It is also the snapshot's row id."""
    return moment.date().isoformat()


def previous_day_key(moment: datetime) -> str:
    return day_key(moment - timedelta(days=1))
