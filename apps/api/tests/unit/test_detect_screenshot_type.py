import pytest

from app.services.help.detect_screenshot_type import detect_screenshot_type


@pytest.mark.parametrize(
    ("data", "expected"),
    [
        (b"\x89PNG\r\n\x1a\n" + b"0" * 10, ("image/png", "png")),
        (b"\xff\xd8\xff\xe0" + b"0" * 10, ("image/jpeg", "jpg")),
        (b"RIFF\x00\x00\x00\x00WEBPVP8 ", ("image/webp", "webp")),
        (b"GIF89a" + b"0" * 10, None),
        (b'<svg xmlns="http://www.w3.org/2000/svg"></svg>', None),
        (b"%PDF-1.7", None),
        (b"", None),
    ],
)
def test_the_type_comes_from_the_first_bytes_and_only_three_image_types_are_accepted(
    data, expected
):
    assert detect_screenshot_type(data) == expected
