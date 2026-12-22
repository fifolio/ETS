from datetime import datetime, timedelta


def start_of_local_day(now_utc: datetime, tz_offset_minutes: int) -> datetime:
    """The UTC moment when the user's current local day began."""
    offset = timedelta(minutes=tz_offset_minutes)
    local = now_utc - offset
    midnight = local.replace(hour=0, minute=0, second=0, microsecond=0)
    return midnight + offset
