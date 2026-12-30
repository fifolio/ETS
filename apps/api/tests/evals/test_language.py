"""Does the model write the reasoning in the user's language?

Calls the real model, once per language. Run it on purpose:
    uv run pytest tests/evals/test_language.py -q
"""
import re
import unicodedata

import pytest

from app.chains.analyze import analyze
from app.core.config import settings
from app.services.preferences.ai_language_name import ai_language_name

pytestmark = pytest.mark.skipif(not settings.groq_api_key, reason="needs GROQ_API_KEY")

CV = """Alex Martin
Software engineer, 2 years of experience.
Skills: Python, React, TypeScript, Git, FastAPI.
Experience: frontend internship at a startup (React, TypeScript). Built a crypto price
prediction project with large language models.
Education: BSc in Computer Science."""

JOB = """Senior Cloud Administrator (Microsoft Azure)
We need an expert with 10 years of experience in generative AI, Azure, PowerShell,
Terraform, Active Directory, Windows Server and networking.
Requirements: 8+ years administering Azure environments; Terraform and Bicep; strong
networking and security knowledge; on-call duty. Rockstar ninja wanted."""

# The Unicode name prefixes of each language's script.
SCRIPTS = {
    "ar": ("ARABIC",), "fa": ("ARABIC",), "ur": ("ARABIC",), "he": ("HEBREW",),
    "ru": ("CYRILLIC",), "uk": ("CYRILLIC",), "hi": ("DEVANAGARI",), "bn": ("BENGALI",),
    "th": ("THAI",), "ko": ("HANGUL",), "ja": ("HIRAGANA", "KATAKANA", "CJK"), "zh": ("CJK",),
}
MIN_SHARE = 0.4  # preserved names and a quoted source phrase do not count against the output
PRESERVED_TERMS = (
    "Active Directory",
    "Windows Server",
    "Microsoft Azure",
    "PowerShell",
    "Terraform",
    "FastAPI",
    "TypeScript",
    "Python",
    "Bicep",
    "Azure",
    "React",
    "Git",
    "Rockstar ninja",
)


def script_share(text: str, prefixes: tuple[str, ...]) -> float:
    for name in PRESERVED_TERMS:
        text = re.sub(re.escape(name), "", text, flags=re.IGNORECASE)
    letters = [char for char in text if char.isalpha()]
    if not letters:
        return 1.0
    hits = sum(1 for char in letters if unicodedata.name(char, "").startswith(prefixes))
    return hits / len(letters)


def texts_of(result) -> dict[str, str]:
    data = result.model_dump()
    texts = {"summary": data["summary"]}
    for kind in ("strengths", "gaps"):
        for index, item in enumerate(data[kind]):
            texts[f"{kind}[{index}].title"] = item["title"]
            texts[f"{kind}[{index}].detail"] = item["detail"]
    for index, flag in enumerate(data["red_flags"]):
        texts[f"red_flags[{index}]"] = flag
    return texts


@pytest.mark.parametrize("code", list(SCRIPTS))
def test_the_reasoning_is_written_in_the_users_language(code):
    result = analyze(CV, JOB, ai_language_name({"language": code}))
    weak = {
        label: round(share, 2)
        for label, text in texts_of(result).items()
        if (share := script_share(text, SCRIPTS[code])) < MIN_SHARE
    }
    assert not weak, f"{code}: not written in the user's language: {weak}"