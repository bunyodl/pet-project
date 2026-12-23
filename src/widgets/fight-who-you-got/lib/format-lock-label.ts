const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function formatLockLabel(lockAt: number, now: number): string {
    const remaining = lockAt - now;

    if (remaining <= 0) {
        return 'Picks are locked';
    }

    const days = Math.floor(remaining / DAY_MS);
    const hours = Math.floor((remaining % DAY_MS) / HOUR_MS);
    const minutes = Math.max(1, Math.floor((remaining % HOUR_MS) / MINUTE_MS));

    if (days > 0) {
        return `Locks in ${days}d ${hours}h`;
    }
    if (hours > 0) {
        return `Locks in ${hours}h ${minutes}m`;
    }

    return `Locks in ${minutes}m`;
}
