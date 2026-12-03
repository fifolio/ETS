import { describe, expect, it } from "vitest";

import { en } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { describeCatalogName } from "@/lib/catalog/describe-catalog-name";
import { translate } from "@/lib/i18n/translate";
import type { TranslateFunction } from "@/types/i18n";

const frenchTranslate: TranslateFunction = (key, params) => translate(key, params, "fr", fr, en);

describe("describeCatalogName", () => {
  it.each([
    ["accounting-finance", "Accounting and Finance", "Comptabilité et finance"],
    ["administrative-support", "Administrative & Clerical", "Administration et secrétariat"],
    ["agriculture-forestry-fishing", "Agriculture & Forestry", "Agriculture et foresterie"],
    ["architecture-engineering", "Architecture & Engineering", "Architecture et ingénierie"],
    ["art-design", "Art & Design", "Art et design"],
    ["business-operations", "Business Operations", "Opérations commerciales"],
    ["construction", "Construction", "Construction"],
    ["education", "Education", "Éducation"],
    ["food-service-restaurant", "Food Service & Restaurant", "Restauration et services alimentaires"],
    ["general-managers-executives", "General Managers & Executives", "Direction générale et cadres dirigeants"],
    ["healthcare-practitioners", "Healthcare Practitioners & Technical", "Professions de santé et métiers techniques"],
    ["healthcare-support", "Healthcare Support", "Soutien aux soins de santé"],
    ["human-resources", "Human Resources", "Ressources humaines"],
    ["information-technology", "Information Technology", "Technologies de l'information"],
    ["installation-maintenance-repair", "Installation, Maintenance & Repair", "Installation, maintenance et réparation"],
    ["legal", "Legal", "Juridique"],
    ["maintenance", "Maintenance", "Entretien et maintenance"],
    ["manufacturing", "Manufacturing & Production", "Fabrication et production"],
    ["marketing", "Marketing & Advertising", "Marketing et publicité"],
    ["media-publishing", "Media & Publishing", "Médias et édition"],
    ["military", "Military", "Militaire"],
    ["miscellaneous", "Miscellaneous", "Divers"],
    ["personal-care", "Personal Care", "Soins personnels"],
    ["protective-services", "Protective Services", "Services de sécurité"],
    ["retail", "Retail", "Commerce de détail"],
    ["sales", "Sales", "Ventes"],
    ["science-biotech", "Science & Biotech", "Sciences et biotechnologies"],
    ["social-service", "Social Service", "Services sociaux"],
    ["transportation", "Transportation", "Transport"],
  ])("translates industry %s without changing its stored name", (id, name, translated) => {
    expect(describeCatalogName("industry", id, name, frenchTranslate, "fr")).toBe(translated);
  });

  it("uses the API localized role name for the active language", () => {
    expect(
      describeCatalogName(
        "role",
        "role-1",
        "Financial Analyst",
        frenchTranslate,
        "es-MX",
        { es: "Analista financiero" },
      ),
    ).toBe("Analista financiero");
  });

  it("falls back to the API English role name when the active language is missing", () => {
    expect(
      describeCatalogName(
        "role",
        "role-1",
        "Financial Analyst",
        frenchTranslate,
        "fr",
        { es: "Analista financiero" },
      ),
    ).toBe("Financial Analyst");
  });

  it("keeps English role names in English when the active language is English", () => {
    expect(
      describeCatalogName(
        "role",
        "role-1",
        "Financial Analyst",
        frenchTranslate,
        "en",
        { fr: "Analyste financier" },
      ),
    ).toBe("Financial Analyst");
  });
});
