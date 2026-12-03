from types import SimpleNamespace

import app.services.catalog.list_industry_jobs as module


def row(row_id, name, rate, **localized_names):
    return SimpleNamespace(
        id=row_id,
        data=SimpleNamespace(
            name=name,
            hourlyRateUsd=rate,
            **{f"name{language.title()}": value for language, value in localized_names.items()},
        ),
    )


def test_lists_jobs_sorted_by_name_with_their_rates(monkeypatch):
    rows = [
        row("2", "Financial Analyst", 45.0, fr="Analyste financier", es="Analista financiero"),
        row("1", "Accountant", 38.0),
    ]
    monkeypatch.setattr(module, "iter_table_rows", lambda table_id, model, queries=None: iter(rows))

    result = module.list_industry_jobs("accounting-finance")

    assert [
        (job.id, job.name, job.localized_names, job.hourly_rate_usd) for job in result
    ] == [
        ("1", "Accountant", {}, 38.0),
        (
            "2",
            "Financial Analyst",
            {"fr": "Analyste financier", "es": "Analista financiero"},
            45.0,
        ),
    ]


def test_asks_only_for_the_jobs_of_the_given_industry(monkeypatch):
    seen = {}

    def fake_iter(table_id, model, queries=None):
        seen["queries"] = queries
        return iter([])

    monkeypatch.setattr(module, "iter_table_rows", fake_iter)

    module.list_industry_jobs("accounting-finance")

    assert "industryId" in seen["queries"][0]
    assert "accounting-finance" in seen["queries"][0]
