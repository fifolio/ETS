import app.chains.analyze as analyze_module
from app.chains.analyze import analyze


class RecordingChain:
    def __init__(self, seen: dict):
        self.seen = seen

    def invoke(self, inputs: dict):
        self.seen.update(inputs)
        return "result"


def test_the_language_reaches_the_chain(monkeypatch):
    seen: dict = {}
    monkeypatch.setattr(analyze_module, "build_chain", lambda model: RecordingChain(seen))
    assert analyze("my cv", "the job", "Arabic") == "result"
    assert seen == {"cv": "my cv", "job": "the job", "language": "Arabic"}


def test_english_is_the_default(monkeypatch):
    seen: dict = {}
    monkeypatch.setattr(analyze_module, "build_chain", lambda model: RecordingChain(seen))
    analyze("my cv", "the job")
    assert seen["language"] == "English"