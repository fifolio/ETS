import type { MessageKey } from "@/types/i18n";

/** Matches SEARCH_GUIDE_UPDATE_CREDITS in the API. The API is the one that charges. */
export const SEARCH_GUIDE_UPDATE_COST = 1;

export const LOAD_SEARCH_GUIDE_FAILURE = "app.errors.loadSearchGuide";
export const UPDATE_SEARCH_GUIDE_FAILURE = "app.dashboard.searchGuide.updateFailed";

export const WORK_ARRANGEMENT_LABELS: Record<string, MessageKey> = {
    remote: "app.dashboard.searchGuide.workArrangement.remote",
    hybrid: "app.dashboard.searchGuide.workArrangement.hybrid",
    on_site: "app.dashboard.searchGuide.workArrangement.on_site",
};

export const EXPERIENCE_LEVEL_LABELS: Record<string, MessageKey> = {
    internship: "app.dashboard.searchGuide.experience.internship",
    entry: "app.dashboard.searchGuide.experience.entry",
    mid: "app.dashboard.searchGuide.experience.mid",
    senior: "app.dashboard.searchGuide.experience.senior",
    lead: "app.dashboard.searchGuide.experience.lead",
    executive: "app.dashboard.searchGuide.experience.executive",
};

export const EMPLOYMENT_TYPE_LABELS: Record<string, MessageKey> = {
    full_time: "app.dashboard.searchGuide.employment.full_time",
    part_time: "app.dashboard.searchGuide.employment.part_time",
    contract: "app.dashboard.searchGuide.employment.contract",
    freelance: "app.dashboard.searchGuide.employment.freelance",
    internship: "app.dashboard.searchGuide.employment.internship",
    temporary: "app.dashboard.searchGuide.employment.temporary",
};
