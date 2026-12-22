import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

export type FightOutcome = 'won' | 'lost' | 'draw' | 'no-contest' | 'pending';

export type ResultOutcome = 'win' | 'draw' | 'no-contest' | 'pending';

export interface EventFightOutcomeResult {
    fighter1Outcome: FightOutcome;
    fighter2Outcome: FightOutcome;
    resultOutcome: ResultOutcome;
}

export function getEventFightOutcome(
    fight: FightDetailsResponse,
): EventFightOutcomeResult {
    const result = fight.result?.toLowerCase();

    if (result === 'draw') {
        return {
            fighter1Outcome: 'draw',
            fighter2Outcome: 'draw',
            resultOutcome: 'draw',
        };
    }

    if (result === 'overturned' || result === 'no contest') {
        return {
            fighter1Outcome: 'no-contest',
            fighter2Outcome: 'no-contest',
            resultOutcome: 'no-contest',
        };
    }

    if (fight.winnerId !== null) {
        const fighter1Won = fight.winnerId === fight.fighter1Card.id;
        return {
            fighter1Outcome: fighter1Won ? 'won' : 'lost',
            fighter2Outcome: fighter1Won ? 'lost' : 'won',
            resultOutcome: 'win',
        };
    }

    return {
        fighter1Outcome: 'pending',
        fighter2Outcome: 'pending',
        resultOutcome: 'pending',
    };
}
