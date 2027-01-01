from datetime import UTC, datetime, timedelta

from appwrite.query import Query

from app.services.analytics.build_analytics_queries import COLUMNS, build_analytics_queries

NOW = datetime(2026, 12, 31, 12, 0, tzinfo=UTC)


def test_all_time_has_no_date_filter():
    assert build_analytics_queries("u1", "all", NOW) == [
        Query.equal("userId", "u1"),
        Query.order_desc("$createdAt"),
        Query.select(COLUMNS),
    ]


def test_a_period_counts_back_from_now():
    since = (NOW - timedelta(days=7)).isoformat()
    assert Query.greater_than_equal("$createdAt", since) in build_analytics_queries("u1", "7d", NOW)


def test_reads_only_the_columns_it_sums():
    assert set(COLUMNS) == {"score", "matchRatio", "action", "minutesSaved", "cashEquivalent"}
