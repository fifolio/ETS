from app.prompts.matcher import MATCHER_PROMPT
from app.services.preferences.ai_language_name import ai_language_name
from app.services.preferences.find_language import find_language


def render(**extra: str) -> str:
    messages = MATCHER_PROMPT.format_messages(cv="my cv", job="the job", **extra)
    return "\n".join(str(message.content) for message in messages)


def test_writes_in_english_when_no_language_is_given():
    assert "in English" in render()


def test_asks_for_the_given_language_in_the_rule_and_the_reminder():
    text = render(language="Arabic (العربية)")
    assert "Write every text a person reads in Arabic (العربية)" in text
    assert "and every red flag in Arabic (العربية)." in text


def test_names_titles_explicitly():
    assert "the title AND the detail" in render()


def test_language_name_includes_the_native_name():
    arabic = find_language("ar")
    assert arabic is not None
    name = ai_language_name({"language": "ar"})
    assert arabic.name in name and arabic.native_name in name
    assert ai_language_name({}) == "English"
    assert ai_language_name({"language": "xx"}) == "English"