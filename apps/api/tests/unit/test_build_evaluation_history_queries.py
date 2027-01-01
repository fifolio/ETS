from datetime import UTC, datetime, timedelta

from appwrite.query import Query

from app.services.evaluations.build_evaluation_history_queries import (
    build_evaluation_history_queries,
)

NOW = datetime(2026, 12, 31, 12, 0, tzinfo=UTC)


def build(**changes):
    args = {
        "user_id": "u1", "page": 1, "verdict": "all", "action": "all",
        "period": "all", "board": None, "search": None, "now": NOW,
    }
    return build_evaluation_history_queries(**{**args, **changes})


def test_no_filters_lists_the_users_newest_first_ten_at_a_time():
    assert build() == [
        Query.equal("userId", "u1"),
        Query.order_desc("$createdAt"),
        Query.limit(10),
        Query.offset(0),
    ]


def test_the_page_moves_the_offset():
    assert Query.offset(20) in build(page=3)


def test_verdict_and_action_filters():
    queries = build(verdict="smash", action="applied")
    assert Query.equal("verdict", "smash") in queries
    assert Query.equal("action", "applied") in queries


def test_none_means_the_user_did_not_act():
    queries = build(action="none")
    assert Query.is_null("action") in queries
    assert Query.equal("action", "none") not in queries


def test_the_period_is_counted_back_from_now():
    since = (NOW - timedelta(days=30)).isoformat()
    assert Query.greater_than_equal("$createdAt", since) in build(period="30d")


def test_board_and_title_search():
    queries = build(board="bayt.com", search="data engineer")
    assert Query.equal("host", "bayt.com") in queries
    assert Query.search("jobTitle", "data engineer") in queries
