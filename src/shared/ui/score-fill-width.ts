export function fillWidth(score: number, max: number) {
    const share = max > 0 ? (score / max) * 100 : 0;
    return `${Math.min(100, Math.max(0, share))}%` as const;
}
