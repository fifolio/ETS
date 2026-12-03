from dataclasses import dataclass


@dataclass(frozen=True)
class HelpCategoryDef:
    value: str
    label: str
    label_key: str


@dataclass(frozen=True)
class HelpTypeDef:
    value: str
    label: str
    label_key: str
    categories: tuple[HelpCategoryDef, ...]
