import type { OptionItem, SeniorityLevel } from "@/types/profile";

export const SENIORITY_LEVELS: OptionItem<SeniorityLevel>[] = [
    { value: "intern", label: "profile.seniority.intern" },
    { value: "junior", label: "profile.seniority.junior" },
    { value: "mid", label: "profile.seniority.mid" },
    { value: "senior", label: "profile.seniority.senior" },
    { value: "lead", label: "profile.seniority.lead" },
];