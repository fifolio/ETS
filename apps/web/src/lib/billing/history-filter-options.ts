import type {
    CreditChangeFilter,
    CreditFilters,
    CreditKindFilter,
    FilterOption,
    PaymentFilters,
    PaymentProductFilter,
    PaymentStatusFilter,
} from "@/types/history-filters";

export const CREDIT_KIND_OPTIONS: FilterOption<CreditKindFilter>[] = [
    { value: "all", label: "app.settings.creditFilter.allTypes" },
    { value: "subscription", label: "app.settings.creditKind.monthlyAllowance" },
    { value: "promotional", label: "app.settings.creditKind.welcomeBonus" },
    { value: "purchased", label: "app.settings.creditKind.purchased" },
];

export const CREDIT_CHANGE_OPTIONS: FilterOption<CreditChangeFilter>[] = [
    { value: "all", label: "app.settings.creditFilter.allChanges" },
    { value: "added", label: "app.settings.creditFilter.added" },
    { value: "used", label: "app.settings.creditFilter.used" },
];

export const PAYMENT_STATUS_OPTIONS: FilterOption<PaymentStatusFilter>[] = [
    { value: "all", label: "app.settings.paymentFilter.allStatuses" },
    { value: "completed", label: "app.settings.paymentStatus.paid" },
    { value: "failed", label: "app.settings.paymentStatus.failed" },
    { value: "underpaid", label: "app.settings.paymentFilter.underpaid" },
    { value: "refunded", label: "app.settings.paymentStatus.refunded" },
];

export const PAYMENT_PRODUCT_OPTIONS: FilterOption<PaymentProductFilter>[] = [
    { value: "all", label: "app.settings.paymentFilter.allProducts" },
    { value: "plan", label: "app.settings.paymentFilter.plans" },
    { value: "topup", label: "app.settings.paymentFilter.topUps" },
];

export const DEFAULT_CREDIT_FILTERS: CreditFilters = { kind: "all", change: "all" };
export const DEFAULT_PAYMENT_FILTERS: PaymentFilters = { status: "all", product: "all" };