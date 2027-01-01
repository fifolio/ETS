from app.services.analytics.to_analytics_out import to_analytics_out
from app.types.analytics_totals import AnalyticsTotals


def make(**changes):
    return to_analytics_out(AnalyticsTotals(**changes), "30d", 12.345, "usd", "$")


def test_the_five_numbers():
    out = make(
        evaluations=4, score_sum=250, ratio_sum=1.0, ratio_count=4, actioned=1, minutes=125.04
    )
    assert out.jobs_analyzed == 4
    assert out.skill_match_percent == 25.0
    assert out.actioned_rate_percent == 25.0
    assert out.minutes_saved == 125.0
    assert out.cash_saved == 12.35
    assert out.average_score == 62.5


def test_no_data_gives_nulls_not_zero_percent():
    out = make()
    assert out.jobs_analyzed == 0
    assert out.skill_match_percent is None
    assert out.actioned_rate_percent is None
    assert out.average_score is None


def test_jobs_without_skills_do_not_pull_the_match_down():
    out = make(evaluations=3, score_sum=150, ratio_sum=1.0, ratio_count=2)
    assert out.skill_match_percent == 50.0


def test_carries_the_currency_and_the_period():
    out = to_analytics_out(AnalyticsTotals(), "7d", 0.0, "eur", "€")
    assert (out.period, out.currency, out.currency_symbol) == ("7d", "eur", "€")
