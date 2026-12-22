const DAY_MS = 24 * 60 * 60 * 1000;

function toDayNumber(date: Date): number {
    return (
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS
    );
}

export function countDaysUntil(start: Date, now: number): number {
    return toDayNumber(start) - toDayNumber(new Date(now));
}
