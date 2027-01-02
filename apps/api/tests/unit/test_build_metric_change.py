from app.services.stats.build_metric_change import build_metric_change


def test_growth_and_percent():
    change = build_metric_change(110, 100, 0)
    assert (change.amount, change.percent) == (10, 10.0)


def test_no_percent_from_a_zero_start():
    change = build_metric_change(5, 0, 0)
    assert (change.amount, change.percent) == (5, None)


def test_a_shrinking_total_is_negative():
    assert build_metric_change(90, 100, 0).percent == -10.0


def test_rounds_to_the_given_decimals():
    assert build_metric_change(1.2345, 1.0, 2).amount == 0.23
