from app.services.job_boards.url_matches_board import url_matches_board
from app.services.job_boards.url_matches_host import url_matches_host
from app.types.job_board import JobBoard


def board_covers_url(board: JobBoard, page_url: str) -> bool:
    """True when the page is under the board's address or on one of its other domains."""
    return url_matches_board(page_url, board.url) or any(
        url_matches_host(page_url, entry) for entry in board.hosts
    )
