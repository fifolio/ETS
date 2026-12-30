/** Without the balance yet we don't block the button; the API answers 402 if it is not enough. */
export function canAffordUpdate(total: number | null | undefined, cost: number): boolean {
    return total == null || total >= cost;
}
