from dataclasses import dataclass, field


@dataclass(frozen=True)
class CandidateProfile:
    """The preferences that help judge fit, cleaned and ready for the prompt."""

    role: str | None = None
    industry: str | None = None
    seniority: str | None = None
    years_of_experience: str | None = None
    current_location: str | None = None
    desired_locations: list[str] = field(default_factory=list)
    work_arrangements: list[str] = field(default_factory=list)
    employment_types: list[str] = field(default_factory=list)
    willing_to_relocate: bool | None = None
