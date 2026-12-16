import type { CheckoutProduct } from "@/types/checkout";
import type { MessageKey } from "@/types/i18n";

export function describeProduct(product: CheckoutProduct): MessageKey {
    if (product === "topup") {
        return "app.checkout.product.topUp";
    }
    return product === "careershift" ? "app.checkout.product.careerShift" : "app.checkout.product.urgent";
}