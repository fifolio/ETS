export type SearchGuideStatus = "needs_cv" | "needs_profile" | "ready" | "stale";

/** What the AI suggests for searching job boards. Filters arrive as codes; the web translates them. */
export interface SearchGuideContent {
    main_title: string;
    alternative_titles: string[];
    extra_keywords: string[];
    keyword_language: string;
    work_arrangements: string[];
    locations: string[];
    experience_levels: string[];
    employment_types: string[];
    tips: string[];
}

export interface SearchGuide {
    status: SearchGuideStatus;
    guide: SearchGuideContent | null;
    update_cost: number;
    generated_at: string | null;
}
