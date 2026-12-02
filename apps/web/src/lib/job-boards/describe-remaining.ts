import type { MessageDescriptor } from "@/types/i18n";

export function describeRemaining(count: number): MessageDescriptor {
    if (count <= 0) {
        return { key: "app.settings.suggestBoard.noneLeft" };
    }
    return count === 1
        ? { key: "app.settings.suggestBoard.oneLeft" }
        : { key: "app.settings.suggestBoard.manyLeft", params: { count } };
}