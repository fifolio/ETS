import type { MessageDescriptor } from "@/types/i18n";

export function describePage(page: number, totalPages: number, total: number): MessageDescriptor | null {
    return total === 0
        ? null
        : { key: "app.settings.pager.summary", params: { page, totalPages, total } };
}