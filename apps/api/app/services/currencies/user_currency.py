from typing import Any

from app.schemas.currency_out import CurrencyOut
from app.services.currencies.list_currencies import list_currencies
from app.services.preferences.normalize_currency import normalize_currency

US_DOLLAR = CurrencyOut(code="usd", name="US dollar", symbol="$", rate_from_usd=1.0)


def user_currency(prefs: dict[str, Any]) -> CurrencyOut:
    """The currency the user chose, or US dollars when it is unknown."""
    available = list_currencies()
    code = normalize_currency(prefs.get("currency"), {item.code for item in available})
    return next((item for item in available if item.code == code), US_DOLLAR)