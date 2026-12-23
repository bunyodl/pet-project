export function clampPercent(value: number | null | undefined) {
    return Math.min(100, Math.max(0, value ?? 0));
}
