import re

SINGLE_LINE = re.compile(r"[\x00-\x1f\x7f]+")
MULTI_LINE = re.compile(r"[\x00-\x09\x0b\x0c\x0e-\x1f\x7f]+")  # keeps the line breaks
BLANK_LINES = re.compile(r"\n{3,}")


def clean_ticket_text(value: str, multiline: bool = False) -> str:
    """Safe text: no control characters, tidy spaces. Length is checked by the caller."""
    text = value.replace("\r\n", "\n").replace("\r", "\n")
    if not multiline:
        return " ".join(SINGLE_LINE.sub(" ", text).split())
    text = MULTI_LINE.sub(" ", text)
    text = "\n".join(line.rstrip() for line in text.split("\n")).strip()
    return BLANK_LINES.sub("\n\n", text)
