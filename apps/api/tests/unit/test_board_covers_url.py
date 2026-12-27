from app.services.job_boards.board_covers_url import board_covers_url
from app.types.job_board import JobBoard

SEEK = JobBoard("seek", "SEEK", "https://www.seek.com.au", "urgent", ("seek.com.au", "seek.com"))
LINKEDIN = JobBoard("linkedin", "LinkedIn", "https://www.linkedin.com/jobs", "students")


def test_the_board_address_still_matches():
    assert board_covers_url(LINKEDIN, "https://www.linkedin.com/jobs/view/1")
    assert not board_covers_url(LINKEDIN, "https://uk.linkedin.com/jobs/view/1")


def test_other_domains_of_the_board_match():
    assert board_covers_url(SEEK, "https://au.seek.com/job/1")
    assert board_covers_url(SEEK, "https://www.seek.com.au/job/1")
    assert not board_covers_url(SEEK, "https://seek.co.nz/job/1")
