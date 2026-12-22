def convert_from_usd(amount_usd: float, rate_from_usd: float) -> float:
    """An amount in US dollars as the same amount in another currency."""
    return round(amount_usd * rate_from_usd, 2)