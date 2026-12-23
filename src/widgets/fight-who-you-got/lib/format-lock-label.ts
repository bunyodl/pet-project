const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

interface FormatLockLabelParams {
    lockAt: number | null;
    now: number;
    locked: boolean;
}

export function formatLockLabel({ lockAt, now, locked }: FormatLockLabelParams): string | null {
    if (locked || (lockAt !== null && lockAt <= now)) {
        return 'Picks are locked';
    }
    if (lockAt === null) {
        return null;
    }

    const remaining = lockAt - now;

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
