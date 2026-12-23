import type { RoundPick } from '../types/score-fight.type';

interface NextStepParams {
    cardReady: boolean;
    current: RoundPick;
    round: number;
    roundCount: number;
}

export type NextStep = 'lock' | 'next-round' | 'pick';

export function nextStep({ cardReady, current, round, roundCount }: NextStepParams): NextStep {
    if (cardReady) {
        return 'lock';
    }
    const picked = current.winner !== undefined && current.margin !== undefined;
    return picked && round < roundCount ? 'next-round' : 'pick';
}
