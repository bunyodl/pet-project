export function formatChampionMeta(
    weightClass: string,
    record: string,
    titleDefenses: number,
): string {
    const parts = [weightClass, record];
    if (titleDefenses > 0) {
        parts.push(
            `${titleDefenses} title ${titleDefenses === 1 ? 'defense' : 'defenses'}`,
        );
    }
    return parts.join(' · ');
}
