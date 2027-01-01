from types import SimpleNamespace

from app.services.analytics.summarize_evaluations import summarize_evaluations


def row(score=50.0, ratio=None, action=None, minutes=1.0, cash=0.0):
    return SimpleNamespace(
        data=SimpleNamespace(
            score=score, matchRatio=ratio, action=action, minutesSaved=minutes, cashEquivalent=cash
        )
    )


def test_no_evaluations_gives_zeros():
    totals = summarize_evaluations([])
    assert (totals.evaluations, totals.minutes, totals.cash_usd, totals.actioned) == (0, 0, 0, 0)


def test_adds_up_scores_time_and_money():
    totals = summarize_evaluations([row(80, minutes=2.5, cash=1.5), row(40, minutes=1.5, cash=0.5)])
    assert (totals.evaluations, totals.score_sum, totals.minutes, totals.cash_usd) == (2, 120, 4.0, 2.0)


def test_counts_the_jobs_the_user_acted_on():
    totals = summarize_evaluations([row(action="applied"), row(action="skipped"), row()])
    assert totals.actioned == 2


def test_a_job_without_a_match_ratio_is_left_out_of_that_average_only():
    totals = summarize_evaluations([row(ratio=0.5), row(ratio=None), row(ratio=1.0)])
    assert (totals.evaluations, totals.ratio_count, totals.ratio_sum) == (3, 2, 1.5)


def test_remembers_that_the_list_was_cut():
    assert summarize_evaluations([], truncated=True).truncated is True
