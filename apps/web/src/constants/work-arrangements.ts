import type { OptionItem, WorkArrangement } from "@/types/profile";

export const WORK_ARRANGEMENTS: OptionItem<WorkArrangement>[] = [
    { value: "remote", label: "profile.workArrangement.remote" },
    { value: "hybrid", label: "profile.workArrangement.hybrid" },
    { value: "onsite", label: "profile.workArrangement.onsite" },
];