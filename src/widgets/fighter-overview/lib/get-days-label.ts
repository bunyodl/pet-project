const DAY_MS = 24 * 60 * 60 * 1000;

export function getDaysLabel(
    startsAt: string | null,
    date: string | null,
    now: number,
): string | null {
    const start = new Date(startsAt ?? date ?? '').getTime();

    if (Number.isNaN(start)) return null;

    const days = Math.ceil((start - now) / DAY_MS);

    return days > 0 ? `${days}d` : 'Today';
}
