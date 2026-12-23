export function buildFighterSubtitle(
    record: string | null,
    share: number | null,
): string | undefined {
    const parts = [record, share === null ? null : `${share}% of picks`].filter(Boolean);

    return parts.length > 0 ? parts.join(' · ') : undefined;
}
