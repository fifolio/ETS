from dataclasses import dataclass


@dataclass(frozen=True)
class HelpCategoryDef:
    value: str
    label: str


@dataclass(frozen=True)
class HelpTypeDef:
    value: str
    label: str
    categories: tuple[HelpCategoryDef, ...]
