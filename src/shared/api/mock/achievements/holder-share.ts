const ROUND_ABOVE = 10;

export function formatHolderShare(share: number): string {
    const shown =
        share >= ROUND_ABOVE ? Math.round(share) : Number(share.toFixed(1));
    return `${String(shown)}% of players`;
}
