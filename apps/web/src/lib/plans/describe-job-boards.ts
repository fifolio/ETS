import type { MessageDescriptor } from "@/types/i18n";

export function describeJobBoards(count: number): MessageDescriptor {
    if (count === 0) {
        return { key: "app.jobBoards.none" };
    }
    return count === 1
        ? { key: "app.jobBoards.one" }
        : { key: "app.jobBoards.many", params: { count } };
}