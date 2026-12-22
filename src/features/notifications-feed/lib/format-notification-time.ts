const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;

const MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];

export function isSameLocalDay(a: Date, b: Date): boolean {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

export function formatNotificationTime(createdAt: string, now: number): string {
    const created = new Date(createdAt);
    if (!isSameLocalDay(created, new Date(now))) {
        return `${MONTHS[created.getMonth()] ?? ''} ${created.getDate()}`;
    }
    const elapsed = Math.max(0, now - created.getTime());
    if (elapsed >= HOUR_MS) return `${Math.floor(elapsed / HOUR_MS)}h ago`;
    const minutes = Math.floor(elapsed / MINUTE_MS);
    return minutes < 1 ? 'Just now' : `${minutes}m ago`;
}
