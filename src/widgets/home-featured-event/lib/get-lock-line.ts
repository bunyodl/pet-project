import { minutesUntil } from './get-countdown-stage';

type LockLineParams = {
    lockAt: number | null;
    now: number;
    picked: number | null;
    total: number;
};

export function isLockOpen(
    lockAt: number | null,
    now: number,
): lockAt is number {
    return lockAt !== null && lockAt > now;
}

export function getLockLine({
    lockAt,
    now,
    picked,
    total,
}: LockLineParams): string {
    const lock = isLockOpen(lockAt, now)
        ? `Picks lock in ${minutesUntil(lockAt, now)} min`
        : 'Picks are locked';
    const count =
        picked !== null && total > 0 ? `${picked} of ${total} picked` : null;
    return [lock, count].filter(Boolean).join(' · ');
}
