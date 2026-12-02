import type { UserMessage } from "@/types/i18n";

export function formatPlanPrice(price: number | null): UserMessage {
    if (price === null) {
        return "app.plan.priceAnnouncedSoon";
    }
    if (price === 0) {
        return "app.price.free";
    }
    const amount = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);
    return { key: "app.plan.pricePerMonth", params: { amount } };
}