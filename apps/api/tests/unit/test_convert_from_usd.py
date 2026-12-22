from app.services.currencies.convert_from_usd import convert_from_usd


def test_us_dollars_stay_the_same():
    assert convert_from_usd(166.0, 1.0) == 166.0


def test_converts_and_rounds_to_cents():
    assert convert_from_usd(10.0, 3.1234) == 31.23
    assert convert_from_usd(0.0, 3.1) == 0.0