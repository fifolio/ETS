import pytest

from app.services.job_boards.url_matches_host import url_matches_host


@pytest.mark.parametrize(
    ("page", "entry", "expected"),
    [
        ("https://seek.com/job/1", "seek.com", True),
        ("https://au.seek.com/jobs?jobId=1", "seek.com", True),
        ("https://www.seek.com/job/1", "seek.com", True),
        ("http://AU.Seek.com/job/1", "seek.com", True),
        ("https://www.glassdoor.fr/job-listing/x", "glassdoor.fr", True),
        ("https://seek.com.evil.io/job/1", "seek.com", False),
        ("https://notseek.com/job/1", "seek.com", False),
        ("https://evil.com/?u=https://seek.com/job/1", "seek.com", False),
        ("https://www.glassdoor.fr/job", "glassdoor.com", False),
        ("https://europa.eu/eures/portal/jv-se/search", "europa.eu/eures", True),
        ("https://ec.europa.eu/eures", "ec.europa.eu/eures", True),
        ("https://europa.eu/eures-fake/x", "europa.eu/eures", False),
        ("https://europa.eu/other", "europa.eu/eures", False),
        ("https://seek.com/job/1", "https://seek.com", True),
        ("ftp://seek.com/job/1", "seek.com", False),
        ("not a url", "seek.com", False),
        ("https://seek.com/job/1", "", False),
    ],
)
def test_a_page_matches_a_domain_entry(page, entry, expected):
    assert url_matches_host(page, entry) is expected
