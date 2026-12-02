import type { EmploymentType, OptionItem } from "@/types/profile";

export const EMPLOYMENT_TYPES: OptionItem<EmploymentType>[] = [
    { value: "full-time", label: "profile.employmentType.fullTime" },
    { value: "part-time", label: "profile.employmentType.partTime" },
    { value: "contract", label: "profile.employmentType.contract" },
    { value: "internship", label: "profile.employmentType.internship" },
    { value: "freelance", label: "profile.employmentType.freelance" },
];