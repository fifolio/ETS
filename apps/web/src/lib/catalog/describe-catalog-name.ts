import type { MessageKey, TranslateFunction } from "@/types/i18n";

const INDUSTRY_KEYS: Record<string, MessageKey> = {
  "accounting-finance": "profile.catalog.industry.accountingFinance",
  "administrative-support": "profile.catalog.industry.administrativeSupport",
  "agriculture-forestry-fishing": "profile.catalog.industry.agricultureForestryFishing",
  "architecture-engineering": "profile.catalog.industry.architectureEngineering",
  "art-design": "profile.catalog.industry.artDesign",
  "business-operations": "profile.catalog.industry.businessOperations",
  construction: "profile.catalog.industry.construction",
  education: "profile.catalog.industry.education",
  "food-service-restaurant": "profile.catalog.industry.foodServiceRestaurant",
  "general-managers-executives": "profile.catalog.industry.generalManagersExecutives",
  "healthcare-practitioners": "profile.catalog.industry.healthcarePractitioners",
  "healthcare-support": "profile.catalog.industry.healthcareSupport",
  "human-resources": "profile.catalog.industry.humanResources",
  "information-technology": "profile.catalog.industry.informationTechnology",
  "installation-maintenance-repair": "profile.catalog.industry.installationMaintenanceRepair",
  legal: "profile.catalog.industry.legal",
  maintenance: "profile.catalog.industry.maintenance",
  manufacturing: "profile.catalog.industry.manufacturing",
  marketing: "profile.catalog.industry.marketing",
  "media-publishing": "profile.catalog.industry.mediaPublishing",
  military: "profile.catalog.industry.military",
  miscellaneous: "profile.catalog.industry.miscellaneous",
  "personal-care": "profile.catalog.industry.personalCare",
  "protective-services": "profile.catalog.industry.protectiveServices",
  retail: "profile.catalog.industry.retail",
  sales: "profile.catalog.industry.sales",
  "science-biotech": "profile.catalog.industry.scienceBiotech",
  "social-service": "profile.catalog.industry.socialService",
  transportation: "profile.catalog.industry.transportation",
};

export function describeCatalogName(
  kind: "industry" | "role",
  id: string,
  name: string,
  t: TranslateFunction,
  language: string,
  localizedNames?: Partial<Record<string, string>>,
): string {
  const languageCode = language.toLowerCase().split("-")[0];
  if (kind === "role") {
    const localizedName = localizedNames?.[languageCode]?.trim();
    if (localizedName) {
      return localizedName;
    }
  }
  const key = kind === "industry" ? INDUSTRY_KEYS[id] : undefined;
  return key ? t(key) : name;
}
