import type { FightHeaderStatus } from '@/widgets/fight-header';

import type { EventDetailsResponse } from '@/entities/event';

import { getLastName } from '@/shared/lib/strings/get-last-name';

import type { FightPhase } from '../types/fight-phase.type';
import type { FightRecord } from '../types/fight-record.type';
import { formatKickoff } from './format-kickoff';

interface BuildHeaderStatusParams {
    fight: FightRecord;
    event: EventDetailsResponse | undefined;
    phase: FightPhase;
}

export function buildHeaderStatus({
    fight,
    event,
    phase,
}: BuildHeaderStatusParams): FightHeaderStatus | null {
    if (phase === 'in-progress') {
        return { text: 'In progress', tone: 'live' };
    }
    if (phase === 'cancelled') {
        return { text: 'Cancelled', tone: 'neutral' };
    }

    if (phase === 'before') {
        const kickoff = event ? formatKickoff(event) : null;

        return kickoff ? { text: kickoff, tone: 'neutral' } : null;
    }

    const winner = [fight.fighter1, fight.fighter2].find(({ id }) => id === fight.winnerId);
    const result = fight.result ?? '';

    return {
        text: winner?.fullName ? `${getLastName(winner.fullName)} wins · ${result}` : result,
        tone: 'neutral',
    };
}
