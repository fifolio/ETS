import pytest

from app.services.evaluations.host_of_url import host_of_url


@pytest.mark.parametrize(
    ("url", "host"),
    [
        ("https://www.bayt.com/en/tn/jobs/dev-123/?jobId=9", "bayt.com"),
        ("https://Jobs.Glassdoor.com/job-listing/x", "jobs.glassdoor.com"),
        ("http://localhost:3000/a", "localhost"),
        ("https://hi-talents.com/en/internships/x", "hi-talents.com"),
    ],
)
def test_the_host_without_www(url, host):
    assert host_of_url(url) == host


@pytest.mark.parametrize("url", [None, "", "   ", "not a url", "https:///x"])
def test_no_host_when_there_is_no_usable_address(url):
    assert host_of_url(url) is None
