from app.prompts.matcher import MATCHER_PROMPT
from app.services.preferences.ai_language_name import ai_language_name
from app.services.preferences.find_language import find_language


def render(**extra: str) -> str:
    messages = MATCHER_PROMPT.format_messages(cv="my cv", job="the job", **extra)
    return "\n".join(str(message.content) for message in messages)


def test_writes_in_english_when_no_language_is_given():
    assert "in English" in render()


def test_writes_in_the_given_language():
    text = render(language="Arabic")
    assert "in Arabic" in text
    assert "English" not in text


def test_language_name_comes_from_the_account_choice():
    assert ai_language_name({}) == "English"
    assert ai_language_name({"language": "xx"}) == "English"
    french = find_language("fr")
    assert french is not None
    assert ai_language_name({"language": "fr"}) == french.name