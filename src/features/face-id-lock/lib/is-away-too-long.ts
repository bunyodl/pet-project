import { LOCK_AFTER_BACKGROUND_MS } from '@/features/face-id-lock/config/face-id-lock';

export function isAwayTooLong(backgroundedAt: number, now: number): boolean {
    return now - backgroundedAt >= LOCK_AFTER_BACKGROUND_MS;
}
