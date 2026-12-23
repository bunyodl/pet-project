import type { EventDetailsResponse } from '@/entities/event';

import type { FightPhase } from '../types/fight-phase.type';
import type { FightRecord } from '../types/fight-record.type';

interface GetFightPhaseParams {
    fight: FightRecord;
    event: EventDetailsResponse | undefined;
    now: number;
}

function isCancelled(fight: FightRecord, event: EventDetailsResponse | undefined) {
    return (
        fight.result === 'Cancelled' ||
        event?.status === 'cancelled' ||
        Boolean(event?.cancelledFights.some(({ id }) => id === fight.id))
    );
}

export function getFightPhase({ fight, event, now }: GetFightPhaseParams): FightPhase {
    if (isCancelled(fight, event)) {
        return 'cancelled';
    }
    if (fight.result) {
        return 'after';
    }

    const startsAt = event?.startsAt ? Date.parse(event.startsAt) : Number.NaN;

    return startsAt <= now ? 'in-progress' : 'before';
}
