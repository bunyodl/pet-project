const DAY_MS = 24 * 60 * 60 * 1000;

function toDayNumber(date: Date): number {
    return (
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS
    );
}

export function getDaysLabel(start: Date, now: number): string {
    const days = toDayNumber(start) - toDayNumber(new Date(now));

    return days > 0 ? `${days}d` : 'Today';
}
