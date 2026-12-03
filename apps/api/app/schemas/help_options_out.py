from pydantic import BaseModel


class HelpOptionOut(BaseModel):
    value: str
    label: str
    label_key: str | None = None


class HelpTypeOut(HelpOptionOut):
    categories: list[HelpOptionOut]


class HelpLimitsOut(BaseModel):
    subject_min: int
    subject_max: int
    message_min: int
    message_max: int
    screenshot_max_bytes: int
    screenshot_types: list[str]


class HelpOptionsOut(BaseModel):
    types: list[HelpTypeOut]
    urgencies: list[HelpOptionOut]
    limits: HelpLimitsOut
