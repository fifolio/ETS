export function formatPercent(value: number | null): string | null {
    return value === null ? null : `${value}%`;
}
