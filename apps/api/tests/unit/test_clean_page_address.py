import pytest

from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.page_report.clean_page_address import clean_page_address


def test_keeps_only_host_and_path():
    assert (
        clean_page_address("https://www.Bayt.com/en/tn/jobs/dev-123/?token=secret&jobId=9#apply")
        == "https://www.bayt.com/en/tn/jobs/dev-123/"
    )


def test_keeps_a_port():
    assert clean_page_address("http://localhost:3000/jobs/1") == "http://localhost:3000/jobs/1"


def test_cuts_a_very_long_path():
    assert len(clean_page_address("https://a.com/" + "x" * 1000)) < 250


@pytest.mark.parametrize("value", ["", "not a url", "ftp://a.com/x", "javascript:alert(1)", "https:///x"])
def test_refuses_what_is_not_a_web_address(value):
    with pytest.raises(HelpTicketRefusedError):
        clean_page_address(value)
