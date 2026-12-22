import {
    getPredictionLockDate,
    type UserPicksEvent,
    type UserPicksFight,
} from '@/entities/prediction';

import { COUNTDOWN_WITHIN_MS, EDIT_BADGE } from '../config/picks-config';
import type { PickBannerData } from '../types/pick-row.type';
import { lastName, pickedFighter } from './pick-names';

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

function lockAt(event: UserPicksEvent): number | null {
    if (!event.date) return null;
    const start = `${event.date}T${event.time ?? '00:00:00'}`;
    return getPredictionLockDate(start, event.time)?.getTime() ?? null;
}

function lockBadge(left: number): string {
    if (left <= 0) return 'Locked';
    if (left >= DAY_MS) return `Locks in ${String(Math.floor(left / DAY_MS))}d`;
    if (left >= HOUR_MS) {
        return `Locks in ${String(Math.floor(left / HOUR_MS))}h`;
    }
    return `Locks in ${String(Math.max(1, Math.floor(left / MINUTE_MS)))}m`;
}

function pickMessage(fight: UserPicksFight): string {
    const { predictedMethod, predictedWinnerId } = fight.prediction;
    if (predictedWinnerId === null) return predictedMethod;
    return `${lastName(pickedFighter(fight).fullName)} by ${predictedMethod}`;
}

export function activeBanner(
    event: UserPicksEvent,
    fight: UserPicksFight,
    now: number,
): PickBannerData {
    const lock = lockAt(event);
    const left = lock === null ? null : lock - now;
    const badge =
        left !== null && left < COUNTDOWN_WITHIN_MS
            ? lockBadge(left)
            : EDIT_BADGE;
    return { message: pickMessage(fight), badge, tone: 'pending' };
}
