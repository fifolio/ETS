from dataclasses import dataclass


@dataclass(frozen=True)
class ScreenshotUpload:
    filename: str
    data: bytes


@dataclass(frozen=True)
class Screenshot:
    name: str  # cleaned, with the right extension
    mime: str
    data: bytes
