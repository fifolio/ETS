from typing import Literal

from pydantic import BaseModel, Field

WorkArrangement = Literal["remote", "hybrid", "on_site"]
ExperienceLevel = Literal["internship", "entry", "mid", "senior", "lead", "executive"]
EmploymentType = Literal["full_time", "part_time", "contract", "freelance", "internship", "temporary"]


class SearchGuideDraft(BaseModel):
    """What the model returns, and what is stored: how to search job boards for this candidate."""

    main_title: str = Field(
        description="The single best job title to type in a job board's search box."
    )
    alternative_titles: list[str] = Field(
        description="Up to 5 other job titles that employers use for the same kind of role, best first."
    )
    extra_keywords: list[str] = Field(
        description="Up to 8 skills or terms worth adding to a search, taken from the CV."
    )
    keyword_language: str = Field(
        description="The language the titles, keywords and locations are written in, for example French."
    )
    work_arrangements: list[WorkArrangement] = Field(
        description="The work arrangements to filter by, best fit first. Codes only."
    )
    locations: list[str] = Field(
        description="Up to 5 places to filter by, written the way job boards write them."
    )
    experience_levels: list[ExperienceLevel] = Field(
        description="The experience levels to filter by, best fit first. Codes only."
    )
    employment_types: list[EmploymentType] = Field(
        description="The employment types to filter by, best fit first. Codes only."
    )
    tips: list[str] = Field(
        description="2 to 4 short, practical tips for searching, in the output language."
    )
