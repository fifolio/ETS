import pytest

from app.exceptions.help_ticket_refused_error import HelpTicketRefusedError
from app.services.help.prepare_screenshot import prepare_screenshot
from app.types.screenshot import ScreenshotUpload

PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 20


def test_no_file_and_an_empty_file_mean_no_screenshot():
    assert prepare_screenshot(None) is None
    assert prepare_screenshot(ScreenshotUpload("shot.png", b"")) is None


def test_a_valid_image_keeps_its_name_and_type():
    shot = prepare_screenshot(ScreenshotUpload("error page.png", PNG))

    assert (shot.name, shot.mime, shot.data) == ("error-page.png", "image/png", PNG)


def test_the_extension_follows_the_content_not_the_name():
    assert prepare_screenshot(ScreenshotUpload("evil.php", PNG)).name == "evil.png"


def test_a_path_in_the_name_is_removed():
    assert prepare_screenshot(ScreenshotUpload("../../etc/passwd.png", PNG)).name == "passwd.png"


def test_an_unusable_name_becomes_screenshot():
    assert prepare_screenshot(ScreenshotUpload("???.png", PNG)).name == "screenshot.png"


def test_a_file_that_is_not_an_image_is_refused_whatever_its_name():
    with pytest.raises(HelpTicketRefusedError) as error:
        prepare_screenshot(ScreenshotUpload("notes.png", b"just some text"))

    assert error.value.status_code == 422
    assert str(error.value) == "The attached image must be a PNG, JPEG, or WebP image."


def test_an_image_over_3_mb_is_refused_with_413():
    with pytest.raises(HelpTicketRefusedError) as error:
        prepare_screenshot(ScreenshotUpload("big.png", PNG + b"0" * (3 * 1024 * 1024)))

    assert error.value.status_code == 413
    assert str(error.value) == "The attached image is larger than 3 MB."
