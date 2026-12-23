import { isWithinLiveWindow } from '@/entities/event';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export type CountdownStage = 'days' | 'day' | 'soon' | 'live' | 'none';

export function getCountdownStage(startsAt: number | null, now: number): CountdownStage {
    if (startsAt === null) {
        return 'none';
    }
    const remaining = startsAt - now;
    if (remaining <= 0) {
        return isWithinLiveWindow(startsAt, now) ? 'live' : 'none';
    }
    if (remaining < HOUR) {
        return 'soon';
    }
    return remaining < DAY ? 'day' : 'days';
}

export function minutesUntil(target: number, now: number): number {
    return Math.max(1, Math.floor((target - now) / MINUTE));
}
