from app.services.help.clean_ticket_text import clean_ticket_text


def test_a_single_line_loses_line_breaks_control_characters_and_extra_spaces():
    assert clean_ticket_text("  Wrong\n score \x00  here ") == "Wrong score here"


def test_a_multiline_text_keeps_its_paragraphs_but_not_control_characters():
    assert (
        clean_ticket_text("Line one\r\n\r\n\r\n\r\nLine two\x00!", multiline=True)
        == "Line one\n\nLine two !"
    )


def test_trailing_spaces_on_lines_and_around_the_text_are_removed():
    assert clean_ticket_text("  a  \n b  \n", multiline=True) == "a\n b"


def test_it_does_not_cut_the_text_so_the_caller_can_refuse_a_too_long_one():
    assert len(clean_ticket_text("x" * 6000, multiline=True)) == 6000
