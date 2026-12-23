const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function formatUpdatedAgo(updatedAt: number, now: number) {
    const age = Math.max(0, now - updatedAt);
    if (age < MINUTE_MS) {
        return 'Updated just now';
    }
    if (age < HOUR_MS) {
        return `Updated ${Math.floor(age / MINUTE_MS)}m ago`;
    }
    if (age < DAY_MS) {
        return `Updated ${Math.floor(age / HOUR_MS)}h ago`;
    }
    return `Updated ${Math.floor(age / DAY_MS)}d ago`;
}
