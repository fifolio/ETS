from langchain_groq import ChatGroq

from app.core.config import settings
from app.prompts.search_guide_prompt import SEARCH_GUIDE_PROMPT
from app.schemas.search_guide_draft import SearchGuideDraft


def build_search_guide_chain(model: str):
    if not settings.groq_api_key:
        raise RuntimeError("GROQ_API_KEY is not set in the root .env file")
    llm = ChatGroq(model=model, api_key=settings.groq_api_key, temperature=0)
    return SEARCH_GUIDE_PROMPT | llm.with_structured_output(SearchGuideDraft)
