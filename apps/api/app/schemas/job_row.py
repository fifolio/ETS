from pydantic import BaseModel


class JobRow(BaseModel):
    """Shape of a row in the jobs table, used by the Appwrite SDK for typed access."""

    name: str
    industryId: str
    hourlyRateUsd: float
    nameFr: str | None = None
    nameEs: str | None = None
    nameDe: str | None = None
    namePt: str | None = None
    nameIt: str | None = None
    nameNl: str | None = None
    nameTr: str | None = None
    nameRu: str | None = None
    nameUk: str | None = None
    namePl: str | None = None
    nameHi: str | None = None
    nameBn: str | None = None
    nameUr: str | None = None
    nameFa: str | None = None
    nameHe: str | None = None
    nameId: str | None = None
    nameVi: str | None = None
    nameTh: str | None = None
    nameZh: str | None = None
    nameJa: str | None = None
    nameKo: str | None = None
    nameAr: str | None = None
