import type { FightDetailsResponse } from '@/entities/fighter';

/** Possible outcomes for an individual fighter in a fight */
export type FightOutcome = 'won' | 'lost' | 'draw' | 'no-contest' | 'pending';

/** Possible outcomes for the fight result */
export type ResultOutcome = 'win' | 'draw' | 'no-contest' | 'pending';

export interface EventFightOutcomeResult {
    fighter1Outcome: FightOutcome;
    fighter2Outcome: FightOutcome;
    resultOutcome: ResultOutcome;
}

/**
 * Determines the outcome of a fight for both fighters.
 *
 * Analyzes the fight result string and winner ID to determine
 * whether each fighter won, lost, drew, or if the fight is pending.
 *
 * @param fight - The fight details from the API
 * @returns Outcomes for fighter1, fighter2, and the overall result
 *
 * @example
 * ```ts
 * const outcome = getEventFightOutcome(fight)
 * if (outcome.fighter1Outcome === 'won') {
 *   // Fighter 1 won
 * }
 * ```
 */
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

    // No result yet - fight is pending/scheduled
    return {
        fighter1Outcome: 'pending',
        fighter2Outcome: 'pending',
        resultOutcome: 'pending',
    };
}
